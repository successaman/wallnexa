import type { Metadata } from "next";
import "./globals.css";
import { BUSINESS_CONFIG } from "@/config/business";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  buildLocalBusinessJsonLdIfVerified,
} from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: `${BUSINESS_CONFIG.fullBrandName} | Modern Wall Panels & Ceiling Solutions in Jharkhand`,
    template: `%s | ${BUSINESS_CONFIG.brandName}`,
  },
  description:
    "Wallnexa by Laxmi Interior delivers modern decorative wall panels, fluted panels, UV marble sheets, false ceilings, and professional installation across Hazaribagh and Jharkhand.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_CONFIG.fullBrandName,
    title: `${BUSINESS_CONFIG.fullBrandName} | Transforming Walls. Redefining Spaces.`,
    description:
      "Modern wall panels, decorative surfaces, and false ceiling installation solutions powered by Laxmi Interior's product portfolio.",
    images: [
      {
        url: "/images/hero-fluted-living.jpg",
        width: 1200,
        height: 675,
        alt: "Wallnexa by Laxmi Interior modern fluted wall and ceiling design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_CONFIG.fullBrandName} | Transforming Walls. Redefining Spaces.`,
    description:
      "Modern wall panels, decorative surfaces, and false ceiling installation across Jharkhand.",
    images: ["/images/hero-fluted-living.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusiness = buildLocalBusinessJsonLdIfVerified();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-warm-white text-charcoal">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd()} />
        {localBusiness && <JsonLd data={localBusiness} />}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
