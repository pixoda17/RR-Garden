"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";
import { SitePlan, run, plots } from "@/components/ui/SitePlan";

const title = ["Not Just a Plot.", "A Place to Build", "Your Dream."];

/** Floating fact cards — each with its own view of the site plan. */
const facts = [
  { k: "10", v: "Exclusive plots", note: "The entire layout", plan: plots.map((p) => p.id), left: "40%", top: "0%", rotate: 6, speed: 0.6, z: 1 },
  { k: "1", v: "Internal road", note: "Simple, organised, private", plan: [], road: true, left: "4%", top: "17%", rotate: -5, speed: 1.1, z: 4 },
  { k: "6.5 – 8.3", v: "Cents per plot", note: "Individual plot sizes", plan: [1], left: "68%", top: "22%", rotate: 8, speed: 0.4, z: 2 },
  { k: "15 – 30", v: "Cents combined", note: "Subject to adjoining availability", plan: run(6, 3), left: "32%", top: "46%", rotate: -7, speed: 1.35, z: 5 },
  { k: "Mangalam Rd", v: "Tiruppur", note: "Towards Tiruppur & Coimbatore", plan: [], location: true, left: "68%", top: "62%", rotate: -4, speed: 0.8, z: 3 },
];

function FactCard({ f }: { f: (typeof facts)[number] }) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="bg-paper rounded-[18px] p-2.5 shadow-[0_30px_60px_-25px_rgba(17,17,16,0.35),0_2px_6px_rgba(17,17,16,0.05)]"
    >
      <div className="relative overflow-hidden rounded-[12px]">
        {f.location ? (
          <div className="bg-forest relative grid aspect-[4/3] place-items-center">
            <svg viewBox="0 0 160 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M-10 84 C40 70 70 96 170 66" stroke="#c69a37" strokeWidth="3" fill="none" />
              <path d="M-10 40 C50 52 90 30 170 44" stroke="rgba(244,241,234,0.25)" strokeWidth="2" fill="none" />
              <path d="M60 -10 C66 40 52 80 70 130" stroke="rgba(244,241,234,0.25)" strokeWidth="2" fill="none" />
            </svg>
            <svg width="34" height="34" viewBox="0 0 24 24" className="relative text-ivory" aria-hidden="true">
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" fill="currentColor" />
              <circle cx="12" cy="10" r="2.6" fill="#c69a37" />
            </svg>
          </div>
        ) : (
          <div className="grid aspect-[4/3] place-items-center bg-[#e9e3d5]">
            <SitePlan
              highlight={f.plan}
              highlightRoad={"road" in f && f.road}
              showLabels={false}
              className="block h-auto w-full"
              title={`Site plan: ${f.v}`}
            />
          </div>
        )}
      </div>
      <div className="px-1.5 pt-3 pb-1.5">
        <p className="font-display text-forest text-[28px] leading-none font-medium tracking-[-0.03em]">{f.k}</p>
        <p className="text-ink mt-1.5 text-[14px] font-medium">{f.v}</p>
        <p className="text-stone mt-1 text-[11.5px]">{f.note}</p>
      </div>
    </motion.article>
  );
}

/**
 * SECTION — About RR Garden. Editorial copy on the left, a floating fan of
 * fact cards on the right (desktop) or a swipe row (mobile).
 */
export function Intro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.from(q("[data-word]"), {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.09,
        scrollTrigger: { trigger: q("[data-words]")[0], start: "top 80%" },
      });
      gsap.from(q("[data-copy]"), {
        y: 30,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.08,
        scrollTrigger: { trigger: q("[data-words]")[0], start: "top 65%" },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = q("[data-fan]");
        gsap.from(cards, {
          xPercent: 40,
          yPercent: 70,
          rotate: 14,
          autoAlpha: 0,
          duration: 1.6,
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        cards.forEach((el, i) => {
          gsap.to(el.querySelector("[data-drift]"), {
            y: -140 * facts[i].speed,
            x: -30 * facts[i].speed,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.from(q("[data-swipe] > *"), {
          x: 80,
          autoAlpha: 0,
          duration: 1.2,
          stagger: 0.08,
          scrollTrigger: { trigger: q("[data-swipe]")[0], start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="about"
      aria-labelledby="about-title"
      className="bg-ivory relative overflow-hidden pt-24 pb-20 md:pt-32 lg:min-h-[118vh] lg:pb-32"
    >
      <div className="px-gutter grid gap-12 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-6 lg:pt-6">
          <p data-copy className="eyebrow text-forest mb-6">
            About {site.name}
          </p>

          <h2 id="about-title" data-words className="display text-ink text-[clamp(40px,4.9vw,84px)] lg:whitespace-nowrap">
            {/* each line is sized to fit the column on one line */}
            {title.map((w) => (
              <span key={w} className="line-mask">
                <span data-word>{w}</span>
              </span>
            ))}
          </h2>

          <div className="text-ink/75 mt-10 max-w-[460px] space-y-4 text-[15px] leading-relaxed">
            <p data-copy className="text-ink text-[17px]">
              Your dream home deserves more than just four walls. It deserves space, privacy and the
              freedom to build the way you always wanted.
            </p>
            <p data-copy>
              Introducing {site.name} by {site.developer}, an exclusive residential plot development on
              Mangalam Road, Tiruppur.
            </p>
            <p data-copy>
              With just {site.project.plots} plots and a single internal road, {site.name} offers a
              more intimate residential setting without the crowded feel of large-scale layouts.
            </p>
            <p data-copy>
              Whether you dream of a beautiful independent bungalow, a spacious garden or a home
              designed around your lifestyle, {site.name} gives you the opportunity to start building
              that dream.
            </p>
          </div>

          <Link
            data-copy
            href="/#highlights"
            className="bg-forest text-ivory mt-9 inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[14px] font-medium"
          >
            Explore {site.name}
            <span className="bg-ivory text-forest grid h-8 w-8 place-items-center rounded-full">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Desktop: floating fan */}
        <div className="relative hidden lg:col-span-6 lg:block" aria-label="RR Garden at a glance">
          <div className="absolute top-0 -right-[12vw] left-0 h-[min(92vh,860px)]">
            {facts.map((f) => (
              <div
                key={f.v}
                data-fan
                className="absolute w-[clamp(220px,18vw,280px)]"
                style={{ left: f.left, top: f.top, zIndex: f.z, rotate: `${f.rotate}deg` }}
              >
                <div data-drift>
                  <FactCard f={f} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-stone absolute right-0 bottom-[-4vh] text-[11px]">
            Plan views are indicative illustrations, not to scale.
          </p>
        </div>

        {/* Mobile / tablet: swipe row */}
        <div className="lg:hidden">
          <div
            data-swipe
            className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="RR Garden at a glance"
          >
            {facts.map((f) => (
              <div key={f.v} className="w-[66vw] max-w-[260px] shrink-0 snap-start">
                <FactCard f={f} />
              </div>
            ))}
          </div>
          <p className="text-stone mt-2 text-[11px]">Plan views are indicative illustrations, not to scale.</p>
        </div>
      </div>
    </section>
  );
}
