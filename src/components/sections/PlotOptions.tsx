"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SitePlan, run, plots, plotArea, formatCents, metersToFeet, type PlotId } from "@/components/ui/SitePlan";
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

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCombineMode((m) => !m);
                setActivePreset(null);
                if (combineMode && selected.length > 1) setSelected([selected[0]]);
              }}
              aria-pressed={combineMode}
              className={`rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors ${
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
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {presets.map((p) => {
            const on = activePreset === p.key;
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => applyPreset(p)}
                className={`rounded-[16px] border p-4 text-left transition-colors ${
                  on
                    ? "bg-forest border-forest text-ivory"
                    : "bg-ivory/60 border-ink/10 text-ink hover:border-forest/40"
                }`}
              >
                <span className={`block text-[11px] font-medium tracking-[0.14em] uppercase ${on ? "text-gold" : "text-stone"}`}>
                  {p.sub}
                </span>
                <span className="font-display mt-1 block text-[20px] font-medium tracking-[-0.02em]">
                  {p.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Explorer: Interactive SVG Map + Selected Plot Inspector */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Interactive Site Plan */}
          <div className="bg-ivory/70 border-ink/10 rounded-[22px] border p-4 sm:p-6 lg:col-span-8">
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

            <SitePlan
              interactive
              showAreas
              highlight={selected}
              hovered={hover}
              onHover={setHover}
              onSelect={handlePlotClick}
              className="block h-auto w-full"
              title="Interactive RR Garden site plan — click any plot from 01 to 11 to inspect dimensions"
            />

            <p className="text-stone mt-3 text-[11.5px]">
              Indicative layout redrawn from the JS Groups plan. Plot 12 (1.20 cents) is a narrow boundary strip and is not offered for sale.
            </p>
          </div>

          {/* Selected Plot Inspector */}
          <div className="bg-forest text-ivory flex flex-col justify-between rounded-[22px] p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="border-ivory/15 flex items-start justify-between gap-3 border-b pb-4">
                <div>
                  <p className="text-gold text-[11px] font-medium tracking-[0.16em] uppercase">
                    {selectedPlots.length > 1 ? `${selectedPlots.length} Plots Combined` : "Selected Parcel"}
                  </p>
                  <h3 className="font-display mt-1 text-[28px] leading-tight font-medium tracking-[-0.025em]">
                    {selectionTitle}
                  </h3>
                </div>
                <span className="bg-ivory/15 text-ivory rounded-full px-3 py-1 text-[11px] font-medium">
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
              <Link
                href="/#contact"
                onClick={() => selectPlotSize(enquirySize, enquiryNote)}
                className="bg-gold text-ink hover:bg-ivory flex w-full items-center justify-center rounded-full px-5 py-3.5 text-[13.5px] font-medium transition-colors"
              >
                Enquire for {selectionTitle}
              </Link>
              <a
                href={whatsappLink(`Hello ${site.developer}, I'd like price and availability details for ${selectionTitle} (${formatCents(totalCents)} Cents) at ${site.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="border-ivory/25 text-ivory hover:bg-ivory/10 flex w-full items-center justify-center rounded-full border px-5 py-3 text-[13px] font-medium transition-colors"
              >
                WhatsApp for {selectionTitle} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Complete 11-Plot Specifications: Cards on mobile, Table on md+ */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-[22px] font-medium tracking-[-0.02em]">
              Plot-by-Plot Dimensions (01 – 11)
            </h3>
            <p className="text-stone text-[12.5px]">Tap any plot to highlight it on the layout plan</p>
          </div>

          {/* Mobile plot cards (no horizontal table scroll) */}
          <div className="grid gap-2.5 md:hidden">
            {plots.map((p) => {
              const on = selected.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePlotClick(p.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-[16px] border p-4 text-left transition-colors ${
                    on ? "bg-forest/[0.07] border-forest" : "bg-ivory/50 border-ink/12"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${on ? "bg-forest" : "bg-ink/20"}`} />
                      <span className="font-display text-[17px] font-medium">Plot {pad(p.id)}</span>
                      <span className="text-forest text-[13px] font-medium">· {formatCents(p.area)} Cents</span>
                    </div>
                    <p className="text-stone mt-1 text-[12px]">
                      ~{p.sqft.toLocaleString("en-IN")} sq.ft · Frontage {p.frontageM.toFixed(2)}m ({metersToFeet(p.frontageM)}ft)
                    </p>
                    <p className="text-stone text-[11.5px]">
                      Depth {p.depthLeftM.toFixed(2)}m / {p.depthRightM.toFixed(2)}m · Available (Indicative)
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-medium ${
                      on ? "bg-forest text-ivory" : "border-ink/20 text-ink border"
                    }`}
                  >
                    {on ? "Selected" : "Select"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop / Tablet table */}
          <div className="border-ink/12 hidden overflow-x-auto rounded-[18px] border md:block">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="bg-ivory/80 border-ink/10 text-stone border-b text-[11px] font-medium tracking-[0.12em] uppercase">
                  <th className="px-4 py-3.5">Plot</th>
                  <th className="px-4 py-3.5">Area (Cents)</th>
                  <th className="px-4 py-3.5">Approx. Sq.Ft</th>
                  <th className="px-4 py-3.5">Frontage (Road)</th>
                  <th className="px-4 py-3.5">Depth (L / R)</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-ink/10 divide-y">
                {plots.map((p) => {
                  const on = selected.includes(p.id);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => handlePlotClick(p.id)}
                      onMouseEnter={() => setHover(p.id)}
                      onMouseLeave={() => setHover(null)}
                      className={`cursor-pointer transition-colors ${
                        on ? "bg-forest/[0.06]" : "hover:bg-ivory/60"
                      }`}
                    >
                      <td className="px-4 py-3 font-medium">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${on ? "bg-forest" : "bg-ink/20"}`}
                          />
                          Plot {pad(p.id)}
                        </span>
                      </td>
                      <td className="text-forest px-4 py-3 font-medium">{formatCents(p.area)} Cents</td>
                      <td className="px-4 py-3">{p.sqft.toLocaleString("en-IN")} sq.ft</td>
                      <td className="px-4 py-3">
                        {p.frontageM.toFixed(2)} m <span className="text-stone">({metersToFeet(p.frontageM)} ft)</span>
                      </td>
                      <td className="px-4 py-3">
                        {p.depthLeftM.toFixed(2)} m / {p.depthRightM.toFixed(2)} m
                      </td>
                      <td className="px-4 py-3">
                        <span className="bg-forest/10 text-forest rounded-full px-2.5 py-0.5 text-[11.5px] font-medium">
                          Available (Indicative)
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlotClick(p.id);
                          }}
                          className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                            on
                              ? "bg-forest text-ivory"
                              : "border-ink/20 text-ink hover:border-forest hover:text-forest border"
                          }`}
                        >
                          {on ? "Selected" : "Select"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
