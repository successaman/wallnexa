import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCatalog } from "@/components/ServiceCatalog";

export const metadata: Metadata = {
  title: "Our Services — Wall Panel & Ceiling Installation",
  description:
    "Explore all 17 wall panel, speciality wall decoration, and false ceiling installation services by Wallnexa powered by Laxmi Interior.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Our Services" }]} />

      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Wallnexa Execution Catalogue
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Wall Panel, Feature Wall &amp; Ceiling Installation Services
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Filter by category or residential and commercial applications. Every
          service combines curated materials from Laxmi Interior with
          structured layout planning and installation by Wallnexa.
        </p>
      </div>

      <ServiceCatalog />
    </div>
  );
}
