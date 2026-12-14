"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const items = [
  {
    num: "01",
    title: "Only 11 Plots",
    text: "A low-density residential enclave.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="1" />
        <rect x="13" y="3" width="8" height="8" rx="1" />
        <rect x="3" y="13" width="8" height="8" rx="1" />
        <rect x="13" y="13" width="8" height="8" rx="1" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "6.50 – 8.30 Cents",
    text: "Generous individual parcel sizes.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M21 3H3v18h18V3Z" />
        <path d="M9 3v18M3 9h18" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Up to 30 Cents",
    text: "Combine adjoining plots freely.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Mangalam Road",
    text: "Single internal road, Tiruppur.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 21s7-6 7-11.5a7 7 0 1 0-14 0C5 15 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
] as const;

/**
 * Architectural 4-column spec band directly below the Hero — hairline-divided,
 * zero card chrome, editorial typography and refined stroke icons.
 */
export function QuickHighlights() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-qh-item]"), {
        y: 14,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 92%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label="Key Plot Highlights"
      className="bg-ivory text-ink border-ink/12 border-b"
    >
      <div className="px-gutter grid divide-y divide-[rgba(17,17,16,0.1)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map((item, idx) => (
          <div
            key={item.title}
            data-qh-item
            className={`group relative py-7 transition-colors lg:py-9 ${
              idx === 0 ? "lg:pr-8" : idx === items.length - 1 ? "lg:pl-8" : "lg:px-8"
            } ${idx % 2 === 0 ? "sm:pr-6 lg:pr-8" : "sm:pl-6 lg:pl-8"}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-forest group-hover:text-gold transition-colors duration-300">
                {item.icon}
              </span>
              <span className="text-stone/65 font-display text-[12px] tracking-[0.14em]">
                {item.num}
              </span>
            </div>

            <h2 className="font-display text-ink mt-5 text-[23px] leading-tight font-medium tracking-[-0.025em]">
              {item.title}
            </h2>
            <p className="text-ink/65 mt-1 text-[13.5px] leading-relaxed">{item.text}</p>

            <span
              aria-hidden="true"
              className="bg-gold absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
