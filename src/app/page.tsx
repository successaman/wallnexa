import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Wrench,
  CheckCircle2,
  MapPin,
  Building2,
  Home as HomeIcon,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { JHARKHAND_LOCATIONS } from "@/data/locations";
import { GENERAL_FAQS } from "@/data/faqs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { buildFaqJsonLd } from "@/lib/schema";

const WHY_CHOOSE_POINTS = [
  {
    title: "Product and installation ecosystem",
    desc: "Laxmi Interior supplies the modern wall and ceiling materials; Wallnexa handles layout planning and installation.",
  },
  {
    title: "Multiple modern wall and ceiling solutions",
    desc: "From PVC, WPC, and fluted panels to UV marble sheets, 3D walls, and POP/Gypsum/Stretch ceilings.",
  },
  {
    title: "Residential and commercial applications",
    desc: "Tailored for new houses, apartment renovations, offices, showrooms, hotels, cafes, and institutions.",
  },
  {
    title: "Design and material selection assistance",
    desc: "Practical guidance on matching textures, colours, and lighting to your room proportions.",
  },
  {
    title: "Customized wall and ceiling concepts",
    desc: "Thoughtful combinations of panels, louvers, mouldings, and coves rather than one-size-fits-all templates.",
  },
  {
    title: "Practical and budget-conscious solutions",
    desc: "Premium-looking architectural interiors designed around realistic residential and commercial budgets.",
  },
  {
    title: "Professional installation approach",
    desc: "Structured measurement, surface preparation, alignment, and clean edge finishing.",
  },
  {
    title: "Regional service focus in Jharkhand",
    desc: "Rooted in Hazaribagh with priority coverage across Ranchi, Dhanbad, Bokaro, Koderma, Jamshedpur, and Jharkhand districts.",
  },
];

