import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms of use for the ${site.name} website by ${site.developer}.`,
};

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" updated="2026">
      <p>
        This website provides general information about {site.name}, a residential plot development
        by {site.developer} on Mangalam Road, Tiruppur.
      </p>
      <h2>Information on this website</h2>
      <p>
        Plot sizes, plot combinations and availability are indicative and subject to change.
        Larger plot combinations are subject to adjoining plot availability. Plans and illustrations
        are not to scale and are not the approved layout. Images marked as illustrative show the
        kind of home that could be built and are not photographs of the project.
      </p>
      <h2>No offer</h2>
      <p>
        Nothing on this website is an offer or a contract. Please contact {site.developer} for
        current details before making any decision.
      </p>
      <h2>Contact</h2>
      <p>For any questions, call us on {site.phone}.</p>
    </LegalPage>
  );
}
