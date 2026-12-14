"use client";

import { useState } from "react";
import { SERVICES, type ServiceCategorySlug } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";

type FilterValue =
  | "all"
  | ServiceCategorySlug
  | "commercial"
  | "residential";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Services" },
  { value: "wall-panels", label: "Wall Panels" },
  { value: "decorative-wall-solutions", label: "Decorative Wall Solutions" },
  { value: "ceiling-solutions", label: "Ceiling Solutions" },
  { value: "commercial", label: "Commercial Interiors" },
  { value: "residential", label: "Residential Interiors" },
];

export function ServiceCatalog({
  initialFilter = "all",
  limit,
}: {
  initialFilter?: FilterValue;
  limit?: number;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>(initialFilter);

  const filtered = SERVICES.filter((service) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "commercial" || activeFilter === "residential") {
      return service.audienceTags.includes(activeFilter);
    }
    return service.category === activeFilter;
  });

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Service category filters"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                isActive
                  ? "bg-charcoal text-warm-white"
                  : "border border-charcoal/15 bg-white text-charcoal/75 hover:border-charcoal hover:text-charcoal"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Responsive 3 / 2 / 1 Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
