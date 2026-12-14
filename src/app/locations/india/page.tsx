import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Wall Panel & Ceiling Solutions — India Expansion",
  description:
    "Wallnexa by Laxmi Interior is rooted in Hazaribagh, Jharkhand with an expandable architecture for project enquiries across India.",
};

export default function IndiaLocationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Locations", href: "/locations" },
          { label: "India" },
        ]}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Expandable National Architecture
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Wall Panel &amp; Decorative Ceiling Solutions Across India
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/80">
          While {BUSINESS_CONFIG.fullBrandName} operates primarily from{" "}
          {BUSINESS_CONFIG.originCity}, {BUSINESS_CONFIG.originState}, our
          material guidance and project consultation framework is structured to
          support expansion into neighbouring states and broader Indian markets.
        </p>
      </div>

      <div className="mt-6 flex items-start gap-2.5 border border-muted-gold/40 bg-soft-beige/45 p-4 text-xs leading-relaxed text-charcoal">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
        <span>
          <strong>Coverage Transparency:</strong> Wallnexa does not claim
          unverified nationwide branches. Projects outside Jharkhand are
          evaluated individually for material dispatch from Laxmi Interior or
          coordinated execution feasibility.
        </span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Modern Wall Panel Systems",
            desc: "PVC panels, WPC panels, fluted panels, charcoal louvers, 3D/7D panels, and UV marble sheets.",
            href: "/wall-panels",
          },
          {
            title: "False Ceiling Solutions",
            desc: "Gypsum, POP, PVC, WPC, and stretch ceiling systems for residential and commercial buildings.",
            href: "/ceiling-solutions",
          },
          {
            title: "Jharkhand Regional Hub",
            desc: "Explore our primary service focus across Hazaribagh, Ranchi, Dhanbad, Bokaro, Jamshedpur, and all 24 districts.",
            href: "/locations/jharkhand",
          },
        ].map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="flex flex-col border border-charcoal/10 bg-white p-6 transition-colors hover:border-muted-gold"
          >
            <h2 className="text-lg font-bold text-charcoal">{card.title}</h2>
            <p className="mt-2 text-sm text-charcoal/75">{card.desc}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-wider text-charcoal">
              Explore
              <ArrowRight className="h-3.5 w-3.5 text-muted-gold" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
