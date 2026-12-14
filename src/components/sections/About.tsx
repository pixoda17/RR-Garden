"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

const statement =
  "Choosing land is one of the biggest decisions in building your future. That's why the people behind your project matter.";

/**
 * About JS Groups — trust section. Clean left-aligned header, readable
 * editorial statement + developer story, animated counters, and closing line.
 */
export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.from(q("[data-j-line]"), {
        yPercent: 105,
        duration: 1.0,
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });

      gsap.from(q("[data-j-copy]"), {
        y: 22,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        scrollTrigger: { trigger: q("[data-j-copy]")[0], start: "top 88%" },
      });

      gsap.fromTo(
        q("[data-year-bg]"),
        { xPercent: 6 },
        {
          xPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.from(q("[data-stat-rule]"), {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 1.1,
        ease: "expo.inOut",
        stagger: 0.08,
        scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 88%" },
      });
      gsap.from(q("[data-stat-plain]"), {
        yPercent: 100,
        duration: 1.1,
        scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 88%" },
      });
      q("[data-count]").forEach((el, i) => {
        const end = Number(el.dataset.count);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: end,
          duration: 1.8,
          delay: 0.1 + i * 0.1,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = Math.round(counter.v).toLocaleString("en-IN");
          },
          scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 88%" },
        });
      });

      gsap.from(q("[data-sign]"), {
        y: 24,
        autoAlpha: 0,
        duration: 1.0,
        scrollTrigger: { trigger: q("[data-sign]")[0], start: "top 90%" },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="js-groups"
      aria-labelledby="jsg-title"
      className="bg-sand relative overflow-hidden py-16 md:py-24"
    >
      <p
        data-year-bg
        aria-hidden="true"
        className="font-display text-forest/[0.05] pointer-events-none absolute top-6 right-[-4vw] text-[36vw] leading-none font-semibold tracking-[-0.06em] select-none sm:text-[26vw]"
      >
        1992
      </p>

      <div className="px-gutter relative">
        {/* Clean stacked header */}
        <div>
          <p className="eyebrow text-forest mb-3">Why {site.developer}</p>
          <h2 id="jsg-title" className="display text-[clamp(34px,5vw,76px)] leading-[0.95]">
            {["Built on Trust.", "Growing Since 1992."].map((l) => (
              <span key={l} className="line-mask">
                <span data-j-line>{l}</span>
              </span>
            ))}
          </h2>
        </div>

        {/* Statement + Developer copy */}
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          <p
            data-j-copy
            className="font-display text-ink text-[clamp(22px,2.5vw,38px)] leading-[1.18] font-medium tracking-[-0.025em] lg:col-span-7"
          >
            {statement}
          </p>
          <div className="text-ink/75 space-y-3 text-[15px] leading-relaxed lg:col-span-5">
            <p data-j-copy>
              {site.developer} brings its experience in the real estate sector to {site.name}.
            </p>
            <p data-j-copy>
              With a journey that began in 1992, {site.developer} has built a track record across the
              Tiruppur and Coimbatore regions.
            </p>
          </div>
        </div>

        {/* Stats */}
        <p className="eyebrow text-ink/55 mt-14 md:mt-20">Our Journey in Numbers</p>
        <dl data-stats className="mt-5 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-3">
          {site.stats.map((s) => (
            <div key={s.label} className="relative flex flex-col pt-5">
              <span data-stat-rule className="bg-ink/15 absolute inset-x-0 top-0 block h-px" />
              <dt className="text-ink/70 order-2 mt-2 text-[14px]">{s.label}</dt>
              <dd className="font-display text-forest order-first overflow-hidden text-[clamp(44px,6vw,92px)] leading-none font-medium tracking-[-0.045em]">
                {"plain" in s && s.plain ? (
                  <span data-stat-plain className="inline-block">
                    {s.value}
                  </span>
                ) : (
                  <>
                    <span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span>
                    {s.suffix && <span className="text-gold">{s.suffix}</span>}
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>

        {/* Closing signature */}
        <div
          data-sign
          className="border-ink/12 mt-14 grid gap-5 border-t pt-8 md:mt-20 md:pt-10 lg:grid-cols-12 lg:items-end"
        >
          <p className="text-ink/75 max-w-[460px] text-[14.5px] leading-relaxed lg:col-span-5">
            {site.name} continues this commitment to creating opportunities for families to find the
            right place for their future.
          </p>
          <p className="font-display text-[clamp(24px,3vw,46px)] leading-[1.05] font-medium tracking-[-0.03em] lg:col-span-7 lg:text-right">
            <span className="text-forest">JS GROUPS</span>
            <span className="text-gold"> — </span>A Name Built on Trust.
          </p>
        </div>
      </div>
    </section>
  );
}
