"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

/** Final call to action — full-bleed image that opens from an inset frame. */
export function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(
        q("[data-cta-frame]"),
        { clipPath: "inset(8% 6% 8% 6% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: true },
        },
      );
      gsap.fromTo(
        q("[data-cta-img]"),
        { scale: 1.25 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.from(q("[data-cta-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });
      gsap.from(q("[data-cta-copy]"), {
        y: 24,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 45%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="final-title" className="bg-night relative">
      <div data-cta-frame className="relative min-h-[100svh] overflow-hidden">
        <div data-cta-img className="absolute inset-0">
          <Image
            src="/images/rr-aerial.webp"
            alt="RR Garden plots and road in the evening light"
            fill
            sizes="100vw"
            className="object-cover object-[50%_62%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />

        <div className="px-gutter text-paper relative flex min-h-[100svh] flex-col justify-end pt-32 pb-[calc(var(--gutter)+12px)]">
          <h2 id="final-title" className="display max-w-[1100px] text-[clamp(44px,6.4vw,112px)]">
            {["Don't Just Dream", "About Your Home.", "Find the Space to Build It."].map((l, i) => (
              <span key={l} className="line-mask">
                <span data-cta-line className={i === 2 ? "text-gold" : ""}>
                  {l}
                </span>
              </span>
            ))}
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p data-cta-copy className="text-paper/85 max-w-[520px] text-[15px] leading-relaxed md:text-[17px]">
                Only {site.project.plots} exclusive plots at {site.name}, Mangalam Road, Tiruppur. Take the
                first step towards creating a home that reflects your dreams.
              </p>
              <div data-cta-copy className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  className="bg-paper text-forest inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[14px] font-medium"
                >
                  Book Your Site Visit
                  <span className="bg-forest text-paper grid h-8 w-8 place-items-center rounded-full">
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                </Link>
                <a
                  href={site.phoneHref}
                  className="border-paper/45 bg-paper/10 hover:bg-paper hover:text-forest rounded-full border px-5 py-3 text-[14px] font-medium backdrop-blur-md transition-colors"
                >
                  Call {site.phone}
                </a>
              </div>
            </div>
            <div data-cta-copy className="border-paper/25 border-t pt-5 lg:col-span-5 lg:text-right">
              <p className="font-display text-[clamp(20px,1.8vw,26px)] font-semibold tracking-[0.04em] uppercase">
                {site.name} <span className="text-gold font-normal">by</span> {site.developer}
              </p>
              <p className="text-paper/75 mt-1 text-[15px]">A Limited Collection. A Bigger Vision.</p>
              <p className="text-paper/45 mt-3 text-[11px]">Illustrative image</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
