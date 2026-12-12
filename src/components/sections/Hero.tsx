"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site, siteVisitMessage, whatsappLink } from "@/lib/site";
import { SitePlan, plots } from "@/components/ui/SitePlan";

/**
 * SECTION 01 — Center-Aligned Plot-Sales Hero.
 * Centered headline, positioning, and CTAs above a framed aerial site view
 * and compact plot-inventory summary card.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-hero-line]"), {
        yPercent: 105,
        duration: 1.0,
        stagger: 0.06,
        ease: "expo.out",
      });
      gsap.from(q("[data-hero-fade]"), {
        y: 18,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.05,
        ease: "expo.out",
        delay: 0.12,
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="home"
      aria-label="RR Garden — Residential Plots for Sale"
      className="bg-ivory text-ink border-ink/10 border-b pt-[calc(var(--nav-h)+28px)] pb-14 md:pt-[calc(var(--nav-h)+44px)] md:pb-20"
    >
      <div className="px-gutter mx-auto max-w-[1080px] text-center">
        {/* Eyebrow & status */}
        <div data-hero-fade className="mb-5 flex flex-wrap items-center justify-center gap-2.5">
          <span className="bg-forest/10 text-forest inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11.5px] font-medium">
            <span className="bg-forest h-1.5 w-1.5 rounded-full" />
            Residential Plots for Sale
          </span>
          <span className="text-stone text-[12.5px] font-medium">
            {site.address} · By {site.developer}
          </span>
        </div>

        {/* Centered Headline */}
        <h1 className="display mx-auto text-[clamp(40px,5.6vw,80px)] leading-[0.94] tracking-[-0.04em]">
          {["Exclusive Plots on", "Mangalam Road."].map((line) => (
            <span key={line} className="line-mask">
              <span data-hero-line>{line}</span>
            </span>
          ))}
        </h1>

        {/* Centered Subcopy */}
        <p data-hero-fade className="text-ink/75 mx-auto mt-5 max-w-[640px] text-[15.5px] leading-relaxed md:text-[17px]">
          {site.name} is a low-density plotted layout by {site.developer}—featuring individual parcels from{" "}
          <strong className="text-ink font-medium">{site.project.sizeRange}</strong> along a single Panchayat Road,
          with adjoining plots combinable up to <strong className="text-ink font-medium">30 cents</strong>.
        </p>

        {/* Centered Primary CTAs */}
        <div data-hero-fade className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#plots"
            className="bg-forest text-ivory hover:bg-forest-deep inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[13.5px] font-medium transition-colors"
          >
            Explore Plots & Dimensions
          </Link>
          <Link
            href="/#contact"
            className="border-forest/25 text-forest hover:bg-forest/5 inline-flex items-center justify-center rounded-full border px-6 py-3.5 text-[13.5px] font-medium transition-colors"
          >
            Book Site Visit
          </Link>
        </div>

        <div data-hero-fade className="mt-4 flex flex-wrap items-center justify-center gap-5 text-[13px]">
          <a href={site.phoneHref} className="text-ink hover:text-forest font-medium transition-colors">
            Call: {site.phone}
          </a>
          <span className="text-ink/20">•</span>
          <a
            href={whatsappLink(siteVisitMessage)}
            target="_blank"
            rel="noreferrer"
            className="text-forest hover:text-gold font-medium transition-colors"
          >
            WhatsApp for Price & Availability ↗
          </a>
        </div>

        {/* Centered Aerial View + Plot Inventory Strip */}
        <div data-hero-fade className="mt-10 grid items-stretch gap-5 text-left lg:grid-cols-12">
          <div className="border-ink/12 bg-forest-deep relative aspect-[16/9] overflow-hidden rounded-[22px] border shadow-[0_24px_50px_-24px_rgba(17,17,16,0.28)] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
            <Image
              src="/images/rr-aerial.webp"
              alt="Aerial view of RR Garden residential plots and tree-lined road on Mangalam Road, Tiruppur"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-gold text-[11px] font-medium tracking-[0.16em] uppercase">Site Overview</p>
                <p className="text-ivory mt-0.5 text-[14px] font-medium">
                  Panchayat Road Frontage · Ready for Individual Homes
                </p>
              </div>
              <Link
                href="/#gallery"
                className="bg-ivory/95 text-ink hover:bg-gold rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors"
              >
                View Site Photos
              </Link>
            </div>
          </div>

          <div className="bg-paper border-ink/12 flex flex-col justify-between rounded-[22px] border p-6 shadow-[0_24px_55px_-28px_rgba(17,17,16,0.2)] lg:col-span-5">
            <div className="border-ink/10 flex items-center justify-between gap-2 border-b pb-3.5">
              <div>
                <p className="eyebrow text-forest">Plot Inventory</p>
                <h2 className="font-display mt-0.5 text-[21px] font-medium tracking-[-0.02em]">
                  {site.name} Layout
                </h2>
              </div>
              <span className="bg-forest/10 text-forest rounded-full px-2.5 py-1 text-[11px] font-medium">
                Available (Indicative)
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="bg-ivory/70 rounded-[12px] p-3">
                <dt className="text-stone text-[10.5px] font-medium tracking-[0.12em] uppercase">Individual</dt>
                <dd className="font-display text-forest mt-1 text-[16.5px] leading-tight font-medium sm:text-[19px]">
                  6.50 – 8.30 Cents
                </dd>
              </div>
              <div className="bg-ivory/70 rounded-[12px] p-3">
                <dt className="text-stone text-[10.5px] font-medium tracking-[0.12em] uppercase">Combined</dt>
                <dd className="font-display text-ink mt-1 text-[16.5px] leading-tight font-medium sm:text-[19px]">
                  15 / 20 / 30 Cents
                </dd>
              </div>
              <div className="bg-ivory/70 rounded-[12px] p-3">
                <dt className="text-stone text-[10.5px] font-medium tracking-[0.12em] uppercase">Access</dt>
                <dd className="font-display text-ink mt-1 text-[15.5px] leading-tight font-medium sm:text-[17px]">
                  1 Internal Road
                </dd>
              </div>
              <div className="bg-ivory/70 rounded-[12px] p-3">
                <dt className="text-stone text-[10.5px] font-medium tracking-[0.12em] uppercase">Pricing</dt>
                <dd className="font-display text-ink mt-1 text-[15.5px] leading-tight font-medium sm:text-[17px]">
                  On Request
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
                <span className="text-ink/70 font-medium">Layout Preview (Plots 01 – 11)</span>
                <Link href="/#plots" className="text-forest hover:text-gold font-medium transition-colors">
                  Inspect dimensions →
                </Link>
              </div>
              <Link
                href="/#plots"
                className="border-ink/10 hover:border-forest/40 block overflow-hidden rounded-[12px] border transition-colors"
                aria-label="Open interactive plot finder"
              >
                <SitePlan
                  highlight={plots.map((p) => p.id)}
                  showLabels={false}
                  className="block h-auto w-full"
                  title="RR Garden layout preview"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
