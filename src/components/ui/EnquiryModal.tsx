"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EnquiryForm, WhatsAppIcon } from "@/components/ui/EnquiryForm";
import type { PlotSize } from "@/lib/enquiry";
import { site, siteVisitMessage, whatsappLink } from "@/lib/site";

export type EnquiryModalDetail = {
  size?: PlotSize;
  note?: string;
};

/** Opens the site-wide "Book a Site Visit" / "Enquire" popup card. */
export function openEnquiryModal(detail?: EnquiryModalDetail) {
  window.dispatchEvent(new CustomEvent<EnquiryModalDetail>("rr:open-enquiry", { detail }));
}

/**
 * Site-wide Enquiry Popup Card triggered by "Book a Site Visit" and
 * "Enquire" buttons across the page.
 */
export function EnquiryModal() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<EnquiryModalDetail>({});

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<EnquiryModalDetail | undefined>).detail ?? {};
      setDetail(d);
      setOpen(true);
    };
    window.addEventListener("rr:open-enquiry", onOpen);
    return () => window.removeEventListener("rr:open-enquiry", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            className="bg-night/70 fixed inset-0 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Popup Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-ivory text-ink border-ink/10 relative z-10 flex max-h-[90svh] w-full max-w-[540px] flex-col overflow-hidden rounded-[24px] border shadow-[0_32px_80px_-20px_rgba(0,0,0,0.55)]"
          >
            <div
              data-lenis-prevent
              className="overflow-y-auto p-5 sm:p-7 [scrollbar-color:rgba(17,17,16,0.2)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-ink/20 [&::-webkit-scrollbar-track]:bg-transparent"
            >
              <div className="border-ink/10 mb-5 flex items-start justify-between gap-4 border-b pb-4">
                <div>
                  <p className="eyebrow text-forest">
                    {site.name} · {site.address}
                  </p>
                  <h2
                    id="enquiry-modal-title"
                    className="font-display mt-1 text-[clamp(24px,3vw,32px)] leading-tight font-medium tracking-[-0.025em]"
                  >
                    Book a Site Visit
                  </h2>
                  <p className="text-stone mt-1 text-[13px]">
                    Share your details and we&apos;ll call you back to arrange your visit.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close enquiry popup"
                  className="border-ink/15 text-ink hover:bg-ink/5 grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <EnquiryForm
                idPrefix="modal-enq"
                initialSize={detail.size}
                initialNote={detail.note}
              />

              <div className="border-ink/10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-[13px]">
                <a href={site.phoneHref} className="text-ink hover:text-forest font-medium transition-colors">
                  Call: {site.phone}
                </a>
                <a
                  href={whatsappLink(detail.note || siteVisitMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-forest hover:text-gold inline-flex items-center gap-1.5 font-medium transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  Message on WhatsApp ↗
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

