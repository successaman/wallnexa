import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Blog & Interior Design Guides",
  description:
    "Educational guides on fluted wall panels, PVC vs WPC panels, UV marble sheets, false ceilings, and interior wall transformations in Jharkhand and India.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Blog & Guides" }]} />

      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          Interior Knowledge Hub
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          Wall Panel &amp; Ceiling Design Guides
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75">
          Practical comparisons, installation insights, and design ideas to help
          homeowners, builders, and businesses choose the right surfaces.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden border border-charcoal/10 bg-white transition-all hover:border-muted-gold/60"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-light-grey"
            >
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 bg-charcoal/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-warm-white">
                {post.category}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11px] font-medium text-charcoal/55">
                {post.publishedAt} · {post.readTime}
              </p>
              <h2 className="mt-2 text-lg font-bold text-charcoal">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-muted-gold transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-muted-gold"
              >
                Read Guide
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
