"use client";

import { motion } from "motion/react";

/**
 * RR Garden site plan, redrawn from the JS Groups layout plan
 * (public/images/rr-layout-plan.png). Plot frontages, depths and areas are
 * taken from that drawing; the plan is turned so Panchayat Road runs along
 * the top and plots read 01 → 11 from left to right. Plot 12 is the narrow
 * 1.20-cent strip at the end of the layout and is not offered as a plot.
 */

export type PlotId = number; // 1..11

const S = 4; // px per metre
const PAD_X = 15;
const ROAD_Y = 14;
const ROAD_H = 30;
const Y0 = ROAD_Y + ROAD_H + 4; // plot edge on the road side
const W = 600;
const H = Y0 + 27.61 * S + 22;

// From the layout plan (metres / cents).
const roadSide = [12.19, 12.19, 12.43, 13.19, 12.79, 12.8, 12.81, 12.81, 12.8, 12.8, 13.57, 2.14];
const farSide = [11.72, 12.24, 12.5, 13.24, 12.86, 12.86, 12.83, 12.84, 12.84, 12.84, 13.46, 1.67];
const depths = [27.37, 26.26, 25.11, 23.93, 22.69, 21.48, 20.28, 21.05, 22.14, 23.23, 24.32, 25.46, 25.61];
const areas = [7.99, 7.74, 7.54, 7.59, 6.98, 6.61, 6.5, 6.83, 7.18, 7.52, 8.3, 1.2];

const cumulative = (xs: number[]) => xs.reduce<number[]>((acc, v) => [...acc, acc[acc.length - 1] + v * S], [PAD_X]);
const xr = cumulative(roadSide);
const xf = cumulative(farSide);

const shape = (i: number) => {
  const pts: [number, number][] = [
    [xr[i], Y0],
    [xr[i + 1], Y0],
    [xf[i + 1], Y0 + depths[i + 1] * S],
    [xf[i], Y0 + depths[i] * S],
  ];
  return {
    d: `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L")} Z`,
    cx: pts.reduce((s, p) => s + p[0], 0) / 4,
    cy: Y0 + ((depths[i] + depths[i + 1]) / 4) * S,
  };
};

export const plots = areas.slice(0, 11).map((area, i) => ({
  id: i + 1,
  area,
  sqft: Math.round(area * 435.6),
  frontageM: roadSide[i],
  rearM: farSide[i],
  depthLeftM: depths[i],
  depthRightM: depths[i + 1],
  avgDepthM: Number(((depths[i] + depths[i + 1]) / 2).toFixed(2)),
  ...shape(i),
}));
const strip = shape(11);

export const metersToFeet = (m: number) => (m * 3.28084).toFixed(1);

export const totalPlots = plots.length;

/** `n` adjoining plots starting at plot `from`. */
export const run = (from: PlotId, n: number): PlotId[] => Array.from({ length: n }, (_, i) => from + i);

/** Combined area in cents, as per the layout plan. */
export const plotArea = (ids: PlotId[]) =>
  ids.reduce((s, id) => s + (plots.find((p) => p.id === id)?.area ?? 0), 0);

export const formatCents = (n: number) => n.toFixed(2);

