import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/lib/schema";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.seoTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.featuredImage, alt: post.featuredImageAlt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedServices = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const faqSchema = post.faqs ? buildFaqJsonLd(post.faqs) : null;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog & Guides", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={buildArticleJsonLd(post)} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Blog & Guides", href: "/blog" },
            { label: post.title },
          ]}
        />

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
          {post.category}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-xs text-charcoal/60">
          By {post.author} · Published {post.publishedAt} · Updated{" "}
          {post.updatedAt} · {post.readTime}
        </p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-charcoal/10 bg-light-grey">
          <Image
            src={post.featuredImage}
            alt={post.featuredImageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-8">
          <p className="text-base leading-relaxed text-charcoal/85">
            {post.excerpt}
          </p>

          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-charcoal">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-sm leading-relaxed text-charcoal/80 sm:text-base"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {post.faqs && post.faqs.length > 0 && (
          <div className="mt-12 border-t border-charcoal/10 pt-10">
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={post.faqs} />
          </div>
        )}

        {relatedServices.length > 0 && (
          <div className="mt-12 border border-charcoal/10 bg-soft-beige/40 p-6">
            <h2 className="text-lg font-bold text-charcoal">
              Related Wallnexa Services
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="inline-flex items-center gap-1.5 border border-charcoal/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-muted-gold"
                >
                  {srv.title}
                  <ArrowRight className="h-3.5 w-3.5 text-muted-gold" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
