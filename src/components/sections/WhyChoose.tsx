"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/lib/site";

type Reason = { title: string; body: string; icon: "limited" | "flex" | "space" | "calm" | "trust" };

const reasons: Reason[] = [
  { title: "Limited Development", body: "Just 10 residential plots in the entire layout.", icon: "limited" },
  { title: "Flexible Plot Selection", body: "Choose individual plots or enquire about combining adjoining plots.", icon: "flex" },
  { title: "Space for Your Vision", body: "Plot sizes that give you more possibilities for your dream home.", icon: "space" },
  { title: "Peaceful Residential Setting", body: "A smaller layout with a single internal road.", icon: "calm" },
  { title: "Experienced Developer", body: "A project by JS Groups, with experience dating back to 1992.", icon: "trust" },
];

function ReasonIcon({ name }: { name: Reason["icon"] }) {
  const p = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;
  switch (name) {
    case "limited":
      return (
        <svg {...p}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" />
        </svg>
      );
    case "flex":
      return (
        <svg {...p}>
          <rect x="3" y="6" width="8" height="12" rx="1" />
          <rect x="13" y="6" width="8" height="12" rx="1" />
          <path d="M9 12h6M13 10l2 2-2 2" />
        </svg>
      );
    case "space":
      return (
        <svg {...p}>
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
      );
    case "calm":
      return (
        <svg {...p}>
          <path d="M12 3v18M7 21l1-6M17 21l-1-6" />
          <path d="M5 8c3 0 4-3 7-3s4 3 7 3" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
          <path d="m8.5 12 2.5 2.5 4.5-5" />
        </svg>
      );
  }
}

/** Why Choose RR Garden — a five-card bento with the key reasons. */
export function WhyChoose() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-w-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
      gsap.from(q("[data-reason]"), {
        y: 60,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.09,
        scrollTrigger: { trigger: q("[data-reasons]")[0], start: "top 82%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why" aria-labelledby="why-title" className="bg-ivory py-24 md:py-32">
      <div className="px-gutter">
        <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-forest mb-6">Why Choose {site.name}?</p>
            <h2 id="why-title" className="display text-[clamp(46px,6vw,98px)]">
              {["Your Dream Deserves", "an Exclusive Address."].map((l) => (
                <span key={l} className="line-mask">
                  <span data-w-line>{l}</span>
                </span>
              ))}
            </h2>
          </div>
        </div>

        <ul data-reasons className="grid gap-3 md:grid-cols-6">
          {reasons.map((r, i) => {
            const feature = i === 0;
            return (
              <li
                key={r.title}
                data-reason
                className={`group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[24px] p-6 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 md:p-8 ${
                  i < 2 ? "md:col-span-3" : "md:col-span-2"
                } ${feature ? "bg-forest text-ivory md:min-h-[320px]" : "bg-paper text-ink border-ink/[0.06] border"}`}
              >
                {feature && (
                  <span
                    aria-hidden="true"
                    className="font-display text-ivory/[0.08] pointer-events-none absolute -right-4 -bottom-10 text-[220px] leading-none font-semibold tracking-[-0.06em]"
                  >
                    10
                  </span>
                )}
                <div className="flex items-start justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[-8deg] ${
                      feature ? "bg-gold text-ink" : "bg-forest/8 text-forest"
                    }`}
                  >
                    <ReasonIcon name={r.icon} />
                  </span>
                  <span className={`text-[12px] tabular-nums ${feature ? "text-ivory/50" : "text-stone"}`}>
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative mt-10">
                  <h3 className="font-display text-[clamp(24px,2.2vw,32px)] leading-[1.05] font-medium tracking-[-0.03em]">
                    {r.title}
                  </h3>
                  <p className={`mt-3 max-w-[360px] text-[14.5px] leading-relaxed ${feature ? "text-ivory/75" : "text-ink/65"}`}>
                    {r.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
