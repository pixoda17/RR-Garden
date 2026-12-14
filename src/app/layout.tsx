import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { EnquiryModal } from "@/components/ui/EnquiryModal";
import { site } from "@/lib/site";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} by ${site.developer} — ${site.project.plots} Exclusive Residential Plots, Mangalam Road, Tiruppur`,
    template: `%s — ${site.name} by ${site.developer}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} by ${site.developer} — Your dream home deserves better land.`,
    description: site.description,
    images: [{ url: "/images/rr-og.jpg", width: 1200, height: 630, alt: "RR Garden plots and road at sunset, Mangalam Road, Tiruppur" }],
  },
  twitter: { card: "summary_large_image" },
  keywords: ["RR Garden", "JS Groups", "residential plots Tiruppur", "plots for sale Mangalam Road", "Tiruppur plots", "land for sale Tiruppur"],
};

export const viewport: Viewport = {
  themeColor: "#123d1f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${body.variable} ${display.variable}`}>
      <body className="antialiased">
        <SmoothScroll>
          <Nav />
          {children}
          <Footer />
          <WhatsAppFloat />
          <EnquiryModal />
        </SmoothScroll>
      </body>
    </html>
  );
}
