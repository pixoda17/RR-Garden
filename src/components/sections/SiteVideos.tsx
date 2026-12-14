"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

type VideoItem = {
  id: string;
  src: string;
  title: string;
  subtitle: string;
};

/**
 * 4-video 360° orbital showcase.
 * `#t=0.5` renders each video's own first frame as its thumbnail so every card
 * displays its unique portrait footage with no static poster mismatch.
 */
const videos: VideoItem[] = [
  {
    id: "01",
    src: "/videos/rr-site-video-1.mp4",
    title: "Site Walkthrough — 01",
    subtitle: "Access road & plot frontage view",
  },
  {
    id: "02",
    src: "/videos/rr-site-video-2.mp4",
    title: "Site Walkthrough — 02",
    subtitle: "Layout surroundings & site overview",
  },
  {
    id: "03",
    src: "/videos/rr-site-video-3.mp4",
    title: "Site Walkthrough — 03",
    subtitle: "Panchayat Road approach & plots",
  },
  {
    id: "04",
    src: "/videos/rr-site-video-4.mp4",
    title: "Site Walkthrough — 04",
    subtitle: "Neighborhood & surroundings",
  },
];

const STEP = 360 / videos.length; // 90deg per card

/**
 * On-Site Walkthrough Videos — White background, frameless 9:16 portrait cards,
 * and an interactive 360° orbital carousel showing Front, Left, Right, and Back.
 */
