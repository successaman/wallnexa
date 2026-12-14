import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { getServiceBySlug } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/schema";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} — Supplied by Laxmi Interior`,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedService = getServiceBySlug(product.relatedServiceSlug);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <JsonLd data={buildProductJsonLd(product)} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: product.name },
          ]}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden border border-charcoal/10 bg-light-grey lg:col-span-6">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
              {product.categoryLabel} · Supplied by {product.suppliedBy}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              {product.materialDescription}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/quote?service=${encodeURIComponent(
                  `Material Supply: ${product.name}`
                )}`}
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
              >
                Request Material Details
                <ArrowRight className="h-4 w-4" />
              </Link>
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="inline-flex items-center gap-2 border border-charcoal/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-charcoal"
                >
                  Find Installation Service
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Available Designs &amp; Finishes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {product.availableDesignsFinishes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Typical Applications
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
              {product.typicalApplications.map((app) => (
                <li key={app} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Installation Compatibility
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {product.installationCompatibility}
            </p>
          </div>

          <div className="border border-charcoal/10 bg-white p-7">
            <h2 className="text-lg font-bold text-charcoal">
              Maintenance Information
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {product.maintenanceInfo}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-2.5 border border-charcoal/10 bg-soft-beige/40 p-4 text-xs text-charcoal/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
          <span>{product.editableNote}</span>
        </div>
      </div>
    </>
  );
}
