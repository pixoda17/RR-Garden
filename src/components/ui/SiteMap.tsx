"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/**
 * Live Google Map, loaded only when scrolled near and gently desaturated to
 * suit the palette. With `site.location.coordinates` set it pins the exact
 * site; otherwise it shows Mangalam Road, Tiruppur (no invented pin).
 */
export function SiteMap({ className = "" }: { className?: string }) {
  const { coordinates: c, query, label } = site.location;
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const q = c ? `${c.lat},${c.lng}` : query;
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${c ? 16 : 14}&output=embed`;
  const open = c
    ? `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div
      ref={box}
      className={`bg-sand border-ink/12 relative overflow-hidden rounded-[22px] border shadow-[0_24px_55px_-28px_rgba(17,17,16,0.22)] ${className}`}
    >
      {near ? (
        <iframe
          title={`Map showing ${label}`}
          src={embed}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.55)_sepia(0.12)_contrast(0.95)]"
        />
      ) : (
        <div className="absolute inset-0 animate-pulse" aria-hidden="true" />
      )}

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-paper/95 px-4 py-3 shadow-[0_10px_30px_-12px_rgba(17,17,16,0.35)] backdrop-blur-md">
        <div className="min-w-0">
          <p className="text-ink truncate text-[14px] font-medium">
            {site.name} · {label}
          </p>
          <p className="text-stone truncate text-[11.5px]">
            {c ? "Project site" : "Exact site location shared on enquiry"}
          </p>
        </div>
        <a
          href={open}
          target="_blank"
          rel="noreferrer"
          className="bg-forest text-ivory shrink-0 rounded-full px-4 py-2 text-[12px] font-medium"
        >
          {c ? "Get directions" : "Open in Maps"}
        </a>
      </div>
    </div>
  );
}
