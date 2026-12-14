"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { gallery } from "@/lib/gallery";
import { Lightbox } from "@/components/ui/Lightbox";
import { openEnquiryModal } from "@/components/ui/EnquiryModal";
import { site, whatsappLink } from "@/lib/site";

type Tab = "all" | "photos" | "layout";

const tabs: { key: Tab; label: string }[] = [
  { key: "all", label: "All Media" },
  { key: "photos", label: "Site Photos" },
  { key: "layout", label: "Layout Plan" },
];

/**
 * SECTION — Photo-First Site Gallery.
 * Clean filterable gallery grid with full-screen lightbox zoom for all site
 * photography and the measured Panchayat Road layout drawing.
 */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<Tab>("all");
  const [open, setOpen] = useState<number | null>(null);

  const realMedia = useMemo(() => gallery.filter((g) => Boolean(g.src)), []);

  const filtered = useMemo(() => {
    if (tab === "photos") return realMedia.filter((g) => g.kind !== "layout");
    if (tab === "layout") return realMedia.filter((g) => g.kind === "layout");
    return realMedia;
  }, [realMedia, tab]);

  const photos = useMemo(
    () => filtered.map((g) => ({ src: g.src!, alt: g.alt ?? g.caption, caption: g.caption })),
    [filtered],
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-g-line]"), {
        yPercent: 105,
        duration: 0.9,
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-paper text-ink border-ink/10 border-y py-14 md:py-20"
    >
      <div className="px-gutter">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-forest mb-2.5">Gallery</p>
            <h2 id="gallery-title" className="display text-[clamp(32px,4vw,56px)] leading-[0.96]">
              {["Take a Closer Look", "at RR Garden."].map((l) => (
                <span key={l} className="line-mask">
                  <span data-g-line>{l}</span>
                </span>
              ))}
            </h2>
          </div>

          <div role="tablist" aria-label="Filter gallery" className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-forest text-ivory"
                      : "bg-ivory text-ink/75 hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Photo-First Gallery Grid */}
        <div
          className={`mt-8 grid gap-4 ${
            filtered.length === 1
              ? "max-w-[680px]"
              : filtered.length === 2
                ? "sm:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filtered.map((item, idx) => {
            const isLayout = item.fit === "contain";

            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setOpen(idx)}
                aria-label={`Open full-size image: ${item.caption}`}
                className={`group border-ink/12 relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-[18px] border text-left ${
                  isLayout ? "bg-ivory/50" : "bg-night"
                }`}
              >
                <Image
                  src={item.src!}
                  alt={item.alt ?? item.caption}
                  fill
                  sizes={filtered.length === 1 ? "(min-width: 768px) 680px, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  style={{ objectPosition: item.position }}
                  className={`${
                    isLayout ? "object-contain p-3 sm:p-4" : "object-cover"
                  } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />

                {/* Gradient & Caption */}
                <div
                  className={`pointer-events-none absolute inset-0 ${
                    isLayout
                      ? "bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-90"
                      : "bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                  }`}
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <span className="bg-paper/90 text-ink inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase">
                      {isLayout ? "Measured Layout" : item.kind === "aerial" ? "Aerial View" : "Site Photo"}
                    </span>
                    <p className="font-display mt-1 truncate text-[17px] font-medium tracking-[-0.02em] text-white sm:text-[18px]">
                      {item.caption}
                    </p>
                  </div>
                  <span className="bg-paper/95 text-ink group-hover:bg-gold shrink-0 rounded-full px-3 py-1 text-[11.5px] font-medium shadow-sm transition-colors">
                    View ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Action Strip */}
        <div className="border-ink/10 mt-10 flex flex-col items-start justify-between gap-4 border-t pt-7 sm:flex-row sm:items-center">
          <p className="text-stone text-[13.5px]">
            Tap any image to inspect full-screen in the gallery viewer.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={whatsappLink(`Hello ${site.developer}, please share the layout plan and site photos for ${site.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="border-ink/20 text-ink hover:border-forest hover:text-forest rounded-full border px-4 py-2.5 text-[13px] font-medium transition-colors"
            >
              Get Plan on WhatsApp ↗
            </a>
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="bg-forest text-ivory hover:bg-forest-deep cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors"
            >
              Book a Site Visit →
            </button>
          </div>
        </div>
      </div>

      <Lightbox images={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
