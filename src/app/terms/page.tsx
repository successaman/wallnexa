import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions for ${BUSINESS_CONFIG.fullBrandName}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms and Conditions" }]} />
      <h1 className="text-3xl font-bold text-charcoal">Terms and Conditions</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal/80">
        <p>
          Material availability, shade variations, and installation timelines
          provided by {BUSINESS_CONFIG.fullBrandName} are subject to site
          inspection, surface condition, and project scope confirmation.
        </p>
        <p>
          Design concepts shown on this website are architectural visual
          references. Final material selections and installation specifications
          are confirmed directly during project consultation.
        </p>
      </div>
    </div>
  );
}
