"use client";

import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SitePlan, run, plots, plotArea, formatCents, metersToFeet, type PlotId } from "@/components/ui/SitePlan";
import { openEnquiryModal } from "@/components/ui/EnquiryModal";
import type { PlotSize } from "@/lib/enquiry";
import { site, whatsappLink } from "@/lib/site";

type Preset = {
  key: string;
  label: string;
  sub: string;
  plots: PlotId[];
  enquiry: PlotSize;
};

const presets: Preset[] = [
  { key: "single", label: "Single Plot", sub: "6.50 – 8.30 Cents", plots: [1], enquiry: "6.5 – 8.3 Cents" },
  { key: "15", label: "15 Cents", sub: "2 Adjoining Plots", plots: run(3, 2), enquiry: "15 Cents" },
  { key: "20", label: "20 Cents", sub: "3 Adjoining Plots", plots: run(6, 3), enquiry: "20 Cents" },
  { key: "30", label: "Up to 30 Cents", sub: "4 Adjoining Plots", plots: run(8, 4), enquiry: "30 Cents" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Lets other sections pre-select a plot size (and optional plot note) in the enquiry form. */
export const selectPlotSize = (size: PlotSize, note?: string) =>
  window.dispatchEvent(new CustomEvent("rr:plot-size", { detail: note ? { size, note } : size }));

function inferEnquirySize(totalCents: number, count: number): PlotSize {
  if (count <= 1) return "6.5 – 8.3 Cents";
  if (totalCents <= 16.5) return "15 Cents";
  if (totalCents <= 23.5) return "20 Cents";
  return "30 Cents";
}

/**
 * SECTION 02 — Dual-Mode Interactive Plot Finder & Specs Table.
 * Buyers can click any plot (01–11) on the SVG layout or in the table,
 * switch between single-plot inspection and multi-plot combining, or pick
 * a preset parcel size — then carry that exact selection into the enquiry form.
 */
export function PlotOptions() {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<PlotId[]>([1]);
  const [combineMode, setCombineMode] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>("single");
  const [hover, setHover] = useState<PlotId | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-p-line]"), {
        yPercent: 105,
        duration: 1.0,
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root },
  );

  const selectedPlots = useMemo(
    () => plots.filter((p) => selected.includes(p.id)).sort((a, b) => a.id - b.id),
    [selected],
  );

  const totalCents = useMemo(() => plotArea(selected), [selected]);
  const totalSqft = useMemo(() => Math.round(totalCents * 435.6), [totalCents]);
  const totalFrontageM = useMemo(
    () => selectedPlots.reduce((sum, p) => sum + p.frontageM, 0),
    [selectedPlots],
  );
  const depthRange = useMemo(() => {
    if (!selectedPlots.length) return null;
    const allDepths = selectedPlots.flatMap((p) => [p.depthLeftM, p.depthRightM]);
    return {
      min: Math.min(...allDepths).toFixed(2),
      max: Math.max(...allDepths).toFixed(2),
    };
  }, [selectedPlots]);

  const enquirySize = inferEnquirySize(totalCents, selectedPlots.length);
  const selectionTitle =
    selectedPlots.length === 1
      ? `Plot ${pad(selectedPlots[0].id)}`
      : `Plots ${selectedPlots.map((p) => pad(p.id)).join(", ")}`;
  const enquiryNote = `Interested in ${selectionTitle} (${formatCents(totalCents)} Cents / ~${totalSqft.toLocaleString("en-IN")} sq.ft) at ${site.name}.`;

  const handlePlotClick = (id: PlotId) => {
    setActivePreset(null);
    if (!combineMode) {
      setSelected([id]);
      return;
    }
    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      return [...prev, id].sort((a, b) => a - b);
    });
  };

  const applyPreset = (p: Preset) => {
    setActivePreset(p.key);
    setCombineMode(p.plots.length > 1);
    setSelected(p.plots);
  };

  return (
    <section
      ref={root}
      id="plots"
      aria-labelledby="plots-title"
      className="bg-paper text-ink border-ink/10 border-b py-16 md:py-24"
    >
      <div className="px-gutter">
        {/* Header & Presets */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-forest mb-4">Interactive Plot Finder</p>
            <h2 id="plots-title" className="display text-[clamp(36px,4.5vw,68px)] leading-[0.95]">
              {["Pick a Plot or", "Combine Adjoining Parcels."].map((l) => (
                <span key={l} className="line-mask">
                  <span data-p-line>{l}</span>
                </span>
              ))}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setCombineMode((m) => !m);
                setActivePreset(null);
                if (combineMode && selected.length > 1) setSelected([selected[0]]);
              }}
              aria-pressed={combineMode}
              className={`shrink-0 rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors ${
                combineMode
                  ? "bg-gold border-gold text-ink"
                  : "border-ink/20 text-ink hover:border-forest hover:text-forest"
              }`}
            >
              {combineMode ? "Multi-Plot Combine: ON" : "Combine Multiple Plots"}
            </button>
            <span className="text-stone text-[12px]">
              {combineMode ? "Click plots on the map to add/remove" : "Click any plot to inspect"}
            </span>
          </div>
        </div>

        {/* Size Presets Bar */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {presets.map((p) => {
            const on = activePreset === p.key;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => applyPreset(p)}
                className={`rounded-[16px] border p-3.5 text-left transition-colors sm:p-4 ${
                  on
                    ? "bg-forest border-forest text-ivory"
                    : "bg-ivory/60 border-ink/10 text-ink hover:border-forest/40"
                }`}
              >
                <span className={`block text-[10.5px] font-medium tracking-[0.14em] uppercase sm:text-[11px] ${on ? "text-gold" : "text-stone"}`}>
                  {p.sub}
                </span>
                <span className="font-display mt-1 block text-[17px] font-medium tracking-[-0.02em] sm:text-[20px]">
                  {p.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Explorer: Interactive SVG Map + Selected Plot Inspector */}
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Site Plan */}
          <div className="bg-ivory/70 border-ink/10 flex min-w-0 flex-col justify-between rounded-[22px] border p-4 sm:p-6 lg:col-span-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="text-ink/75 font-medium">
                {hover
                  ? `Hovering Plot ${pad(hover)} — ${formatCents(plots.find((p) => p.id === hover)?.area ?? 0)} Cents`
                  : "Panchayat Road Frontage · Plots 01 to 11"}
              </span>
              <div className="flex items-center gap-4 text-[11.5px]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="bg-forest inline-block h-2.5 w-2.5 rounded-sm" />
                  Selected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="border-forest/30 bg-[#f7f3ea] inline-block h-2.5 w-2.5 rounded-sm border" />
                  Available (Indicative)
                </span>
              </div>
            </div>

            {/* On phones the plan is wider than the screen and scrolls sideways —
                say so, or visitors only ever see plots 01–06. */}
            <p className="text-forest mb-2 flex items-center gap-1.5 text-[12px] font-medium sm:hidden">
              Swipe to see all 11 plots
              <svg width="14" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M1 5h14M11 1l4 4-4 4" />
              </svg>
            </p>
            <div className="relative">
              <div className="overflow-x-auto pb-1 sm:overflow-visible sm:pb-0">
                <SitePlan
                  interactive
                  showAreas
                  highlight={selected}
                  hovered={hover}
                  onHover={setHover}
                  onSelect={handlePlotClick}
                  className="block h-auto w-full min-w-[540px] sm:min-w-0"
                  title="Interactive RR Garden site plan — click any plot from 01 to 11 to inspect dimensions"
                />
              </div>
              <span
                aria-hidden="true"
                className="from-ivory pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l to-transparent sm:hidden"
              />
            </div>

            <p className="text-stone mt-3 text-[11.5px]">
              Indicative layout redrawn from the JS Groups plan. Plot 12 (1.20 cents) is a narrow boundary strip and is not offered for sale.
            </p>
          </div>

          {/* Selected Plot Inspector */}
          <div className="bg-forest text-ivory flex min-w-0 flex-col justify-between rounded-[22px] p-5 sm:p-7 lg:col-span-4">
            <div>
              <div className="border-ivory/15 flex items-start justify-between gap-2 border-b pb-4">
                <div className="min-w-0">
                  <p className="text-gold text-[11px] font-medium tracking-[0.16em] uppercase">
                    {selectedPlots.length > 1 ? `${selectedPlots.length} Plots Combined` : "Selected Parcel"}
                  </p>
                  <h3 className="font-display mt-1 text-[24px] leading-tight font-medium tracking-[-0.025em] xl:text-[28px]">
                    {selectionTitle}
                  </h3>
                </div>
                <span className="bg-ivory/15 text-ivory shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap">
                  Available (Indicative)
                </span>
              </div>

              <dl className="mt-5 space-y-3.5 text-[14px]">
                <div className="border-ivory/10 flex items-baseline justify-between border-b pb-2.5">
                  <dt className="text-ivory/65">Total Area</dt>
                  <dd className="font-display text-gold text-[22px] font-medium">
                    {formatCents(totalCents)} Cents
                  </dd>
                </div>
                <div className="border-ivory/10 flex items-baseline justify-between border-b pb-2.5">
                  <dt className="text-ivory/65">Approx. Sq.Ft</dt>
                  <dd className="font-medium">~{totalSqft.toLocaleString("en-IN")} sq.ft</dd>
                </div>
                <div className="border-ivory/10 flex items-baseline justify-between border-b pb-2.5">
                  <dt className="text-ivory/65">Road Frontage</dt>
                  <dd className="font-medium">
                    {totalFrontageM.toFixed(2)} m ({metersToFeet(totalFrontageM)} ft)
                  </dd>
                </div>
                {depthRange && (
                  <div className="border-ivory/10 flex items-baseline justify-between border-b pb-2.5">
                    <dt className="text-ivory/65">Plot Depth</dt>
                    <dd className="font-medium">
                      {depthRange.min === depthRange.max
                        ? `${depthRange.min} m`
                        : `${depthRange.min} – ${depthRange.max} m`}
                    </dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between">
                  <dt className="text-ivory/65">Price</dt>
                  <dd className="font-medium">On Request</dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  selectPlotSize(enquirySize, enquiryNote);
                  openEnquiryModal({ size: enquirySize, note: enquiryNote });
                }}
                className="bg-gold text-ink hover:bg-ivory flex w-full cursor-pointer items-center justify-center rounded-full px-5 py-3.5 text-center text-[13.5px] font-medium transition-colors"
              >
                Enquire for {selectionTitle}
              </button>
              <a
                href={whatsappLink(`Hello ${site.developer}, I'd like price and availability details for ${selectionTitle} (${formatCents(totalCents)} Cents) at ${site.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="border-ivory/25 text-ivory hover:bg-ivory/10 flex w-full items-center justify-center rounded-full border px-5 py-3 text-center text-[13px] font-medium transition-colors"
              >
                WhatsApp for {selectionTitle} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
