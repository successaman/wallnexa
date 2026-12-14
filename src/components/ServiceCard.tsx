import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group flex flex-col overflow-hidden border border-charcoal/10 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-muted-gold/60 hover:shadow-md">
      <Link
        href={`/services/${service.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey"
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-charcoal/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-white">
          {service.categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-charcoal">
          <Link
            href={`/services/${service.slug}`}
            className="hover:text-muted-gold transition-colors"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
          {service.shortDescription}
        </p>

        {/* Key Applications */}
        <div className="mt-4 border-t border-charcoal/10 pt-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
            Applications
          </p>
          <p className="mt-1 text-xs text-charcoal/80">
            {service.applications.slice(0, 4).join(" · ")}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:text-muted-gold"
          >
            Explore Service
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/quote?service=${encodeURIComponent(service.title)}`}
            className="border border-charcoal/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-warm-white"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
