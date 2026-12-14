"use client";

import Link from "next/link";
import { useRef } from "react";
import type Lenis from "lenis";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { openEnquiryModal } from "@/components/ui/EnquiryModal";

/**
 * Footer (site-wide). Content drifts up into place as the footer enters and
 * the oversized wordmark rises letter by letter, scrubbed to scroll.
 */
export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true };
      gsap.fromTo(q("[data-f-inner]"), { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(
        q("[data-f-letter]"),
        { yPercent: 105 },
        { yPercent: 0, ease: "power2.out", stagger: 0.04, scrollTrigger: { ...st, start: "top 70%" } },
      );
      gsap.from(q("[data-f-col]"), {
        y: 30,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root },
  );

  const toTop = () => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const letters = site.name.toUpperCase().split("");

  return (
    <footer ref={root} className="bg-night text-ivory relative overflow-hidden" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        {site.developer} | {site.name} — site footer
      </h2>
      <div data-f-inner>
        <div className="px-gutter grid grid-cols-2 gap-x-6 gap-y-12 pt-20 pb-16 md:grid-cols-12 md:pt-24">
          <div data-f-col className="col-span-2 md:col-span-5">
            <Logo tone="light" />
            <p className="font-display mt-8 max-w-[420px] text-[clamp(26px,2.4vw,36px)] leading-[1.08] font-medium tracking-[-0.03em]">
              Your dream home deserves better land.
            </p>
            <p className="text-ivory/55 mt-4 max-w-[380px] text-[14px] leading-relaxed">
              An exclusive residential plot development featuring just {site.project.plots} plots on
              Mangalam Road, Tiruppur.
            </p>
          </div>

          <nav data-f-col aria-label="Quick links" className="md:col-span-2 md:col-start-7">
            <p className="eyebrow text-ivory/40 mb-5">Quick Links</p>
            <ul className="space-y-2.5 text-[14.5px]">
              {site.footerLinks.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-gold transition-colors">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-f-col className="md:col-span-2">
            <p className="eyebrow text-ivory/40 mb-5">Contact</p>
            <ul className="space-y-2.5 text-[14.5px]">
              <li>
                <span className="text-ivory/45 block text-[12px]">Phone</span>
                <a href={site.phoneHref} className="hover:text-gold transition-colors">
                  {site.phone}
                </a>
              </li>
              <li>
                <span className="text-ivory/45 block text-[12px]">Location</span>
                {site.address}
              </li>
            </ul>
          </div>

          <div data-f-col className="col-span-2 md:col-span-2">
            <p className="eyebrow text-ivory/40 mb-5">Developer</p>
            <p className="font-display text-[20px] font-semibold tracking-[0.04em] uppercase">{site.developer}</p>
            <p className="text-ivory/55 mt-1 text-[14px]">Building Trust Since 1992.</p>
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="bg-gold text-ink mt-6 inline-flex cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-medium"
            >
              Book a Site Visit
            </button>
          </div>
        </div>

        {/* Wordmark */}
        <div aria-hidden="true" className="px-gutter overflow-hidden select-none">
          <p className="font-display flex justify-between text-[17.2vw] leading-[0.78] font-semibold tracking-[-0.04em]">
            {letters.map((l, i) =>
              l === " " ? (
                <span key={i} className="w-[0.12em]" />
              ) : (
                <span key={i} data-f-letter className="inline-block">
                  {l}
                </span>
              ),
            )}
          </p>
        </div>

        <div className="px-gutter text-ivory/45 flex flex-col gap-3 py-6 text-[12px] md:flex-row md:items-center md:justify-between">
          <p>© {site.year} {site.developer}. All Rights Reserved.</p>
          <p className="flex gap-3">
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms &amp; Conditions
            </Link>
          </p>
          <button
            type="button"
            onClick={toTop}
            className="hover:text-ivory inline-flex items-center gap-2 self-start transition-colors md:self-auto"
          >
            Back to top
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 13V1M2 6l5-5 5 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
