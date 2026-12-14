import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-gold">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
        Explore our wall panel and ceiling installation services, product
        catalogue from Laxmi Interior, or Jharkhand service areas.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/services"
          className="border border-charcoal/25 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-charcoal"
        >
          Browse Services
        </Link>
      </div>
    </div>
  );
}
