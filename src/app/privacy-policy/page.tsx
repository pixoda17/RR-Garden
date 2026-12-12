import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.developer} handles enquiries submitted through the ${site.name} website.`,
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="2026">
      <p>
        This website is operated by {site.developer} for {site.name}, Mangalam Road, Tiruppur. This
        page explains what information we collect through the website and how it is used.
      </p>
      <h2>Information we collect</h2>
      <p>
        When you submit the enquiry form we collect your full name, mobile number, preferred plot
        size and any message you choose to include.
      </p>
      <h2>How we use it</h2>
      <p>
        We use these details only to respond to your enquiry — to call you back, share information
        about available plots and arrange a site visit. We do not sell your details.
      </p>
      <h2>Contact</h2>
      <p>
        To ask about or remove the information you have shared, call us on {site.phone}.
      </p>
    </LegalPage>
  );
}