export function SitePlan({
  highlight = [],
  hovered,
  onHover,
  onSelect,
  interactive = false,
  showLabels = true,
  showAreas = false,
  highlightRoad = false,
  tone = "light",
  className = "",
  title = "RR Garden site plan: eleven plots in a single row along Panchayat Road, drawn from the layout plan",
  fill = false,
}: {
  /** Crop to fill the box (like object-cover) instead of letterboxing. */
  fill?: boolean;
  highlight?: PlotId[];
  hovered?: PlotId | null;
  onHover?: (id: PlotId | null) => void;
  onSelect?: (id: PlotId) => void;
  interactive?: boolean;
  showLabels?: boolean;
  /** Show each plot's area (cents) under its number. */
  showAreas?: boolean;
  highlightRoad?: boolean;
  tone?: "light" | "dark";
  className?: string;
  title?: string;
}) {
  const dark = tone === "dark";
  const c = {
    ground: dark ? "#0f1f14" : "#e9e3d5",
    plot: dark ? "#1b3324" : "#f7f3ea",
    plotStroke: dark ? "rgba(244,241,234,0.22)" : "rgba(18,61,31,0.28)",
    on: "#123d1f",
    onDark: "#c69a37",
    road: dark ? "#2a3a30" : "#cfc6b1",
    roadLine: dark ? "rgba(244,241,234,0.35)" : "rgba(255,255,255,0.9)",
    text: dark ? "rgba(244,241,234,0.75)" : "rgba(17,17,16,0.6)",
    wall: dark ? "rgba(244,241,234,0.3)" : "rgba(18,61,31,0.4)",
    tree: dark ? "#25442f" : "#c9d3bb",
  };
  const onFill = dark ? c.onDark : c.on;
  const onText = dark ? "#111110" : "#f4f1ea";
  const end = xr[xr.length - 1];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={fill ? "xMidYMid slice" : "xMidYMid meet"}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <pattern id={`hatch-${tone}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={c.plotStroke} strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={c.ground} rx="10" />

      {/* trees beyond the rear boundary */}
      {plots.map((p, i) => (
        <circle key={`t${i}`} cx={p.cx} cy={Y0 + depths[i] * S + 12} r={4.5} fill={c.tree} />
      ))}

      {/* Panchayat Road */}
      <motion.rect
        x="0"
        y={ROAD_Y}
        width={W}
        height={ROAD_H}
        initial={false}
        animate={{ fill: highlightRoad ? onFill : c.road }}
        transition={{ duration: 0.45 }}
      />
      <line
        x1="0"
        y1={ROAD_Y + ROAD_H / 2}
        x2={W}
        y2={ROAD_Y + ROAD_H / 2}
        stroke={c.roadLine}
        strokeWidth="1.2"
        strokeDasharray="10 8"
      />
      {showLabels && (
        <text
          x={W / 2}
          y={ROAD_Y + ROAD_H / 2 - 4}
          textAnchor="middle"
          fontSize="8.5"
          letterSpacing="3"
          fill={highlightRoad ? onText : c.text}
          fontFamily="inherit"
        >
          PANCHAYAT ROAD
        </text>
      )}

      {/* rear compound wall */}
      <polyline
        points={xf.map((x, i) => `${x.toFixed(1)},${(Y0 + depths[i] * S).toFixed(1)}`).join(" ")}
        fill="none"
        stroke={c.wall}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* plot 12 — narrow end strip, not a plot */}
      <path d={strip.d} fill={`url(#hatch-${tone})`} stroke={c.plotStroke} strokeWidth="1" />
      <line x1={PAD_X} y1={Y0} x2={end} y2={Y0} stroke={c.wall} strokeWidth="1" />

      {plots.map((p) => {
        const on = highlight.includes(p.id);
        const hover = hovered === p.id;
        return (
          <g
            key={p.id}
            onMouseEnter={interactive ? () => onHover?.(p.id) : undefined}
            onMouseLeave={interactive ? () => onHover?.(null) : undefined}
            onClick={interactive ? () => onSelect?.(p.id) : undefined}
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect?.(p.id);
                    }
                  }
                : undefined
            }
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? "button" : undefined}
            aria-label={interactive ? `Plot ${String(p.id).padStart(2, "0")}, ${formatCents(p.area)} cents` : undefined}
            aria-pressed={interactive ? on : undefined}
            style={{ cursor: interactive ? "pointer" : "default", outline: "none" }}
          >
            <motion.path
              d={p.d}
              initial={false}
              animate={{
                fill: on ? onFill : c.plot,
                stroke: on || hover ? onFill : c.plotStroke,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              strokeWidth={hover ? 2.2 : 1}
              strokeLinejoin="round"
            />
            {showLabels && (
              <g style={{ pointerEvents: "none" }} fontFamily="inherit" textAnchor="middle">
                <text
                  x={p.cx}
                  y={p.cy + (showAreas ? -2 : 4)}
                  fontSize="12"
                  fontWeight="600"
                  fill={on ? onText : c.text}
                  style={{ transition: "fill .4s" }}
                >
                  {String(p.id).padStart(2, "0")}
                </text>
                {showAreas && (
                  <text
                    x={p.cx}
                    y={p.cy + 12}
                    fontSize="8"
                    fill={on ? onText : c.text}
                    opacity="0.85"
                    style={{ transition: "fill .4s" }}
                  >
                    {formatCents(p.area)}
                  </text>
                )}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
