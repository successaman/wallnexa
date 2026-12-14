/**
 * Centralized Business & Brand Configuration for Wallnexa by Laxmi Interior.
 *
 * IMPORTANT: Update the placeholder fields below (or set corresponding
 * NEXT_PUBLIC_* environment variables) with verified business details before
 * production launch. Do not invent unverified phone numbers, street addresses,
 * GST numbers, ratings, or coordinates.
 */

export const BUSINESS_CONFIG = {
  brandName: "Wallnexa",
  materialPartnerName: "Laxmi Interior",
  fullBrandName: "Wallnexa by Laxmi Interior",
  tagline: "Transforming Walls. Redefining Spaces.",
  secondaryTagline: "Modern Surfaces. Beautiful Spaces.",
  footerSummary:
    "Modern Wall and Ceiling Solutions for Residential and Commercial Spaces.",
  philosophy:
    "Transform ordinary walls and ceilings into extraordinary spaces using modern materials, thoughtful designs and professional installation.",
  brandPromise:
    "We help customers move from selecting the right material to achieving the finished interior look.",

  // Primary Business Origin
  originCity: "Hazaribagh",
  originState: "Jharkhand",
  country: "India",

  // Configurable Contact Details
  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || "+91 90607 16160",
    phoneRaw: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+919060716160",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919060716160",
    whatsappPrefillMessage:
      "Hello Wallnexa, I am interested in your interior wall and ceiling solutions. Please share the details.",
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "mail@wallnexa.in",
    secondaryEmail:
      process.env.NEXT_PUBLIC_BUSINESS_SECONDARY_EMAIL ||
      "mailwallnexaindia@gmail.com",
    addressLine:
      process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
      "Ground Floor, Sublime Tower, Near Indrapuri Chowk, Hazaribagh, Jharkhand, 825301",
    postalCode: "825301",
    businessHours:
      process.env.NEXT_PUBLIC_BUSINESS_HOURS ||
      "9:00 AM – 7:30 PM, Everyday",
    isVerifiedLocalBusiness: true,
  },

  // Social Profiles
  social: {
    instagram:
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ||
      "https://instagram.com/wallnexainsta",
    facebook:
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ||
      "https://facebook.com/wallnexabook",
    youtube:
      process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ||
      "https://youtube.com/@wallnexatube",
  },

  // Site URL for canonicals, sitemap, and Open Graph
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://thewallnexa.in"
  ).replace(/\/$/, ""),
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || BUSINESS_CONFIG.contact.whatsappPrefillMessage
  );
  const digits = BUSINESS_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${message}`;
  }
  return `https://wa.me/?text=${message}`;
}

export function getPhoneHref(): string | null {
  const digits = BUSINESS_CONFIG.contact.phoneRaw.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}