export function SiteVideos() {
  // Start at index 1 so 01 is Left, 02 is Center, 03 is Right, and 04 is Back
  const [stepIndex, setStepIndex] = useState(1);
  const [dragDeg, setDragDeg] = useState(0);
  const [spreadX, setSpreadX] = useState(245);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const swipeMoved = useRef(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      setSpreadX(w < 640 ? 115 : w < 1024 ? 190 : 255);
    };
    updateSpread();
    window.addEventListener("resize", updateSpread);
    return () => window.removeEventListener("resize", updateSpread);
  }, []);

  const activeIndex = ((stepIndex % videos.length) + videos.length) % videos.length;

  // Pause non-active videos when the carousel rotates
  useEffect(() => {
    videoRefs.current.forEach((el, idx) => {
      if (el && idx !== activeIndex && !el.paused) {
        el.pause();
      }
    });
  }, [activeIndex]);

  const rotateBy = (delta: number) => setStepIndex((prev) => prev + delta);

  const goTo = (idx: number) => {
    const diff = (idx - activeIndex + videos.length) % videos.length;
    rotateBy(diff > videos.length / 2 ? diff - videos.length : diff);
  };

  // Touch swipe handlers (works even when swiping directly on the center video)
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const t = e.touches[0];
    dragStart.current = { x: t.clientX, y: t.clientY };
    swipeMoved.current = false;
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const t = e.touches[0];
    const dx = t.clientX - dragStart.current.x;
    const dy = t.clientY - dragStart.current.y;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      swipeMoved.current = true;
      setDragging(true);
      setDragDeg(-dx * 0.35);
    }
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - dragStart.current.x;
    dragStart.current = null;
    setDragging(false);
    setDragDeg(0);
    if (swipeMoved.current) {
      if (dx < -35) rotateBy(1);
      else if (dx > 35) rotateBy(-1);
    }
    swipeMoved.current = false;
  };

  // Mouse drag handlers for desktop
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if ((e.target as HTMLElement).closest("video, button")) return;
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    setDragDeg(-dx * 0.35);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    dragStart.current = null;
    setDragging(false);
    setDragDeg(0);
    if (dx < -45) rotateBy(1);
    else if (dx > 45) rotateBy(-1);
  };

  return (
    <section
      id="videos"
      aria-labelledby="videos-title"
      className="bg-paper text-ink border-ink/10 overflow-hidden border-b py-16 md:py-24"
    >
      <div className="px-gutter">
        {/* Centered Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <p className="eyebrow text-forest mb-3">360° Site Videos</p>
          <h2 id="videos-title" className="display text-[clamp(34px,4.4vw,64px)] leading-[0.96]">
            Walk the Plots
            <br />
            Before You Visit.
          </h2>
          <p className="text-stone mt-3 text-[14.5px]">
            Drag, click a side video, or rotate 360° through our walkthroughs from {site.name}, {site.address}.
          </p>
        </div>

        {/* 360° Orbital Carousel Stage */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative mx-auto mt-10 flex h-[450px] max-w-[960px] cursor-grab items-center justify-center select-none active:cursor-grabbing sm:h-[540px]"
          style={{ perspective: "1200px", touchAction: "pan-y" }}
        >
          {videos.map((vid, idx) => {
            const deg = (idx - stepIndex) * STEP + dragDeg;
            const rad = (deg * Math.PI) / 180;
            const depth = Math.cos(rad); // +1 front, 0 left/right, -1 back
            const x = Math.sin(rad) * spreadX;
            const y = (1 - depth) * -10;
            const scale = 0.66 + 0.34 * ((depth + 1) / 2);
            const rotateY = -Math.sin(rad) * 20;
            const opacity = 0.32 + 0.68 * ((depth + 1) / 2);
            const zIndex = Math.round((depth + 1) * 15) + 10;
            const isFront = idx === activeIndex;

            return (
              <div
                key={vid.id}
                onClick={() => {
                  if (!isFront) goTo(idx);
                }}
                style={{
                  zIndex,
                  opacity,
                  transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`,
                  transition: dragging
                    ? "none"
                    : "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease",
                }}
                className={`absolute h-[400px] w-[225px] sm:h-[490px] sm:w-[276px] ${
                  isFront ? "cursor-default" : "cursor-pointer"
                }`}
              >
                {/* Frameless 9:16 portrait video showing its own real frame */}
                <div className="bg-ivory relative h-full w-full overflow-hidden rounded-[22px] shadow-[0_24px_60px_-20px_rgba(17,17,16,0.24)]">
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={`${vid.src}#t=0.5`}
                    controls={isFront}
                    playsInline
                    preload="metadata"
                    className={`h-full w-full object-cover ${
                      isFront ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  />
                  {!isFront && (
                    <span className="bg-paper/90 text-ink absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[11px] font-medium shadow-sm">
                      {vid.id}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Video Caption + 360° Rotation Controls */}
        <div className="mx-auto mt-6 flex max-w-[540px] flex-col items-center gap-4 text-center">
          <div>
            <p className="font-display text-ink text-[20px] font-medium tracking-[-0.02em]">
              {videos[activeIndex].title}
            </p>
            <p className="text-stone mt-0.5 text-[13.5px]">{videos[activeIndex].subtitle}</p>
          </div>

          <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => rotateBy(-1)}
              aria-label="Rotate 360 carousel left"
              className="border-ink/20 text-ink hover:border-forest hover:text-forest rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors sm:px-4 sm:py-2 sm:text-[12.5px]"
            >
              <span className="sm:hidden">←</span>
              <span className="hidden sm:inline">← Rotate Left</span>
            </button>

            <div className="flex items-center gap-1 px-1 sm:gap-1.5 sm:px-2">
              {videos.map((vid, idx) => {
                const on = idx === activeIndex;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Show ${vid.title}`}
                    className={`rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-3 ${
                      on ? "bg-forest text-ivory" : "bg-ivory text-ink/70 hover:text-ink"
                    }`}
                  >
                    {vid.id}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => rotateBy(1)}
              aria-label="Rotate 360 carousel right"
              className="border-ink/20 text-ink hover:border-forest hover:text-forest rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors sm:px-4 sm:py-2 sm:text-[12.5px]"
            >
              <span className="sm:hidden">→</span>
              <span className="hidden sm:inline">Rotate Right →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
