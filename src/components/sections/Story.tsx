"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Chapter = {
  /** Framing of the site photograph for this chapter. */
  pos: string;
  zoom: number;
  origin: string;
  alt: string;
  title: string[];
  body: string;
};

// All three chapters frame the same aerial photograph of the site — wide
// view first, then closer in, like a drone coming down.
const photo = "/images/rr-aerial.webp";

const chapters: Chapter[] = [
  {
    pos: "50% 8%",
    zoom: 1,
    origin: "50% 0%",
    alt: "Aerial view of RR Garden: the plots, the road and the trees around the site",
    title: ["Room for a spacious", "independent home."],
    body: "At RR Garden, you have the opportunity to choose a plot that gives your imagination more room.",
  },
  {
    pos: "50% 52%",
    zoom: 1.12,
    origin: "40% 50%",
    alt: "Closer aerial view of the marked plots at RR Garden",
    title: ["Space for a beautiful", "family garden."],
    body: "Whether you prefer a modern bungalow, a traditional family home or a home with an expansive outdoor garden…",
  },
  {
    pos: "50% 82%",
    zoom: 1.2,
    origin: "35% 60%",
    alt: "Aerial close-up of RR Garden plots beside the paved road with street lights",
    title: ["A home designed", "around your life."],
    body: "…start with the right space — a home designed around your lifestyle and personal preferences.",
  },
];

function Photo({ c, sizes, eager }: { c: Chapter; sizes: string; eager?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ transform: `scale(${c.zoom})`, transformOrigin: c.origin }}>
      <Image
        src={photo}
        alt={c.alt}
        fill
        sizes={sizes}
        quality={85}
        loading={eager ? "eager" : undefined}
        style={{ objectPosition: c.pos }}
        className="object-cover"
      />
    </div>
  );
}

/** Glass callouts that float over chapter 1. */
const callouts = [
  { label: "Room to build", sub: "6.5 – 8.3 cents per plot", pos: "left-[12%] top-[34%]", icon: "sun" },
  { label: "Your design", sub: "Built to your preferences", pos: "right-[12%] top-[26%]", icon: "wall" },
  { label: "Space outside", sub: "For a garden of your own", pos: "right-[18%] bottom-[18%]", icon: "lamp" },
] as const;

function CalloutIcon({ name }: { name: (typeof callouts)[number]["icon"] }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5 };
  if (name === "sun")
    return (
      <svg {...common} aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </svg>
    );
  if (name === "wall")
    return (
      <svg {...common} aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M3 10h18M3 14.5h18M9 5v5M15 10v4.5M9 14.5V19" />
      </svg>
    );
  return (
    <svg {...common} aria-hidden="true">
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
    </svg>
  );
}

