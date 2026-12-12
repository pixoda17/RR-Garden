"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

const statement =
  "Choosing land is one of the biggest decisions in building your future. That's why the people behind your project matter.";

/**
 * About JS Groups — trust section. A statement that "reads itself" word by
 * word, the developer's story, counters for the figures supplied by JS
 * Groups, and the closing brand line. A large "1992" drifts behind.
 */
export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.from(q("[data-j-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });

      gsap.fromTo(
        q("[data-w]"),
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );

      gsap.from(q("[data-j-copy]"), {
        y: 30,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: q("[data-j-copy]")[0], start: "top 85%" },
      });

      gsap.fromTo(
        q("[data-year-bg]"),
        { xPercent: 8 },
        {
          xPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.from(q("[data-stat-rule]"), {
        scaleX: 0,
        transformOrigin: "0% 50%",
        duration: 1.4,
        ease: "expo.inOut",
        stagger: 0.1,
        scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 85%" },
      });
      gsap.from(q("[data-stat-plain]"), {
        yPercent: 100,
        duration: 1.4,
        scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 85%" },
      });
      q("[data-count]").forEach((el, i) => {
        const end = Number(el.dataset.count);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: end,
          duration: 2.2,
          delay: 0.15 + i * 0.12,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = Math.round(counter.v).toLocaleString("en-IN");
          },
          scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 85%" },
        });
      });

      gsap.from(q("[data-sign]"), {
        y: 40,
        autoAlpha: 0,
        duration: 1.3,
        scrollTrigger: { trigger: q("[data-sign]")[0], start: "top 88%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="js-groups" aria-labelledby="jsg-title" className="bg-sand relative overflow-hidden py-24 md:py-36">
      <p
        data-year-bg
        aria-hidden="true"
        className="font-display text-forest/[0.05] pointer-events-none absolute top-10 right-[-4vw] text-[34vw] leading-none font-semibold tracking-[-0.06em] select-none"
      >
        1992
      </p>

      <div className="px-gutter relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-forest mb-6">Why {site.developer}</p>
          </div>
          <h2 id="jsg-title" className="display text-[clamp(48px,6.4vw,104px)] lg:col-span-8">
            {["Built on Trust.", "Growing Since 1992."].map((l) => (
              <span key={l} className="line-mask">
                <span data-j-line>{l}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12">
          <p
            data-statement
            className="font-display text-[clamp(26px,3vw,48px)] leading-[1.12] font-medium tracking-[-0.03em] lg:col-span-7"
          >
            {statement.split(" ").map((w, i) => (
              <span key={i} data-w className="inline-block pr-[0.24em]">
                {w}
              </span>
            ))}
          </p>
          <div className="text-ink/70 space-y-4 text-[15px] leading-relaxed lg:col-span-4 lg:col-start-9 lg:pt-3">
            <p data-j-copy>
              {site.developer} brings its experience in the real estate sector to {site.name}.
            </p>
            <p data-j-copy>
              With a journey that began in 1992, {site.developer} has built a track record across the
              Tiruppur and Coimbatore regions.
            </p>
          </div>
        </div>

        <p className="eyebrow text-ink/50 mt-20 md:mt-28">Our Journey in Numbers</p>
        <dl data-stats className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-3">
          {site.stats.map((s) => (
            <div key={s.label} className="relative flex flex-col pt-6">
              <span data-stat-rule className="bg-ink/15 absolute inset-x-0 top-0 block h-px" />
              <dt className="order-2 mt-3 text-[14px] text-ink/65">{s.label}</dt>
              <dd className="font-display text-forest order-first overflow-hidden text-[clamp(64px,8vw,128px)] leading-none font-medium tracking-[-0.05em]">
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

        <div data-sign className="border-ink/10 mt-20 grid gap-8 border-t pt-12 md:mt-28 lg:grid-cols-12 lg:items-end">
          <p className="text-ink/70 max-w-[460px] text-[15px] leading-relaxed lg:col-span-5">
            {site.name} continues this commitment to creating opportunities for families to find the
            right place for their future.
          </p>
          <p className="font-display text-[clamp(30px,3.6vw,58px)] leading-[1.02] font-medium tracking-[-0.035em] lg:col-span-7 lg:text-right">
            <span className="text-forest">JS GROUPS</span>
            <span className="text-gold"> — </span>A Name Built on Trust.
          </p>
        </div>
      </div>
    </section>
  );
}
