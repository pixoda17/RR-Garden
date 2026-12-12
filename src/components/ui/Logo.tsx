import { site } from "@/lib/site";

/**
 * RR Garden monogram, redrawn as SVG from the supplied logo so it can
 * render in brand green on light grounds or in white over photography.
 * Original artwork: /public/brand/rr-garden-logo.jpg
 */
export function LogoMark({
  size = 28,
  tone = "brand",
}: {
  size?: number;
  tone?: "brand" | "light" | "current";
}) {
  const body = tone === "brand" ? "var(--color-forest)" : "currentColor";
  return (
    <svg width={size} height={(size * 261) / 322} viewBox="104 104 322 261" aria-hidden="true">
      <path
        fill={body}
        fillRule="evenodd"
        d="M104 104H365a42 42 0 0 1 42 42V266H328L426 365H362L276 277V365H232L146 277V365H104Z
           M146 146H234V224H146Z
           M276 146H365V224H276Z
           M198 266H234V303Z"
      />
      <rect x="291" y="160" width="60" height="50" fill="var(--color-gold)" />
    </svg>
  );
}

/** Lockup: monogram + "JS GROUPS | RR GARDEN". */
export function Logo({
  tone = "brand",
  className = "",
  compact = false,
}: {
  tone?: "brand" | "light" | "current";
  className?: string;
  /** Hide the "JS GROUPS |" prefix on very small screens. */
  compact?: boolean;
}) {
  const strong = tone === "brand" ? "text-forest" : "text-current";
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} />
      <span className="font-display flex items-center gap-2 text-[15px] leading-none tracking-[0.04em] uppercase sm:text-[16px]">
        <span className={`${compact ? "hidden sm:inline" : ""} font-medium opacity-75`}>
          {site.developer}
        </span>
        <span className={`${compact ? "hidden sm:inline" : ""} h-3.5 w-px bg-current opacity-40`} aria-hidden="true" />
        <span className={`font-semibold ${strong}`}>{site.name}</span>
      </span>
    </span>
  );
}