/**
 * SECTION 04 — Immersive story.
 * Desktop: pinned for three chapters. The first photo grows from an inset
 * frame to full-bleed, glass callouts pop in, then each following photo
 * wipes up over the last while the headline swaps.
 * Mobile / reduced motion: the same chapters as stacked full-height panels.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(1);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setStacked(mq.matches || prefersReducedMotion());
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      if (stacked) {
        if (prefersReducedMotion()) return;
        // Light parallax per panel on mobile — no pinning.
        q("[data-panel]").forEach((panel) => {
          gsap.fromTo(
            panel.querySelector("[data-panel-img]"),
            { scale: 1.18, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
          gsap.from(panel.querySelectorAll("[data-panel-line]"), {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.08,
            scrollTrigger: { trigger: panel, start: "top 60%" },
          });
        });
        return;
      }

      const layers = q("[data-layer]");
      const texts = q("[data-text]");
      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=320%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 3.2) + 1)),
        },
      });

      gsap.set(layers.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(texts.slice(1), { autoAlpha: 0 });

      // Chapter 1 — frame opens to full-bleed
      tl.fromTo(
        q("[data-frame]"),
        { clipPath: "inset(12% 18% 12% 18% round 32px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.2 },
      )
        .fromTo(layers[0].querySelector("[data-img]"), { scale: 1.35 }, { scale: 1, duration: 1.2 }, 0)
        .from(texts[0].querySelectorAll("[data-line]"), { yPercent: 110, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 0.55)
        .from(texts[0].querySelector("[data-body]"), { autoAlpha: 0, y: 20, duration: 0.5 }, 0.8)
        .from(q("[data-callout]"), { autoAlpha: 0, scale: 0.85, y: 30, duration: 0.5, stagger: 0.15, ease: "back.out(1.6)" }, 0.9)
        .to({}, { duration: 0.6 });

      // Chapters 2 & 3 — wipe up, swap headline
      [1, 2].forEach((i) => {
        const at = `chapter${i}`;
        tl.addLabel(at).to(texts[i - 1], { autoAlpha: 0, y: -50, duration: 0.5 }, at);
        if (i === 1) tl.to(q("[data-callout]"), { autoAlpha: 0, y: -30, duration: 0.4, stagger: 0.05 }, at);
        tl.to(layers[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, at)
          .fromTo(layers[i].querySelector("[data-img]"), { scale: 1.3, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1.2 }, at)
          .to(layers[i - 1].querySelector("[data-img]"), { yPercent: -10, scale: 1.05, duration: 1 }, at)
          .set(texts[i], { autoAlpha: 1 }, `${at}+=0.55`)
          .from(texts[i].querySelectorAll("[data-line]"), { yPercent: 110, duration: 0.6, stagger: 0.08, ease: "power3.out" }, `${at}+=0.55`)
          .from(texts[i].querySelector("[data-body]"), { autoAlpha: 0, y: 20, duration: 0.5 }, `${at}+=0.75`)
          .to({}, { duration: 0.7 });
      });

      // Pin spacing changes page height — re-measure triggers further down.
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [stacked], revertOnUpdate: true },
  );

  if (stacked) {
    return (
      <section ref={root} id="story" aria-label="Imagine the home, then find the land" className="bg-night text-paper">
        {chapters.map((c, i) => (
          <article key={c.pos} data-panel className="relative h-[92svh] min-h-[560px] overflow-hidden">
            <div data-panel-img className="absolute inset-0">
              <Photo c={c} sizes="100vw" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
            <div className="px-gutter absolute inset-x-0 bottom-0 pb-12">
              <p className="eyebrow mb-4 text-paper/70">{`0${i + 1} / 0${chapters.length}`} · RR Garden site</p>
              <h3 className="display text-[clamp(40px,11vw,80px)]">
                {c.title.map((l) => (
                  <span key={l} className="line-mask">
                    <span data-panel-line>{l}</span>
                  </span>
                ))}
              </h3>
              <p className="mt-5 max-w-[420px] text-[15px] leading-relaxed text-paper/85">{c.body}</p>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={root}
      id="story"
      aria-label="Imagine the home, then find the land"
      className="bg-night text-paper relative h-[100svh] overflow-hidden"
    >
      <div data-frame className="absolute inset-0" style={{ clipPath: "inset(12% 18% 12% 18% round 32px)" }}>
        {chapters.map((c, i) => (
          <div key={c.pos} data-layer className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
            <div data-img className="absolute inset-0 will-change-transform">
              <Photo c={c} sizes="100vw" eager />
            </div>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/5 to-black/35" />

        {callouts.map((c) => (
          <div
            key={c.label}
            data-callout
            className={`absolute z-20 ${c.pos} flex items-center gap-3 rounded-2xl border border-white/25 bg-white/12 py-3 pr-5 pl-3 text-paper shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/20">
              <CalloutIcon name={c.icon} />
            </span>
            <span className="leading-tight">
              <span className="block text-[14px] font-medium">{c.label}</span>
              <span className="block text-[11.5px] text-paper/70">{c.sub}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Overlay UI */}
      <div className="px-gutter pointer-events-none absolute inset-x-0 top-[calc(var(--nav-h)+16px)] z-30 grid grid-cols-3 text-[12px] text-paper/85">
        <span>/Lifestyle</span>
        <span className="text-center">Imagine the Home. Then Find the Land.</span>
        <span className="text-right tabular-nums">
          0{step} / 0{chapters.length}
          <span className="block text-[10.5px] text-paper/55">RR Garden site</span>
        </span>
      </div>

      <div className="px-gutter pointer-events-none absolute inset-x-0 bottom-0 z-30 pb-[calc(var(--gutter)+8px)]">
        {chapters.map((c, i) => (
          <div
            key={c.pos}
            data-text
            className={`${i === 0 ? "relative" : "absolute inset-x-[var(--gutter)] bottom-[calc(var(--gutter)+8px)]"} flex items-end justify-between gap-10`}
          >
            <h3 className="display text-[clamp(52px,6.8vw,116px)]">
              {c.title.map((l) => (
                <span key={l} className="line-mask">
                  <span data-line>{l}</span>
                </span>
              ))}
            </h3>
            <p data-body className="mb-3 max-w-[340px] text-[15px] leading-relaxed text-paper/85">
              {c.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
