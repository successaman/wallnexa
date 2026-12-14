import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Info } from "lucide-react";
import { JHARKHAND_LOCATIONS } from "@/data/locations";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Wall Panel & False Ceiling Services in Jharkhand (All 24 Districts)",
  description:
    "Interior wall panel installation, fluted panels, PVC/WPC panels, UV marble sheets, and false ceiling services across Hazaribagh, Ranchi, Dhanbad, Bokaro, Jamshedpur, and all 24 districts of Jharkhand.",
};

export default function JharkhandHubPage() {
  const tier1 = JHARKHAND_LOCATIONS.filter((l) => l.tier === 1);
  const tier2 = JHARKHAND_LOCATIONS.filter((l) => l.tier === 2);
  const tier3 = JHARKHAND_LOCATIONS.filter((l) => l.tier === 3);

  const renderGroup = (
    title: string,
    subtitle: string,
    items: typeof JHARKHAND_LOCATIONS
  ) => (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-charcoal">{title}</h2>
      <p className="mt-1 text-sm text-charcoal/70">{subtitle}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((loc) => (
          <Link
            key={loc.slug}
            href={`/locations/jharkhand/${loc.slug}`}
            className="group flex flex-col border border-charcoal/10 bg-white p-5 transition-colors hover:border-muted-gold"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-base font-bold text-charcoal group-hover:text-muted-gold">
                <MapPin className="h-4 w-4 shrink-0 text-muted-gold" />
                {loc.name}
              </span>
              <span className="bg-soft-beige px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                {loc.type === "priority-city" ? "Priority City" : "District"}
              </span>
            </div>
            <p className="mt-2 text-xs text-charcoal/65">{loc.regionLabel}</p>
            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-charcoal/80 group-hover:text-charcoal">
              View Local Guide
              <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Locations", href: "/locations" },
          { label: "Jharkhand" },
        ]}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Jharkhand First Strategy
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Wall Panel &amp; Ceiling Solutions Across Jharkhand
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Wallnexa by Laxmi Interior originates in Hazaribagh and serves
          residential and commercial customers across Jharkhand&apos;s 24
          districts, including Jamshedpur as a priority city within East
          Singhbhum.
        </p>
      </div>

      <div className="mt-6 flex items-start gap-2.5 border border-muted-gold/40 bg-soft-beige/45 p-4 text-xs leading-relaxed text-charcoal">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
        <span>
          <strong>Service Transparency:</strong> Hazaribagh is our primary
          business-origin location. For other districts across Jharkhand, site
          visits and installation scheduling are confirmed upon enquiry based on
          project scope.
        </span>
      </div>

      {renderGroup(
        "Tier 1 — Priority Markets",
        "Hazaribagh (primary origin) and key priority cities & districts.",
        tier1
      )}
      {renderGroup(
        "Tier 2 — Regional Growth Districts",
        "Santhal Pargana, Palamu, and North Chotanagpur districts.",
        tier2
      )}
      {renderGroup(
        "Tier 3 — All Remaining Jharkhand Districts",
        "Kolhan, South Chotanagpur, and Santhal Pargana districts with availability confirmed on enquiry.",
        tier3
      )}
    </div>
  );
}
