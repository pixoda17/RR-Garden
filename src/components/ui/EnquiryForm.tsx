"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { plotSizes, validateEnquiry, type Enquiry, type EnquiryErrors, type PlotSize } from "@/lib/enquiry";
import { site, whatsappLink } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const initial: Enquiry = { name: "", mobile: "", plotSize: "", message: "", company: "" };

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="eyebrow mb-2 flex justify-between text-ink/55">
        <span>{label}</span>
        {optional && <span className="tracking-normal normal-case text-stone">Optional</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pt-1.5 text-[12.5px] text-[#a1361f]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls = (err?: string) =>
  `h-12 w-full border-0 border-b bg-transparent px-0 text-[16px] text-ink outline-none transition-colors placeholder:text-stone/70 focus:border-forest ${
    err ? "border-[#a1361f]" : "border-ink/20"
  }`;

/**
 * Enquiry form — Full Name, Mobile Number, Preferred Plot Size, Message.
 * Shared client/server validation, accessible inline errors, loading /
 * success / failure states, and a call / WhatsApp fallback. Listens for the
 * `rr:plot-size` event so other sections can pre-select a size.
 */
const shortLabel: Partial<Record<PlotSize, string>> = {
  "Not Sure – Need Guidance": "Need Guidance",
};

export function EnquiryForm({
  idPrefix = "enq",
  initialSize,
  initialNote,
  compact = false,
}: {
  idPrefix?: string;
  initialSize?: PlotSize;
  initialNote?: string;
  compact?: boolean;
}) {
  const [data, setData] = useState<Enquiry>(() => ({
    ...initial,
    plotSize: initialSize && plotSizes.includes(initialSize) ? initialSize : "",
    message: initialNote ?? "",
  }));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const id = (k: string) => `${idPrefix}-${k}`;

  const set = <K extends keyof Enquiry>(k: K, v: Enquiry[K]) => setData((prev) => ({ ...prev, [k]: v }));

  useEffect(() => {
    if (touched) setErrors(validateEnquiry(data));
  }, [data, touched]);

  useEffect(() => {
    const onSize = (e: Event) => {
      const detail = (e as CustomEvent<PlotSize | { size: PlotSize; note?: string }>).detail;
      if (typeof detail === "string") {
        if (plotSizes.includes(detail)) setData((prev) => ({ ...prev, plotSize: detail }));
      } else if (detail && plotSizes.includes(detail.size)) {
        setData((prev) => ({
          ...prev,
          plotSize: detail.size,
          message: detail.note ?? prev.message,
        }));
      }
    };
    window.addEventListener("rr:plot-size", onSize);
    return () => window.removeEventListener("rr:plot-size", onSize);
  }, []);

  useEffect(() => {
    if (!initialSize && !initialNote) return;
    setData((prev) => ({
      ...prev,
      plotSize: initialSize && plotSizes.includes(initialSize) ? initialSize : prev.plotSize,
      message: initialNote ?? prev.message,
    }));
  }, [initialSize, initialNote]);

  const a11y = (k: keyof Enquiry) => ({
    id: id(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id(k)}-error` : undefined,
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const v = validateEnquiry(data);
    setErrors(v);
    const first = Object.keys(v)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerMsg("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  const waMessage = `Hello ${site.developer}, I'm ${data.name || "interested"} — enquiring about ${site.name}${
    data.plotSize ? ` (preferred plot size: ${data.plotSize})` : ""
  }.`;

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[380px] flex-col justify-center"
            role="status"
          >
            <span className="bg-forest text-ivory mb-6 grid h-14 w-14 place-items-center rounded-full">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h3 className="display text-[clamp(34px,4vw,54px)]">Thank you, {data.name.trim().split(" ")[0]}.</h3>
            <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-ink/70">
              We&apos;ve received your request. Our team will call you back on {data.mobile} to discuss
              the available plots and arrange your site visit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="bg-forest text-ivory rounded-full px-5 py-3 text-[14px] font-medium">
                Call {site.phone}
              </a>
              <button
                type="button"
                onClick={() => {
                  setData(initial);
                  setErrors({});
                  setTouched(false);
                  setStatus("idle");
                }}
                className="border-ink/15 rounded-full border px-5 py-3 text-[14px] font-medium"
              >
                Send another request
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={form}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`grid ${compact ? "gap-4" : "gap-7 sm:grid-cols-2"}`}
            aria-label="Enquiry form"
          >
            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor={id("company")}>Company</label>
              <input
                id={id("company")}
                tabIndex={-1}
                autoComplete="off"
                value={data.company}
                onChange={(e) => set("company", e.target.value)}
              />
            </div>

            <Field id={id("name")} label="Full Name" error={errors.name}>
              <input
                {...a11y("name")}
                autoComplete="name"
                value={data.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Your full name"
                className={inputCls(errors.name)}
              />
            </Field>

            <Field id={id("mobile")} label="Mobile Number" error={errors.mobile}>
              <input
                {...a11y("mobile")}
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                autoComplete="tel-national"
                value={data.mobile}
                onChange={(e) => set("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit mobile number"
                className={inputCls(errors.mobile)}
              />
            </Field>

            <fieldset className={compact ? "" : "sm:col-span-2"} aria-describedby={errors.plotSize ? `${id("plotSize")}-error` : undefined}>
              <legend className="eyebrow mb-2.5 text-ink/55">Preferred Plot Size</legend>
              <div className="flex flex-wrap gap-1.5 sm:gap-2" id={id("plotSize")} tabIndex={-1}>
                {plotSizes.map((s) => {
                  const on = data.plotSize === s;
                  return (
                    <label
                      key={s}
                      className={`cursor-pointer rounded-full border whitespace-nowrap transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-forest/40 ${
                        compact ? "px-3 py-2 text-[12px] font-medium" : "px-3.5 py-2 text-[12.5px] font-medium"
                      } ${
                        on
                          ? "bg-forest border-forest text-ivory"
                          : errors.plotSize
                            ? "border-[#a1361f]/50 text-ink/70"
                            : "border-ink/15 text-ink/70 hover:border-ink/35"
                      }`}
                    >
                      <input
                        type="radio"
                        name={id("plotSize")}
                        value={s}
                        checked={on}
                        onChange={() => set("plotSize", s)}
                        className="sr-only"
                      />
                      {shortLabel[s] ?? s}
                    </label>
                  );
                })}
              </div>
              <AnimatePresence initial={false}>
                {errors.plotSize && (
                  <motion.p
                    id={`${id("plotSize")}-error`}
                    role="alert"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pt-2 text-[12.5px] text-[#a1361f]"
                  >
                    {errors.plotSize}
                  </motion.p>
                )}
              </AnimatePresence>
            </fieldset>

            <div className={compact ? "" : "sm:col-span-2"}>
              <Field id={id("message")} label="Message" error={errors.message} optional>
                <textarea
                  {...a11y("message")}
                  rows={compact ? 2 : 3}
                  value={data.message}
                  onChange={(e) => set("message", e.target.value)}
                  placeholder="Preferred time to call, site-visit date, questions about plots…"
                  className={`${inputCls(errors.message)} h-auto resize-none py-2.5`}
                />
              </Field>
            </div>

            <div className={compact ? "space-y-3 pt-1" : "flex flex-wrap items-center justify-between gap-4 sm:col-span-2"}>
              <button
                type="submit"
                disabled={status === "sending"}
                className={`bg-forest text-ivory inline-flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-6 text-[14px] font-medium transition-opacity disabled:opacity-70 ${
                  compact ? "w-full" : "min-w-[205px]"
                }`}
              >
                <span>{status === "sending" ? "Sending…" : "Request a Call Back"}</span>
                <span className="bg-ivory text-forest grid h-9 w-9 place-items-center rounded-full">
                  {status === "sending" ? (
                    <span className="border-forest/30 border-t-forest h-4 w-4 animate-spin rounded-full border-2" aria-hidden="true" />
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  )}
                </span>
              </button>
              <div className={`flex flex-wrap items-center gap-4 text-[13px] ${compact ? "justify-center" : ""}`}>
                <a href={site.phoneHref} className="text-forest font-semibold whitespace-nowrap hover:underline">
                  Call {site.phone}
                </a>
                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink/75 hover:text-forest inline-flex items-center gap-1.5 font-medium whitespace-nowrap transition-colors"
                >
                  <WhatsAppIcon size={15} />
                  WhatsApp ↗
                </a>
              </div>
            </div>

            <p className={`text-stone text-[11.5px] ${compact ? "text-center" : "-mt-3 sm:col-span-2"}`}>
              By submitting, you agree to be contacted by {site.developer} about {site.name}.
            </p>

            <AnimatePresence>
              {status === "error" && serverMsg && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl bg-[#a1361f]/8 px-4 py-3 text-[13.5px] text-[#7d2a18] sm:col-span-2"
                >
                  {serverMsg} Please call us on {site.phone} or{" "}
                  <a href={whatsappLink(waMessage)} target="_blank" rel="noreferrer" className="underline">
                    message us on WhatsApp
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4Z" />
    </svg>
  );
}
