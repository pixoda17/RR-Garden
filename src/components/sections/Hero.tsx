"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site, siteVisitMessage, whatsappLink } from "@/lib/site";
import { openEnquiryModal } from "@/components/ui/EnquiryModal";

/**
 * SECTION 01 — Center-Aligned Full-Bleed Plot-Sales Hero.
 * Centered headline, positioning, and CTAs over a tinted site photograph.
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
      className="bg-night text-ivory border-ink/10 relative flex min-h-[82svh] items-center overflow-hidden border-b pt-[calc(var(--nav-h)+36px)] pb-16 md:pt-[calc(var(--nav-h)+48px)] md:pb-24"
    >
      {/* Background site photograph + dark gradient scrim for contrast */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/rr-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={85}
        />
        <div className="bg-night/65 absolute inset-0" />
        <div className="from-night/75 via-night/35 to-night/85 absolute inset-0 bg-gradient-to-b" />
      </div>

      <div className="px-gutter relative z-10 mx-auto max-w-[960px] text-center">
        {/* Eyebrow & status */}
        <div data-hero-fade className="mb-5 flex flex-wrap items-center justify-center gap-2.5">
          <span className="bg-ivory/15 text-ivory border-ivory/20 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11.5px] font-medium backdrop-blur-md">
            <span className="bg-gold h-1.5 w-1.5 rounded-full" />
            Residential Plots for Sale
          </span>
          <span className="text-ivory/80 text-[12.5px] font-medium">
            {site.address} · By {site.developer}
          </span>
        </div>

        {/* Centered Headline */}
        <h1 className="display mx-auto text-[clamp(42px,6vw,84px)] leading-[0.94] tracking-[-0.04em] text-white">
          {["Exclusive Plots on", "Mangalam Road."].map((line) => (
            <span key={line} className="line-mask">
              <span data-hero-line>{line}</span>
            </span>
          ))}
        </h1>

        {/* Centered Subcopy */}
        <p data-hero-fade className="text-ivory/85 mx-auto mt-5 max-w-[640px] text-[15.5px] leading-relaxed md:text-[17.5px]">
          {site.name} is a low-density plotted layout by {site.developer}—featuring individual parcels from{" "}
          <strong className="font-medium text-white">{site.project.sizeRange}</strong> along a single Panchayat Road,
          with adjoining plots combinable up to <strong className="font-medium text-white">30 cents</strong>.
        </p>

        {/* Centered Primary CTAs */}
        <div data-hero-fade className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#plots"
            className="bg-gold text-ink hover:bg-ivory inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[13.5px] font-medium transition-colors"
          >
            Explore Plots & Dimensions
          </Link>
          <button
            type="button"
            onClick={() => openEnquiryModal()}
            className="border-ivory/35 text-ivory hover:bg-ivory/15 inline-flex cursor-pointer items-center justify-center rounded-full border px-6 py-3.5 text-[13.5px] font-medium backdrop-blur-sm transition-colors"
          >
            Book Site Visit
          </button>
        </div>

        <div data-hero-fade className="mt-5 flex flex-wrap items-center justify-center gap-5 text-[13px]">
          <a href={site.phoneHref} className="text-ivory hover:text-gold font-medium transition-colors">
            Call: {site.phone}
          </a>
          <span className="text-ivory/35">•</span>
          <a
            href={whatsappLink(siteVisitMessage)}
            target="_blank"
            rel="noreferrer"
            className="text-gold hover:text-ivory font-medium transition-colors"
          >
            WhatsApp for Price & Availability ↗
          </a>
        </div>
      </div>
    </section>
  );
}
