import { BUSINESS_CONFIG } from "@/config/business";
import type { ServiceItem } from "@/data/services";
import type { ProductItem } from "@/data/products";
import type { BlogPost } from "@/data/blog";

export function buildOrganizationJsonLd() {
  const sameAs = [
    BUSINESS_CONFIG.social.instagram,
    BUSINESS_CONFIG.social.facebook,
    BUSINESS_CONFIG.social.youtube,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS_CONFIG.fullBrandName,
    alternateName: BUSINESS_CONFIG.brandName,
    url: BUSINESS_CONFIG.siteUrl,
    description: BUSINESS_CONFIG.philosophy,
    parentOrganization: {
      "@type": "Organization",
      name: BUSINESS_CONFIG.materialPartnerName,
    },
    areaServed: {
      "@type": "State",
      name: BUSINESS_CONFIG.originState,
      containedInPlace: {
        "@type": "Country",
        name: BUSINESS_CONFIG.country,
      },
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildLocalBusinessJsonLdIfVerified() {
  if (!BUSINESS_CONFIG.contact.isVerifiedLocalBusiness) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: BUSINESS_CONFIG.fullBrandName,
    url: BUSINESS_CONFIG.siteUrl,
    telephone: BUSINESS_CONFIG.contact.phoneRaw,
    email: BUSINESS_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.contact.addressLine,
      addressLocality: BUSINESS_CONFIG.originCity,
      addressRegion: BUSINESS_CONFIG.originState,
      postalCode: BUSINESS_CONFIG.contact.postalCode,
      addressCountry: "IN",
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BUSINESS_CONFIG.fullBrandName,
    url: BUSINESS_CONFIG.siteUrl,
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BUSINESS_CONFIG.siteUrl}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDescription,
    serviceType: service.categoryLabel,
    provider: {
      "@type": "Organization",
      name: BUSINESS_CONFIG.fullBrandName,
      url: BUSINESS_CONFIG.siteUrl,
    },
    areaServed: {
      "@type": "State",
      name: BUSINESS_CONFIG.originState,
    },
    url: `${BUSINESS_CONFIG.siteUrl}/services/${service.slug}`,
  };
}

export function buildProductJsonLd(product: ProductItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.materialDescription,
    category: product.categoryLabel,
    brand: {
      "@type": "Brand",
      name: BUSINESS_CONFIG.materialPartnerName,
    },
    image: `${BUSINESS_CONFIG.siteUrl}${product.image}`,
    url: `${BUSINESS_CONFIG.siteUrl}/products/${product.slug}`,
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS_CONFIG.fullBrandName,
      url: BUSINESS_CONFIG.siteUrl,
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: `${BUSINESS_CONFIG.siteUrl}${post.featuredImage}`,
    mainEntityOfPage: `${BUSINESS_CONFIG.siteUrl}/blog/${post.slug}`,
  };
}

export function buildFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
