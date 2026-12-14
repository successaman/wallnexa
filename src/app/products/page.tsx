import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductsFilterGrid } from "@/components/ProductsFilterGrid";

export const metadata: Metadata = {
  title: "Our Products — Materials by Laxmi Interior",
  description:
    "Browse PVC wall panels, WPC panels, fluted panels, charcoal louvers, 3D/7D panels, UV marble sheets, wall mouldings, artificial grass, and ceiling materials from Laxmi Interior.",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Our Products" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Material &amp; Product Source: {BUSINESS_CONFIG.materialPartnerName}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Interior Wall &amp; Ceiling Materials
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          {BUSINESS_CONFIG.materialPartnerName} supplies modern decorative wall
          panels, architectural surfaces, and ceiling materials for homeowners,
          contractors, and designers. Wallnexa provides consultation and
          professional installation for every product below.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mt-10 border border-charcoal/10 bg-white p-8 text-sm text-charcoal/60">
            Loading product catalogue...
          </div>
        }
      >
        <ProductsFilterGrid />
      </Suspense>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-charcoal/10 bg-soft-beige/40 p-8">
        <div>
          <h2 className="text-xl font-bold text-charcoal">
            Looking for Material Samples or Bulk Supply?
          </h2>
          <p className="mt-1 text-sm text-charcoal/75">
            Enquire directly for current designs, finishes, and stock
            availability from {BUSINESS_CONFIG.materialPartnerName}.
          </p>
        </div>
        <Link
          href="/quote?service=Material%20Supply%20Only%20(Laxmi%20Interior)"
          className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
        >
          Request Material Details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
