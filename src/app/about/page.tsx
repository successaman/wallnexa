import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, Wrench } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Wallnexa by Laxmi Interior",
  description:
    "Learn how Wallnexa (interior design solutions and installation) works together with Laxmi Interior (modern wall and ceiling materials) across Hazaribagh and Jharkhand.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About Wallnexa" }]} />

      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
            Our Story &amp; Business Model
          </p>
          <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
            About {BUSINESS_CONFIG.fullBrandName}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            {BUSINESS_CONFIG.philosophy}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
            Headquartered in {BUSINESS_CONFIG.originCity},{" "}
            {BUSINESS_CONFIG.originState}, Wallnexa was built to bridge a common
            gap in modern interiors: customers often find wall panels and
            ceiling materials in one place, then struggle to coordinate
            design planning and skilled installation elsewhere.
          </p>
          <p className="mt-4 text-sm font-medium text-charcoal">
            Our positioning is simple: premium-looking architectural interiors at
            practical and affordable budgets.
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden border border-charcoal/10 bg-light-grey lg:col-span-6">
          <Image
            src="/images/hero-fluted-living.jpg"
            alt="Wallnexa by Laxmi Interior architectural living space"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Distinct Business Identities */}
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="border border-charcoal/15 bg-white p-8">
          <Layers className="h-6 w-6 text-muted-gold" />
          <h2 className="mt-4 text-2xl font-bold text-charcoal">
            Laxmi Interior — Products &amp; Materials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
            Laxmi Interior is the dedicated product and material supply
            business. It makes modern decorative interior materials accessible
            to homeowners, contractors, interior designers, and commercial
            builders—covering PVC wall panels, WPC panels, WPC &amp; charcoal
            louvers, fluted panels, 3D &amp; 7D panels, UV marble sheets, wall
            mouldings, artificial grass, and PVC/WPC/Gypsum/POP/Stretch ceiling
            materials.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-muted-gold"
          >
            Browse Material Catalogue
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="border border-charcoal bg-charcoal p-8 text-warm-white">
          <Wrench className="h-6 w-6 text-muted-gold" />
          <h2 className="mt-4 text-2xl font-bold">
            Wallnexa — Design &amp; Installation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-warm-white/80">
            Wallnexa is the customer-facing solutions and execution brand
            powered by Laxmi Interior. Wallnexa handles material selection
            guidance, TV unit and feature wall layouts, bedroom and living room
            transformations, office receptions, and false ceiling installations.
          </p>
          <Link
            href="/services"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-gold hover:text-warm-white"
          >
            Explore Installation Services
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Who We Serve */}
      <div className="mt-16 border-t border-charcoal/10 pt-12">
        <h2 className="text-2xl font-bold text-charcoal">Who We Serve</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {[
            "Homeowners building new houses",
            "Families renovating homes",
            "TV background & bedroom makeovers",
            "Apartment & flat owners",
            "Interior designers & architects",
            "Builders & contractors",
            "Offices, hotels & restaurants",
            "Retail showrooms & institutions",
          ].map((audience) => (
            <div
              key={audience}
              className="border border-charcoal/10 bg-soft-beige/40 p-4 text-sm font-medium text-charcoal"
            >
              {audience}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
