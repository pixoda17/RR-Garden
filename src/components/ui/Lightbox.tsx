"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type Lenis from "lenis";

export type LightboxImage = { src: string; alt: string; caption?: string };

/**
 * Accessible lightbox: Esc closes, ←/→ navigate, swipe on touch, focus is
 * moved in and restored on close, and page scrolling (Lenis) is paused.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const open = index !== null;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const restore = useRef<HTMLElement | null>(null);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDir(step);
      onIndex((index + step + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    restore.current = document.activeElement as HTMLElement;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        // Keep focus inside the dialog
        const f = Array.from(
          document.querySelectorAll<HTMLElement>("[data-lightbox] button"),
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.documentElement.style.overflow = "";
      restore.current?.focus?.();
    };
  }, [open, go, onClose]);

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {open && img && (
        <motion.div
          data-lightbox
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="bg-night/95 text-ivory fixed inset-0 z-[60] flex flex-col backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="px-gutter flex h-[var(--nav-h)] shrink-0 items-center justify-between text-[13px]">
            <span className="tabular-nums text-ivory/70">
              {String(index! + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              className="border-ivory/25 hover:bg-ivory hover:text-ink rounded-full border px-4 py-2 transition-colors"
            >
              Close
            </button>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={img.src}
                custom={dir}
                className="absolute inset-0 px-[var(--gutter)] md:px-[10vw]"
                initial={{ opacity: 0, x: dir * 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -80 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <div className="relative h-full w-full">
                  <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={90} className="object-contain" draggable={false} />
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="bg-ivory/10 hover:bg-ivory hover:text-ink absolute top-1/2 left-[var(--gutter)] hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full backdrop-blur-md transition-colors md:grid"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M13 7H1M6 2 1 7l5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="bg-ivory/10 hover:bg-ivory hover:text-ink absolute top-1/2 right-[var(--gutter)] hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full backdrop-blur-md transition-colors md:grid"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          <div className="px-gutter flex min-h-[72px] shrink-0 items-center justify-between gap-4 text-[13px]">
            <p className="text-ivory/80">{img.caption}</p>
            <p className="text-ivory/40 hidden md:block">Use ← → to browse · Esc to close</p>
            <p className="text-ivory/40 md:hidden">Swipe to browse</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
