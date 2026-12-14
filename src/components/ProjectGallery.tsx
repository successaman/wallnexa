"use client";

import Image from "next/image";
import { useState } from "react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategorySlug,
} from "@/data/projects";

export function ProjectGallery({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | ProjectCategorySlug
  >("all");

  const filtered =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Category Filter Buttons */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
            activeCategory === "all"
              ? "bg-charcoal text-warm-white"
              : "border border-charcoal/15 bg-white text-charcoal/75 hover:border-charcoal"
          }`}
        >
          All Categories
        </button>
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setActiveCategory(cat.slug)}
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeCategory === cat.slug
                ? "bg-charcoal text-warm-white"
                : "border border-charcoal/15 bg-white text-charcoal/75 hover:border-charcoal"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayed.map((project) => (
          <article
            key={project.id}
            className="flex flex-col overflow-hidden border border-charcoal/10 bg-white"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 bg-charcoal/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-white">
                {project.categoryLabel}
              </span>
              {project.isConceptShowcase && (
                <span className="absolute right-3 top-3 bg-warm-white/95 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-charcoal">
                  Design Concept
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-gold">
                {project.location}
              </p>
              <h3 className="mt-1 text-base font-bold text-charcoal">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                {project.description}
              </p>

              {/* Before / After Summary */}
              <div className="mt-4 space-y-1.5 border-t border-charcoal/10 pt-3 text-xs text-charcoal/75">
                <p>
                  <span className="font-semibold text-charcoal">Before:</span>{" "}
                  {project.beforeSummary}
                </p>
                <p>
                  <span className="font-semibold text-charcoal">After:</span>{" "}
                  {project.afterSummary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {project.materialsUsed.map((mat) => (
                  <span
                    key={mat}
                    className="bg-soft-beige/60 px-2.5 py-1 text-[11px] font-medium text-charcoal"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
