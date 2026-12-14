"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function ProductsFilterGrid() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
            activeCategory === "all"
              ? "bg-charcoal text-warm-white"
              : "border border-charcoal/15 bg-white text-charcoal/75 hover:border-charcoal"
          }`}
        >
          All Products
        </Link>
        {PRODUCT_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeCategory === cat.slug
                ? "bg-charcoal text-warm-white"
                : "border border-charcoal/15 bg-white text-charcoal/75 hover:border-charcoal"
            }`}
          >
            {cat.label}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}
