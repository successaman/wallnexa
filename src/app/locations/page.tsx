import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Locations We Serve",
  description:
    "Explore Wallnexa by Laxmi Interior service coverage across Hazaribagh, Ranchi, Dhanbad, Bokaro, Jamshedpur, all 24 districts of Jharkhand, and expandable India enquiries.",
};

export default function LocationsIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Locations We Serve" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Regional &amp; Expandable Reach
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Locations We Serve
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Originating in {BUSINESS_CONFIG.originCity},{" "}
          {BUSINESS_CONFIG.originState}, Wallnexa by Laxmi Interior focuses on
          Jharkhand first while supporting project-based consultation for
          broader Indian enquiries.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border border-charcoal bg-charcoal p-8 text-warm-white">
          <MapPin className="h-6 w-6 text-muted-gold" />
          <h2 className="mt-4 text-2xl font-bold">
            Jharkhand Service Architecture (24 Districts)
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-warm-white/80">
            Dedicated coverage for our primary base in Hazaribagh and priority
            markets—Ranchi, Dhanbad, Bokaro, Koderma, Jamshedpur (within East
            Singhbhum), Giridih, and Ramgarh—plus availability checks across
            all 24 Jharkhand districts.
          </p>
          <Link
            href="/locations/jharkhand"
            className="mt-6 inline-flex items-center gap-2 bg-muted-gold px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-warm-white"
          >
            Explore Jharkhand Districts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="border border-charcoal/15 bg-white p-8">
          <MapPin className="h-6 w-6 text-muted-gold" />
          <h2 className="mt-4 text-2xl font-bold text-charcoal">
            India Expansion &amp; Project Enquiries
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
            Outside Jharkhand? Explore how Wallnexa and Laxmi Interior handle
            material guidance and project feasibility for wider Indian
            locations without making unverified branch claims.
          </p>
          <Link
            href="/locations/india"
            className="mt-6 inline-flex items-center gap-2 border border-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-charcoal hover:text-warm-white"
          >
            Explore India Page
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
