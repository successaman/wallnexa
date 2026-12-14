import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${BUSINESS_CONFIG.fullBrandName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <h1 className="text-3xl font-bold text-charcoal">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal/80">
        <p>
          {BUSINESS_CONFIG.fullBrandName} respects your privacy. Information
          submitted through our consultation and quote request forms—such as
          your name, phone number, city/district, property type, approximate
          area, and optional reference photographs—is used solely to respond to
          your enquiry and coordinate material and installation consultations.
        </p>
        <p>
          We do not sell or rent customer enquiry details to third parties. You
          may request removal of your enquiry record at any time by contacting{" "}
          {BUSINESS_CONFIG.contact.email}.
        </p>
      </div>
    </div>
  );
}
