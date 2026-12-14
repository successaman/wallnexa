import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a free wall panel or false ceiling consultation from Wallnexa by Laxmi Interior. Share your city, property type, and approximate area.",
};

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Request a Quote" }]} />

      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Free Consultation
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Request a Quote &amp; Design Consultation
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          Tell us about your wall or ceiling project. Wallnexa will help you
          select suitable materials from Laxmi Interior&apos;s range and plan
          installation based on your location and space.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="border border-charcoal/10 bg-white p-8 text-sm text-charcoal/60">
            Loading consultation form...
          </div>
        }
      >
        <QuoteForm />
      </Suspense>
    </div>
  );
}
