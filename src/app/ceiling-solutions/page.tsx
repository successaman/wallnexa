import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getServicesByCategory } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "False Ceiling & Ceiling Solutions",
  description:
    "POP false ceilings, Gypsum ceilings, PVC ceilings, WPC ceiling accents, Stretch ceilings, and cohesive decorative ceiling design by Wallnexa.",
};

export default function CeilingSolutionsPage() {
  const ceilingServices = getServicesByCategory("ceiling-solutions");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Ceiling Solutions" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Wallnexa by Laxmi Interior
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          False Ceiling &amp; Ceiling Solutions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Create clean architectural lines, layered coves, and integrated
          lighting with POP, Gypsum, PVC, WPC, and Stretch ceiling systems—all
          coordinated to match your wall finishes.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ceilingServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-charcoal/10 bg-soft-beige/50 p-8">
        <div>
          <h2 className="text-xl font-bold text-charcoal">
            Planning a False Ceiling for Your Home or Office?
          </h2>
          <p className="mt-1 text-sm text-charcoal/75">
            Request a consultation to compare Gypsum, POP, PVC, WPC, and
            Stretch ceiling options for your ceiling height.
          </p>
        </div>
        <Link
          href="/quote"
          className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
