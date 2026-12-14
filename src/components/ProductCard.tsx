import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductItem } from "@/data/products";

export function ProductCard({ product }: { product: ProductItem }) {
  return (
    <article className="group flex flex-col overflow-hidden border border-charcoal/10 bg-white transition-all duration-300 hover:border-muted-gold/60 hover:shadow-md">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-warm-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
          {product.categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-gold">
          Material by {product.suppliedBy}
        </p>
        <h3 className="mt-1 text-lg font-bold text-charcoal">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-muted-gold transition-colors"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-charcoal/10 pt-4 mt-5">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-muted-gold"
          >
            Material Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/services/${product.relatedServiceSlug}`}
            className="text-[11px] font-medium text-charcoal/65 underline underline-offset-4 hover:text-charcoal"
          >
            Installation Service
          </Link>
        </div>
      </div>
    </article>
  );
}
