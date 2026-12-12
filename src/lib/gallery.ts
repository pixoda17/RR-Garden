/**
 * RR Garden gallery. Tiles with a `src` are real images (they open in the
 * lightbox); the rest are designed placeholders until more site photography
 * is supplied — add `src` and `alt` to publish one.
 */
export type GalleryKind = "overview" | "aerial" | "layout" | "road" | "site";

export type GalleryItem = {
  kind: GalleryKind;
  caption: string;
  src?: string;
  alt?: string;
  /** "contain" for drawings that must not be cropped. */
  fit?: "cover" | "contain";
  position?: string;
};

export const gallery: GalleryItem[] = [
  {
    kind: "aerial",
    caption: "Aerial view of RR Garden",
    src: "/images/rr-aerial.webp",
    alt: "Aerial view of RR Garden: marked green plots in a row beside a paved road with street lights, compound wall and trees",
    position: "50% 42%",
  },
  {
    kind: "overview",
    caption: "Plots and road at sunset",
    src: "/images/rr-hero.webp",
    alt: "RR Garden at sunset: marked green plots beside a paved road with street lights and young trees",
  },
  {
    kind: "layout",
    caption: "Layout plan",
    src: "/images/rr-layout-plan.png",
    alt: "RR Garden layout plan: plots 1 to 11 along Panchayat Road with dimensions and area in cents, total 81.97 cents",
    fit: "contain",
  },
  { kind: "road", caption: "Road & access" },
  { kind: "site", caption: "Project site" },
  { kind: "layout", caption: "Plot sizes in cents" },
  { kind: "site", caption: "Plot boundaries" },
  { kind: "overview", caption: "Entrance & surroundings" },
];
export const galleryFilters: { key: "all" | GalleryKind; label: string }[] = [
  { key: "all", label: "All" },
  { key: "overview", label: "Project Overview" },
  { key: "aerial", label: "Aerial Views" },
  { key: "layout", label: "Plot Layout" },
  { key: "road", label: "Internal Road" },
  { key: "site", label: "Project Site" },
];
