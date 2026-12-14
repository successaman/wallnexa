import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getProductBySlug } from "@/data/products";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ServiceCard } from "@/components/ServiceCard";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "@/lib/schema";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seo.seoTitle,
    description: service.seo.metaDescription,
    keywords: [
      service.seo.primaryKeyword,
      ...service.seo.secondaryKeywords,
      ...service.seo.localKeywords,
    ],
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seo.seoTitle,
      description: service.seo.metaDescription,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = service.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedProducts = service.relatedProductSlugs
    .map((p) => getProductBySlug(p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const serviceJsonLd = buildServiceJsonLd(service);
  const faqJsonLd = buildFaqJsonLd(service.faqs);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Hero Block */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
              {service.categoryLabel}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
              {service.seo.h1}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              {service.fullDescription}
            </p>

            {service.specialNote && (
              <div className="mt-5 flex items-start gap-2.5 border border-muted-gold/40 bg-soft-beige/50 p-4 text-xs leading-relaxed text-charcoal">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                <span>{service.specialNote}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/quote?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
              >
                Get Installation Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/locations/jharkhand"
                className="border border-charcoal/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-charcoal"
              >
                Check Jharkhand Availability
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden border border-charcoal/10 bg-light-grey lg:col-span-6">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Applications, Process, Benefits */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {/* Applications */}
          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">Applications</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {service.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Installation Process */}
          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Installation Process
            </h2>
            <ol className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {service.installationProcess.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-soft-beige text-[11px] font-bold text-charcoal">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Benefits */}
          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">Key Benefits</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Material Partner Link (Laxmi Interior) */}
        {relatedProducts.length > 0 && (
          <div className="mt-14 border border-charcoal/10 bg-soft-beige/40 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-gold">
              Material Source — {BUSINESS_CONFIG.materialPartnerName}
            </p>
            <h2 className="mt-1 text-xl font-bold text-charcoal">
              Compatible Materials Supplied by{" "}
              {BUSINESS_CONFIG.materialPartnerName}
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-2 border border-charcoal/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-muted-gold"
                >
                  {product.name}
                  <ArrowRight className="h-3.5 w-3.5 text-muted-gold" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Service FAQs */}
        {service.faqs.length > 0 && (
          <div className="mt-14 max-w-4xl">
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>
        )}

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="mt-16 border-t border-charcoal/10 pt-12">
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Related Installation Services
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel) => (
                <ServiceCard key={rel.slug} service={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
