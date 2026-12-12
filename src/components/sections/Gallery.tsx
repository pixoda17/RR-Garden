"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { gallery } from "@/lib/gallery";
import { Lightbox } from "@/components/ui/Lightbox";
import { site, whatsappLink } from "@/lib/site";

/**
 * SECTION — Site Views & Layout Plan Gallery.
 * Showcases the real site photography and the official Panchayat Road layout
 * drawing in a clean, structured plot-sales grid with full-screen lightbox zoom.
 */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const realMedia = useMemo(() => gallery.filter((g) => Boolean(g.src)), []);
  const photos = useMemo(
    () => realMedia.map((g) => ({ src: g.src!, alt: g.alt ?? g.caption, caption: g.caption })),
    [realMedia],
  );

  const aerial = realMedia[0];
  const sunset = realMedia[1];
  const layoutPlan = realMedia[2];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-g-line]"), {
        yPercent: 105,
        duration: 1.0,
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(q("[data-g-card]"), {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 68%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="gallery" aria-labelledby="gallery-title" className="bg-night text-ivory py-20 md:py-28">
      <div className="px-gutter">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-gold mb-4">Site Views & Layout</p>
            <h2 id="gallery-title" className="display text-[clamp(38px,5vw,76px)] leading-[0.95]">
              {["Take a Closer Look", "at RR Garden."].map((l) => (
                <span key={l} className="line-mask">
                  <span data-g-line>{l}</span>
                </span>
              ))}
            </h2>
          </div>
          <p className="text-ivory/65 max-w-[420px] text-[14.5px] leading-relaxed">
            Inspect the site from above, see the internal road at golden hour, or open the full-size Panchayat Road layout plan.
          </p>
        </div>

        {/* 3-Asset Plot-Sales Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Featured Aerial Photo */}
          {aerial && (
            <button
              type="button"
              data-g-card
              onClick={() => setOpen(0)}
              aria-label={`Open full-size image: ${aerial.caption}`}
              className="border-ivory/12 group relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-[22px] border text-left lg:col-span-7 lg:aspect-auto lg:min-h-[400px]"
            >
              <Image
                src={aerial.src!}
                alt={aerial.alt ?? aerial.caption}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                style={{ objectPosition: aerial.position }}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <span className="bg-gold text-ink inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.12em] uppercase">
                    Aerial View
                  </span>
                  <p className="font-display mt-2 text-[22px] font-medium tracking-[-0.02em] text-white">
                    {aerial.caption}
                  </p>
                  <p className="text-ivory/70 mt-0.5 text-[12.5px]">
                    Marked plots in a single row along Panchayat Road
                  </p>
                </div>
                <span className="bg-ivory/15 text-ivory group-hover:bg-gold group-hover:text-ink shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium backdrop-blur-md transition-colors">
                  Zoom ↗
                </span>
              </div>
            </button>
          )}

          {/* Sunset Road Photo */}
          {sunset && (
            <button
              type="button"
              data-g-card
              onClick={() => setOpen(1)}
              aria-label={`Open full-size image: ${sunset.caption}`}
              className="border-ivory/12 group relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-[22px] border text-left lg:col-span-5 lg:aspect-auto lg:min-h-[400px]"
            >
              <Image
                src={sunset.src!}
                alt={sunset.alt ?? sunset.caption}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <span className="bg-ivory/15 text-ivory inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.12em] uppercase backdrop-blur-md">
                    Road & Surroundings
                  </span>
                  <p className="font-display mt-2 text-[22px] font-medium tracking-[-0.02em] text-white">
                    {sunset.caption}
                  </p>
                  <p className="text-ivory/70 mt-0.5 text-[12.5px]">
                    Paved internal access, street lighting & greenery
                  </p>
                </div>
                <span className="bg-ivory/15 text-ivory group-hover:bg-gold group-hover:text-ink shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium backdrop-blur-md transition-colors">
                  Zoom ↗
                </span>
              </div>
            </button>
          )}

          {/* Official Layout Plan Card */}
          {layoutPlan && (
            <div
              data-g-card
              className="bg-forest-deep border-ivory/12 grid items-center gap-6 rounded-[22px] border p-5 sm:p-7 lg:col-span-12 lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setOpen(2)}
                aria-label={`Open full-size image: ${layoutPlan.caption}`}
                className="group relative aspect-[16/9] cursor-zoom-in overflow-hidden rounded-[16px] bg-white lg:col-span-7 lg:aspect-[16/8]"
              >
                <Image
                  src={layoutPlan.src!}
                  alt={layoutPlan.alt ?? layoutPlan.caption}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <span className="bg-night/80 text-ivory group-hover:bg-gold group-hover:text-ink absolute right-3 bottom-3 rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors">
                  Click to Enlarge
                </span>
              </button>

              <div className="lg:col-span-5 lg:pl-2">
                <p className="eyebrow text-gold">Measured Drawing</p>
                <h3 className="font-display mt-2 text-[28px] leading-tight font-medium tracking-[-0.025em]">
                  Panchayat Road Layout Plan
                </h3>
                <p className="text-ivory/70 mt-3 text-[14.5px] leading-relaxed">
                  View the complete layout drawing with individual plot boundaries, road frontage, and exact area in cents (6.50 to 8.30 cents per plot).
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setOpen(2)}
                    className="bg-gold text-ink hover:bg-ivory rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors"
                  >
                    Open Full-Size Plan
                  </button>
                  <a
                    href={whatsappLink(`Hello ${site.developer}, please share the high-resolution layout plan for ${site.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="border-ivory/25 text-ivory hover:bg-ivory/10 rounded-full border px-5 py-2.5 text-[13px] font-medium transition-colors"
                  >
                    Get Plan on WhatsApp ↗
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Site Walkthrough Videos (9:16 portrait / reel format) */}
        <div className="mt-14">
          <div className="mx-auto mb-8 max-w-[640px] text-center">
            <p className="eyebrow text-gold">Site Videos</p>
            <h3 className="font-display mt-1.5 text-[28px] font-medium tracking-[-0.02em] sm:text-[34px]">
              On-Site Walkthroughs
            </h3>
            <p className="text-ivory/65 mt-1.5 text-[14px]">
              Real vertical site footage from {site.name}, {site.address}
            </p>
          </div>

          <div className="mx-auto grid max-w-[740px] gap-6 sm:grid-cols-2">
            {[
              {
                src: "/videos/rr-site-video-1.mp4",
                poster: "/images/rr-aerial.webp",
                title: "Site Walkthrough — Part 1",
                subtitle: "Access road & plot frontage view",
              },
              {
                src: "/videos/rr-site-video-2.mp4",
                poster: "/images/rr-hero.webp",
                title: "Site Walkthrough — Part 2",
                subtitle: "Layout surroundings & site overview",
              },
            ].map((vid) => (
              <div
                key={vid.src}
                data-g-card
                className="bg-forest-deep border-ivory/12 mx-auto w-full max-w-[300px] overflow-hidden rounded-[24px] border p-3 sm:max-w-[340px] sm:p-3.5"
              >
                <div className="relative aspect-[9/16] max-h-[70vh] w-full overflow-hidden rounded-[16px] bg-black sm:max-h-none">
                  <video
                    src={vid.src}
                    poster={vid.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="mt-3.5 px-1 text-center">
                  <p className="font-display text-[19px] font-medium tracking-[-0.02em] text-white">
                    {vid.title}
                  </p>
                  <p className="text-ivory/65 mt-0.5 text-[13px]">{vid.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="border-ivory/12 mt-10 flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center">
          <p className="text-ivory/60 text-[13.5px]">
            Want to walk the plots in person? Schedule a guided site visit on Mangalam Road.
          </p>
          <Link
            href="/#contact"
            className="bg-ivory text-forest hover:bg-gold hover:text-ink inline-flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors"
          >
            Experience RR Garden in Person →
          </Link>
        </div>
      </div>

      <Lightbox images={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
