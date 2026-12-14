// Single source of truth for brand, project and contact details.
// All copy below is supplied by JS Groups for RR Garden.
export const site = {
  name: "RR Garden",
  developer: "JS Groups",
  tagline: "Your dream home deserves better land.",
  description:
    "RR Garden by JS Groups — an exclusive residential plot development featuring just 11 plots on Mangalam Road, Tiruppur.",
  url: "https://example.com", // TODO: replace with the live domain
  year: 2026,

  // Contact
  phone: "93442 17006",
  phoneHref: "tel:+919344217006",
  /**
   * WhatsApp number (digits, international format). Assumed to be the same
   * mobile as the call number — confirm with JS Groups.
   */
  whatsapp: "919344217006",
  address: "Mangalam Road, Tiruppur",

  /**
   * Map. No exact site pin has been supplied, so the map shows Mangalam Road,
   * Tiruppur. Set `coordinates` to the plot entrance to pin the exact site.
   */
  location: {
    label: "Mangalam Road, Tiruppur",
    query: "Mangalam Road, Tiruppur, Tamil Nadu",
    coordinates: null as null | { lat: number; lng: number },
  },

  // Project facts
  project: {
    plots: 11,
    sizeRange: "6.5 – 8.3 Cents",
    minCents: 6.5,
    maxCents: 8.3,
    combined: ["15 Cents", "20 Cents", "Up to 30 Cents"],
  },

  // JS Groups — figures supplied by the developer
  stats: [
    { value: 1992, suffix: "", label: "Since establishment", plain: true },
    { value: 20, suffix: "+", label: "Projects delivered" },
    { value: 1000, suffix: "+", label: "Families who have trusted us" },
  ],

  nav: [
    { label: "Plot Finder", href: "/#plots" },
    { label: "Location", href: "/#location" },
    { label: "Site Views", href: "/#gallery" },
    { label: "JS Groups", href: "/#js-groups" },
    { label: "Book Visit", href: "/#contact" },
  ],
  footerLinks: [
    { label: "Home", href: "/#home" },
    { label: "Plot Finder", href: "/#plots" },
    { label: "Location", href: "/#location" },
    { label: "Site Views", href: "/#gallery" },
    { label: "Book Site Visit", href: "/#contact" },
  ],
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const siteVisitMessage = `Hello ${site.developer}, I'd like to book a site visit at ${site.name}, Mangalam Road, Tiruppur.`;
