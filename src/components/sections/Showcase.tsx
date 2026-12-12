"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SitePlan, run, plots } from "@/components/ui/SitePlan";

const ease = [0.16, 1, 0.3, 1] as const;

type Highlight = {
  a: string;
  b: string;
  body: string;
  visual: { plan: number[]; road?: boolean } | { image: string };
};

const highlights: Highlight[] = [
  {
    a: "Only 10",
    b: "Exclusive Plots",
    body: "A carefully limited development with just 10 plots, offering a more exclusive residential setting.",
    visual: { plan: plots.map((p) => p.id) },
  },
  {
    a: "Single",
    b: "Internal Road",
    body: "One internal road serving the layout, creating a simple and organised residential environment.",
    visual: { plan: [], road: true },
  },
  {
    a: "Spacious",
    b: "Plot Sizes",
    body: "Individual plots ranging from 6.5 cents to 8.3 cents, giving you room to plan your ideal home.",
    visual: { plan: [1, 7, 11] },
  },
  {
    a: "Flexible",
    b: "Land Options",
    body: "Looking for more space? Combine adjoining plots to create larger land parcels according to availability.",
    visual: { plan: run(5, 3) },
  },
  {
    a: "Build Your",
    b: "Dream Home",
    body: "Plan a spacious bungalow, create a beautiful garden and design your home according to your preferences.",
    visual: { image: "/images/rr-aerial.webp" },
  },
];

/**
 * Project Highlights — dark numbered rows with oversized names. The active
 * row opens a "pill" between the two halves of its name (a plan view or an
 * illustrative photo), reveals its description and dims the other rows.
 * Hover on pointer devices, tap on touch.
 */
export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setCanHover(mq.matches);
      if (!mq.matches) setActive((a) => a ?? 0);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-h-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-rows]")[0], start: "top 78%" } });
      tl.from(q("[data-head]"), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.08 })
        .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.4, stagger: 0.1, ease: "expo.inOut" }, 0.1)
        .from(q("[data-name]"), { yPercent: 105, duration: 1.4, stagger: 0.1 }, 0.35)
        .from(q("[data-meta]"), { autoAlpha: 0, duration: 1, stagger: 0.05 }, 0.6);

      gsap.fromTo(
        q("[data-mark]"),
        { yPercent: -10, rotate: -6 },
        {
          yPercent: 18,
          rotate: 4,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="highlights"
      aria-labelledby="highlights-title"
      className="bg-night text-ivory relative z-10 -mt-8 overflow-hidden rounded-t-[28px] py-20 md:-mt-12 md:rounded-t-[40px] md:py-28"
    >
      <svg
        data-mark
        aria-hidden="true"
        viewBox="104 104 322 261"
        className="pointer-events-none absolute top-[24%] -left-[12vw] w-[46vw] max-w-[640px] opacity-[0.06] md:-left-[6vw]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M104 104H365a42 42 0 0 1 42 42V266H328L426 365H362L276 277V365H232L146 277V365H104Z M146 146H234V224H146Z M276 146H365V224H276Z M198 266H234V303Z" />
      </svg>

      <div className="px-gutter relative">
        <div className="mb-16 grid gap-6 md:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold mb-6">Project Highlights</p>
            <h2 id="highlights-title" className="display text-[clamp(44px,6vw,96px)]">
              {["Exclusivity in", "Every Square Foot."].map((l) => (
                <span key={l} className="line-mask">
                  <span data-h-line>{l}</span>
                </span>
              ))}
            </h2>
          </div>
          <p className="text-ivory/65 max-w-[380px] text-[15px] leading-relaxed lg:col-span-4 lg:justify-self-end">
            A limited collection of residential plots designed around space, flexibility and a
            peaceful environment.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 text-[12px] md:grid-cols-3">
          <p data-head className="text-ivory/55">/Highlights</p>
          <p data-head className="text-ivory/80 hidden text-center md:block">
            What makes RR Garden different
          </p>
          <p data-head className="text-ivory/55 text-right">05 highlights</p>
        </div>

        <ul data-rows onMouseLeave={() => canHover && setActive(null)}>
          {highlights.map((h, i) => {
            const isActive = active === i;
            const dim = active !== null && !isActive;
            return (
              <li key={h.b} className="relative">
                <span data-rule className="bg-ivory/15 absolute inset-x-0 top-0 block h-px" />
                <div
                  onMouseEnter={() => canHover && setActive(i)}
                  className="relative grid grid-cols-[32px_1fr_24px] items-start py-5 md:grid-cols-[80px_1fr_80px] md:py-6"
                >
                  <span data-meta className="text-ivory/50 pt-2 text-[11px] md:text-[12px]">
                    /{String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 text-center">
                    <button
                      type="button"
                      onClick={() => setActive(isActive && !canHover ? null : i)}
                      aria-expanded={isActive}
                      aria-controls={`highlight-${i}`}
                      className="w-full cursor-pointer overflow-hidden"
                    >
                      <span
                        data-name
                        className={`font-display flex flex-wrap items-center justify-center text-[clamp(30px,6vw,100px)] leading-[1.04] font-medium tracking-[-0.045em] transition-opacity duration-500 ${
                          dim ? "opacity-30" : "opacity-100"
                        }`}
                      >
                        <span>{h.a}</span>
                        <motion.span
                          aria-hidden="true"
                          className="relative inline-block h-[0.74em] overflow-hidden rounded-full"
                          initial={false}
                          animate={{
                            width: isActive ? "2.3em" : "0em",
                            marginLeft: isActive ? "0.18em" : "0.12em",
                            marginRight: isActive ? "0.18em" : "0.12em",
                          }}
                          transition={{ duration: 0.8, ease }}
                        >
                          <motion.span
                            className="absolute inset-0 block"
                            initial={false}
                            animate={{ scale: isActive ? 1 : 1.4 }}
                            transition={{ duration: 1.1, ease }}
                          >
                            {"image" in h.visual ? (
                              <Image src={h.visual.image} alt="" fill sizes="240px" className="object-cover object-[50%_40%]" />
                            ) : (
                              <>
                                <SitePlan
                                  tone="dark"
                                  highlight={h.visual.plan}
                                  highlightRoad={h.visual.road}
                                  showLabels={false}
                                  fill
                                  className="absolute inset-0 h-full w-full"
                                  title=""
                                />
                              </>
                            )}
                          </motion.span>
                        </motion.span>
                        <span>{h.b}</span>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`highlight-${i}`}
                          key="detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.7, ease }}
                          className="overflow-hidden"
                        >
                          <p className="text-ivory/70 mx-auto mt-2 mb-2 max-w-[520px] text-[14px] leading-relaxed">
                            {h.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <span data-meta className="text-gold/80 pt-2 text-right text-[11px] md:text-[12px]" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </li>
            );
          })}
          <li aria-hidden="true">
            <span data-rule className="bg-ivory/15 block h-px" />
          </li>
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            href="/#plots"
            className="bg-gold text-ink inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[14px] font-medium transition-transform duration-300 hover:scale-[1.03]"
          >
            Find Your Ideal Plot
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
