"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site, whatsappLink } from "@/lib/site";
import { SiteMap } from "@/components/ui/SiteMap";

const points = [
  { title: "Mangalam Road, Tiruppur", body: "A residential plot opportunity in the Tiruppur region.", icon: "pin" },
  { title: "Connectivity towards Tiruppur", body: "Located on Mangalam Road in the Tiruppur region.", icon: "route" },
  { title: "Connectivity towards Coimbatore", body: "A location that fits plans across the region.", icon: "route" },
] as const;

function Icon({ name }: { name: "pin" | "route" }) {
  return name === "pin" ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 21s7-6 7-11.5a7 7 0 1 0-14 0C5 15 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6" />
    </svg>
  );
}

/** Location — copy and highlights on the left, a live map on the right. */
export function Location() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-loc-line]"), {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
      gsap.from(q("[data-loc-item]"), {
        y: 26,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 62%" },
      });
      gsap.fromTo(
        q("[data-loc-map]"),
        { clipPath: "inset(100% 0% 0% 0% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: q("[data-loc-map]")[0], start: "top 85%" },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="location" aria-labelledby="location-title" className="bg-ivory py-24 md:py-32">
      <div className="px-gutter grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p data-loc-item className="eyebrow text-forest mb-6">
            Location
          </p>
          <h2 id="location-title" className="display text-[clamp(46px,5.6vw,92px)]">
            {["A Location to", "Make Your", "Next Move."].map((l) => (
              <span key={l} className="line-mask">
                <span data-loc-line>{l}</span>
              </span>
            ))}
          </h2>

          <p data-loc-item className="font-display text-forest mt-10 text-[clamp(22px,2vw,30px)] font-medium tracking-[-0.02em]">
            {site.address}
          </p>
          <div className="text-ink/70 mt-4 max-w-[440px] space-y-3 text-[15px] leading-relaxed">
            <p data-loc-item>
              {site.name} is located on Mangalam Road, Tiruppur, offering a residential plot
              opportunity in the Tiruppur region. Its location also provides connectivity towards
              Tiruppur and Coimbatore.
            </p>
            <p data-loc-item>Choose a location that fits your plans for the future.</p>
          </div>

          <ul className="border-ink/10 mt-9 divide-y divide-[rgba(17,17,16,0.1)] border-y">
            {points.map((p) => (
              <li key={p.title} data-loc-item className="flex items-start gap-4 py-4">
                <span className="bg-forest/8 text-forest grid h-10 w-10 shrink-0 place-items-center rounded-full">
                  <Icon name={p.icon} />
                </span>
                <span>
                  <span className="text-ink block text-[15px] font-medium">{p.title}</span>
                  <span className="text-stone block text-[13px]">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>

          <a
            data-loc-item
            href={whatsappLink(`Hello ${site.developer}, please share the location details for ${site.name}, Mangalam Road, Tiruppur.`)}
            target="_blank"
            rel="noreferrer"
            className="bg-forest text-ivory mt-9 inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-[14px] font-medium"
          >
            Get Location Details
            <span className="bg-ivory text-forest grid h-8 w-8 place-items-center rounded-full">
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </a>
        </div>

        <div className="lg:col-span-7 lg:pl-[3vw]">
          <div data-loc-map className="lg:sticky lg:top-[calc(var(--nav-h)+24px)]">
            <SiteMap className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[5/6]" />
          </div>
        </div>
      </div>
    </section>
  );
}
