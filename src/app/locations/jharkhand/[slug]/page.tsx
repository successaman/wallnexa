import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Info, CheckCircle2 } from "lucide-react";
import {
  JHARKHAND_LOCATIONS,
  getLocationBySlug,
} from "@/data/locations";
import { SERVICES } from "@/data/services";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/schema";

export function generateStaticParams() {
  return JHARKHAND_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  return {
    title: loc.seoTitle,
    description: loc.metaDescription,
    alternates: {
      canonical: `/locations/jharkhand/${loc.slug}`,
    },
  };
}

export default async function JharkhandLocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const keyServices = SERVICES.slice(0, 6);
  const faqSchema = buildFaqJsonLd(loc.faqs);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: "Jharkhand", path: "/locations/jharkhand" },
          { name: loc.name, path: `/locations/jharkhand/${loc.slug}` },
        ])}
      />
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Locations", href: "/locations" },
            { label: "Jharkhand", href: "/locations/jharkhand" },
            { label: loc.name },
          ]}
        />

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 border border-muted-gold/40 bg-soft-beige/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
            <MapPin className="h-3.5 w-3.5 text-muted-gold" />
            {loc.regionLabel}
          </div>
          <h1 className="mt-4 text-3xl font-bold text-charcoal sm:text-4xl">
            {loc.headline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            {loc.localIntro}
          </p>
        </div>

        {/* Availability Transparency Banner */}
        <div className="mt-6 flex items-start gap-2.5 border border-charcoal/15 bg-white p-4 text-xs leading-relaxed text-charcoal">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
          <div>
            <strong>Service Status for {loc.name}:</strong>{" "}
            {loc.availabilityNote}
          </div>
        </div>

        {/* Service Overview & Highlights */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-xl font-bold text-charcoal">
              Wallnexa Service Overview in {loc.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {loc.serviceOverview}
            </p>
            <p className="mt-3 text-xs text-charcoal/65">
              Materials supplied by {BUSINESS_CONFIG.materialPartnerName};
              design &amp; installation coordinated by{" "}
              {BUSINESS_CONFIG.brandName}.
            </p>
          </div>

          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-xl font-bold text-charcoal">
              Wall Panel &amp; Ceiling Solutions Available
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-charcoal/80">
              <p>
                <strong className="text-charcoal">Wall Panels:</strong>{" "}
                {loc.wallPanelHighlight}
              </p>
              <p>
                <strong className="text-charcoal">Ceilings:</strong>{" "}
                {loc.ceilingHighlight}
              </p>
            </div>
          </div>

          <div className="border border-charcoal/10 bg-soft-beige/30 p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Residential Applications in {loc.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
              {loc.residentialFocus}
            </p>
          </div>

          <div className="border border-charcoal/10 bg-soft-beige/30 p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Commercial Applications in {loc.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
              {loc.commercialFocus}
            </p>
          </div>
        </div>

        {/* Nearby Areas */}
        <div className="mt-8 border border-charcoal/10 bg-white p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-charcoal">
            Surrounding Areas &amp; Localities Covered on Enquiry
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {loc.nearbyAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 bg-light-grey px-3 py-1.5 text-xs font-medium text-charcoal"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-muted-gold" />
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Internal Links to Core Services */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-charcoal">
            Explore Services Available for {loc.name}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {keyServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="flex items-center justify-between border border-charcoal/10 bg-white p-4 text-sm font-semibold text-charcoal transition-colors hover:border-muted-gold"
              >
                <span>{srv.title}</span>
                <ArrowRight className="h-4 w-4 text-muted-gold" />
              </Link>
            ))}
          </div>
        </div>

        {/* Local FAQs */}
        {loc.faqs.length > 0 && (
          <div className="mt-12 max-w-4xl">
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              {loc.name} Service FAQs
            </h2>
            <FaqAccordion items={loc.faqs} />
          </div>
        )}

        {/* Enquiry CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-charcoal bg-charcoal p-8 text-warm-white">
          <div>
            <h2 className="text-xl font-bold">
              Planning a Wall or Ceiling Project in {loc.name}?
            </h2>
            <p className="mt-1 text-sm text-warm-white/75">
              Request a free consultation to confirm material options and site
              scheduling.
            </p>
          </div>
          <Link
            href={`/quote?location=${encodeURIComponent(loc.name)}`}
            className="inline-flex items-center gap-2 bg-muted-gold px-6 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-warm-white"
          >
            Enquire for {loc.name}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
