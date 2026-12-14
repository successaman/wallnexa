import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Residential Interior Solutions",
  description:
    "Modern wall panels, TV background walls, bedroom feature walls, and false ceilings for houses, apartments, and home renovations in Jharkhand.",
};

export default function ResidentialPage() {
  const residentialServices = SERVICES.filter((s) =>
    s.audienceTags.includes("residential")
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Residential Interior Solutions" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          For Homes &amp; Apartments
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Residential Interior Wall &amp; Ceiling Solutions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Whether you are constructing a new house, renovating a family home, or
          upgrading an apartment TV wall and bedroom, Wallnexa pairs Laxmi
          Interior&apos;s materials with clean residential installation.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {residentialServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>

      <div className="mt-14 border border-charcoal/10 bg-soft-beige/40 p-8 text-center">
        <h2 className="text-xl font-bold text-charcoal">
          Upgrading Your Living Room, Bedroom, or Ceiling?
        </h2>
        <Link
          href="/quote"
          className="mt-5 inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
        >
          Get a Free Home Consultation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
