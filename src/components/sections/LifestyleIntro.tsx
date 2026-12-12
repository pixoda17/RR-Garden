"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Opening band for the lifestyle story — sets up the pinned imagery below. */
export function LifestyleIntro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-l-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(q("[data-l-copy]"), {
        y: 24,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="lifestyle"
      aria-labelledby="lifestyle-title"
      className="bg-night text-ivory relative z-10 -mt-8 rounded-t-[28px] pt-24 pb-16 md:-mt-12 md:rounded-t-[40px] md:pt-32 md:pb-20"
    >
      <div className="px-gutter grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p data-l-copy className="eyebrow text-gold mb-6">
            Lifestyle
          </p>
          <h2 id="lifestyle-title" className="display text-[clamp(48px,6.6vw,108px)]">
            {["Imagine the Home.", "Then Find the Land."].map((l) => (
              <span key={l} className="line-mask">
                <span data-l-line>{l}</span>
              </span>
            ))}
          </h2>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <p data-l-copy className="text-ivory/70 max-w-[360px] text-[15px] leading-relaxed">
            A spacious independent bungalow. A beautiful garden where your family can spend time
            together. A home designed around your lifestyle and personal preferences.
          </p>
          <Link
            data-l-copy
            href="/#contact"
            className="bg-gold text-ink mt-7 inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[14px] font-medium transition-transform duration-300 hover:scale-[1.03]"
          >
            Start Planning Your Dream Home
            <span className="bg-ink text-gold grid h-8 w-8 place-items-center rounded-full">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
