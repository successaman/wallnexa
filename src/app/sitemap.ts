import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { JHARKHAND_LOCATIONS } from "@/data/locations";
import { BLOG_POSTS } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS_CONFIG.siteUrl;
  const now = new Date("2026-12-14");

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/wall-panels",
    "/ceiling-solutions",
    "/products",
    "/projects",
    "/residential",
    "/commercial",
    "/locations",
    "/locations/jharkhand",
    "/locations/india",
    "/contact",
    "/quote",
    "/blog",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const locationRoutes = JHARKHAND_LOCATIONS.map((l) => ({
    url: `${base}/locations/jharkhand/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: l.tier === 1 ? 0.85 : 0.7,
  }));

  const blogRoutes = BLOG_POSTS.map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: new Date(b.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...productRoutes,
    ...locationRoutes,
    ...blogRoutes,
  ];
}
