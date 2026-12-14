import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectGallery } from "@/components/ProjectGallery";

export const metadata: Metadata = {
  title: "Project Gallery & Design Showcase",
  description:
    "Explore TV background walls, fluted wall designs, UV marble walls, bedroom feature walls, 3D walls, office interiors, and false ceiling concepts by Wallnexa.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Project Gallery" }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Portfolio &amp; Visual Concepts
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Wall &amp; Ceiling Transformation Showcase
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Filter by space or material combination to explore how Laxmi
          Interior&apos;s panels and ceiling materials come together in finished
          interiors executed by Wallnexa.
        </p>
      </div>

      <div className="mt-6 mb-10 flex items-start gap-2.5 border border-muted-gold/40 bg-soft-beige/45 p-4 text-xs leading-relaxed text-charcoal">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
        <span>
          <strong>Showcase Note:</strong> Entries marked &ldquo;Design
          Concept&rdquo; illustrate genuine material combinations and
          before/after transformation workflows. Business-supplied site
          photographs can be added directly in{" "}
          <code className="bg-white/80 px-1 py-0.5">src/data/projects.ts</code>.
        </span>
      </div>

      <ProjectGallery />

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-charcoal/10 bg-soft-beige/40 p-8">
        <div>
          <h2 className="text-xl font-bold text-charcoal">
            Want a Similar Transformation for Your Space?
          </h2>
          <p className="mt-1 text-sm text-charcoal/75">
            Share a photo of your current wall or ceiling for a tailored
            consultation.
          </p>
        </div>
        <Link
          href="/quote"
          className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
        >
          Request a Free Consultation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
