import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Wall Panel Solutions",
  description:
    "Explore PVC wall panels, WPC panels, fluted panels, charcoal louvers, 3D/7D panels, UV marble sheets, and wall moulding installation by Wallnexa.",
};

export default function WallPanelsPage() {
  const wallServices = SERVICES.filter(
    (s) =>
      s.category === "wall-panels" ||
      s.category === "decorative-wall-solutions"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Wall Panel Solutions" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Wallnexa by Laxmi Interior
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Decorative Wall Panel Solutions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Transform plain residential and commercial walls into architectural
          focal points. Laxmi Interior supplies the complete range of modern
          wall surfaces, and Wallnexa manages design layout and precision
          installation.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {wallServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-charcoal/10 bg-soft-beige/50 p-8">
        <div>
          <h2 className="text-xl font-bold text-charcoal">
            Need Help Combining Wall Panels for Your Room?
          </h2>
          <p className="mt-1 text-sm text-charcoal/75">
            Share your wall measurements for tailored material and layout
            recommendations.
          </p>
        </div>
        <Link
          href="/quote"
          className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
        >
          Get a Free Consultation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
