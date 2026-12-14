import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Commercial Interior Solutions",
  description:
    "Wall panels, charcoal louvers, UV marble walls, and false ceilings for offices, retail showrooms, hotels, restaurants, and institutions.",
};

export default function CommercialPage() {
  const commercialServices = SERVICES.filter((s) =>
    s.audienceTags.includes("commercial")
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Commercial Interior Solutions" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          For Offices, Retail &amp; Hospitality
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Commercial Interior Wall &amp; Ceiling Solutions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Create memorable reception backdrops, structured executive cabins,
          showroom displays, and clean commercial ceilings with Laxmi
          Interior&apos;s surface portfolio and Wallnexa&apos;s installation
          execution.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {commercialServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>

      <div className="mt-14 border border-charcoal bg-charcoal p-8 text-center text-warm-white">
        <h2 className="text-xl font-bold">
          Planning a Commercial Space, Showroom, or Office?
        </h2>
        <p className="mt-2 text-sm text-warm-white/75">
          Discuss bulk material requirements with Laxmi Interior or turnkey
          wall and ceiling execution with Wallnexa.
        </p>
        <Link
          href="/quote"
          className="mt-5 inline-flex items-center gap-2 bg-muted-gold px-6 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-warm-white"
        >
          Request Commercial Consultation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