export default function HomePage() {
  const tier1Locations = JHARKHAND_LOCATIONS.filter((l) => l.tier === 1);
  const featuredProducts = PRODUCTS.slice(0, 6);
  const faqSchema = buildFaqJsonLd(GENERAL_FAQS);

  return (
    <>
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* SECTION 1 — HERO SECTION */}
      <section className="relative overflow-hidden border-b border-charcoal/10 bg-warm-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 border border-muted-gold/40 bg-soft-beige/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal">
              {BUSINESS_CONFIG.fullBrandName}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-[54px]">
              Transform Your Walls. Elevate Your Spaces.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/75 sm:text-lg">
              Discover modern wall panels, decorative surfaces, premium ceiling
              solutions and professional interior installation services. From
              elegant feature walls to complete ceiling transformations,
              Wallnexa brings modern interior ideas to life.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-warm-white transition-colors hover:bg-muted-gold"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 border border-charcoal/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal"
              >
                Get a Free Consultation
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-charcoal/10 pt-6 text-xs text-charcoal/70">
              <span>
                <strong className="text-charcoal">Wall Panels:</strong> Fluted,
                WPC, PVC, 3D &amp; Louvers
              </span>
              <span>
                <strong className="text-charcoal">Ceilings:</strong> Gypsum, POP,
                PVC, WPC &amp; Stretch
              </span>
            </div>
          </div>

          {/* Architectural Image Composition */}
          <div className="grid grid-cols-12 gap-3 lg:col-span-6">
            <div className="relative col-span-12 aspect-[16/10] overflow-hidden border border-charcoal/10 bg-light-grey">
              <Image
                src="/images/hero-fluted-living.jpg"
                alt="Modern living room featuring vertical walnut fluted wall panels and cove ceiling"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-charcoal/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-warm-white">
                Fluted Living Room Feature Wall
              </span>
            </div>

            <div className="relative col-span-6 aspect-[16/10] overflow-hidden border border-charcoal/10 bg-light-grey">
              <Image
                src="/images/tv-uv-marble.jpg"
                alt="TV background wall with UV marble sheet and charcoal louvers"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <span className="absolute bottom-2 left-2 bg-charcoal/85 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-warm-white">
                UV Marble TV Wall
              </span>
            </div>

            <div className="relative col-span-6 aspect-[16/10] overflow-hidden border border-charcoal/10 bg-light-grey">
              <Image
                src="/images/false-ceiling-modern.jpg"
                alt="Modern layered false ceiling with warm indirect cove lighting"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <span className="absolute bottom-2 left-2 bg-charcoal/85 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-warm-white">
                Modern False Ceiling
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — BRAND INTRODUCTION */}
      <section className="border-b border-charcoal/10 bg-soft-beige/35 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
              The Ecosystem
            </p>
            <h2 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
              More Than Materials. Complete Interior Solutions.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              Wallnexa by Laxmi Interior brings together modern interior
              materials and practical installation solutions. While Laxmi
              Interior provides a diverse range of decorative wall and ceiling
              products, Wallnexa helps customers select, design and install
              these materials to create beautiful residential and commercial
              spaces.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Block 1: Laxmi Interior */}
            <div className="border border-charcoal/15 bg-white p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center bg-soft-beige text-charcoal">
                  <Layers className="h-5 w-5 text-muted-gold" />
                </span>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-wider text-charcoal">
                    Laxmi Interior
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-gold">
                    Products | Materials | Decorative Surfaces
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
                The product and material supply foundation—making PVC wall
                panels, WPC panels, charcoal louvers, fluted panels, 3D &amp; 7D
                panels, UV marble sheets, wall mouldings, artificial grass, and
                modern ceiling materials accessible to homeowners, contractors,
                and designers.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-muted-gold"
              >
                Explore Product Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Block 2: Wallnexa */}
            <div className="border border-charcoal bg-charcoal p-8 text-warm-white">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center bg-warm-white/10 text-muted-gold">
                  <Wrench className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-wider">
                    Wallnexa
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-gold">
                    Design | Installation | Transformation
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-warm-white/80">
                The customer-facing interior solutions and execution brand—turning
                Laxmi Interior&apos;s surfaces into finished TV background
                walls, bedroom feature walls, office receptions, and layered
                false ceilings at practical budgets.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-gold hover:text-warm-white"
              >
                Explore Installation Services
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR SERVICES */}
      <section className="border-b border-charcoal/10 bg-warm-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
                Complete Service Catalogue
              </p>
              <h2 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
                Wall Panel &amp; Ceiling Installation Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal underline underline-offset-4 hover:text-muted-gold"
            >
              View All 17 Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ServiceCatalog limit={9} />

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-charcoal bg-charcoal px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-warm-white transition-colors hover:bg-muted-gold hover:border-muted-gold"
            >
              View Full Service Catalogue (17 Solutions)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR PRODUCTS (LAXMI INTERIOR) */}
      <section className="border-b border-charcoal/10 bg-light-grey/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
                Supplied by Laxmi Interior
              </p>
              <h2 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
                Architectural Surfaces &amp; Ceiling Materials
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Every installation begins with the right material. Browse
                Laxmi Interior&apos;s product categories—ready for residential
                and commercial execution by Wallnexa.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal underline underline-offset-4 hover:text-muted-gold"
            >
              All Product Categories
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="border border-charcoal/10 bg-white p-5 transition-colors hover:border-muted-gold"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal">
                  {cat.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — RESIDENTIAL & COMMERCIAL SOLUTIONS */}
      <section className="border-b border-charcoal/10 bg-warm-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden border border-charcoal/10 bg-white p-8">
              <HomeIcon className="h-6 w-6 text-muted-gold" />
              <h2 className="mt-4 text-2xl font-bold text-charcoal">
                Residential Interior Solutions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Designed for homeowners building new houses, families
                renovating living rooms, and flat owners upgrading TV unit
                walls, bedroom headboards, and false ceilings.
              </p>
              <Link
                href="/residential"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-muted-gold"
              >
                Explore Residential Solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="relative overflow-hidden border border-charcoal/10 bg-white p-8">
              <Building2 className="h-6 w-6 text-muted-gold" />
              <h2 className="mt-4 text-2xl font-bold text-charcoal">
                Commercial Interior Solutions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Built for offices, retail showrooms, hotels, restaurants,
                cafes, clinics, educational institutions, and property
                developers seeking clean, repeatable architectural surfaces.
              </p>
              <Link
                href="/commercial"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-muted-gold"
              >
                Explore Commercial Solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE WALLNEXA? */}
      <section className="border-b border-charcoal/10 bg-charcoal py-16 text-warm-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
              Why Choose Wallnexa?
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              {BUSINESS_CONFIG.brandPromise}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_POINTS.map((item) => (
              <div
                key={item.title}
                className="border border-warm-white/15 bg-warm-white/5 p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-muted-gold" />
                <h3 className="mt-3 text-sm font-bold text-warm-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-warm-white/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — JHARKHAND SERVICE AREAS */}
      <section className="border-b border-charcoal/10 bg-soft-beige/35 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
                Regional Service Focus
              </p>
              <h2 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
                Serving Hazaribagh &amp; All 24 Districts of Jharkhand
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Headquartered in Hazaribagh, Wallnexa by Laxmi Interior serves
                priority markets across Jharkhand and evaluates projects across
                all 24 districts with transparent availability confirmation.
              </p>
            </div>
            <Link
              href="/locations/jharkhand"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal underline underline-offset-4 hover:text-muted-gold"
            >
              Explore All 24 Districts
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tier1Locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/jharkhand/${loc.slug}`}
                className="group border border-charcoal/10 bg-white p-5 transition-colors hover:border-muted-gold"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal group-hover:text-muted-gold">
                    <MapPin className="h-4 w-4 text-muted-gold" />
                    {loc.name}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/55">
                    {loc.availabilityStatus === "primary-origin"
                      ? "Primary Base"
                      : "Priority Market"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-charcoal/70">
                  {loc.regionLabel}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — FAQS */}
      <section className="border-b border-charcoal/10 bg-warm-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 mb-8 text-3xl font-bold text-charcoal">
            Wall Panels, Ceilings &amp; Installation Explained
          </h2>
          <FaqAccordion items={GENERAL_FAQS} />
        </div>
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <section className="bg-soft-beige py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
              Ready to Transform Your Walls or Ceiling?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
              Share your room dimensions or design ideas for material guidance
              from Laxmi Interior and an installation consultation with Wallnexa.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-warm-white hover:bg-muted-gold"
            >
              Request a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="border border-charcoal/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:border-charcoal"
            >
              View Project Showcase
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
