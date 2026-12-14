import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppUrl,
} from "@/config/business";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Blog & Guides", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "PVC Panels", href: "/services/pvc-wall-panel-installation" },
  { label: "WPC Panels", href: "/services/wpc-wall-panel-installation" },
  { label: "Fluted Panels", href: "/services/fluted-panel-installation" },
  { label: "UV Marble Sheets", href: "/services/uv-marble-sheet-installation" },
  { label: "3D Wall Panels", href: "/services/3d-wall-panel-installation" },
  { label: "False Ceilings", href: "/ceiling-solutions" },
  { label: "Gypsum Ceilings", href: "/services/gypsum-false-ceiling" },
  { label: "POP Ceilings", href: "/services/pop-false-ceiling" },
  { label: "Artificial Grass", href: "/services/artificial-grass-wall-installation" },
  { label: "Decorative Wall Solutions", href: "/services/decorative-feature-wall-design" },
];

const LOCATION_LINKS = [
  { label: "Hazaribagh", href: "/locations/jharkhand/hazaribagh" },
  { label: "Ranchi", href: "/locations/jharkhand/ranchi" },
  { label: "Dhanbad", href: "/locations/jharkhand/dhanbad" },
  { label: "Bokaro", href: "/locations/jharkhand/bokaro" },
  { label: "Koderma", href: "/locations/jharkhand/koderma" },
  { label: "Jamshedpur", href: "/locations/jharkhand/jamshedpur" },
  { label: "All Jharkhand Districts", href: "/locations/jharkhand" },
  { label: "India Expansion", href: "/locations/india" },
];

export function Footer() {
  const phoneHref = getPhoneHref();

  return (
    <footer className="border-t border-charcoal/10 bg-charcoal text-warm-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <p className="text-lg font-bold tracking-[0.12em] uppercase">
              {BUSINESS_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.14em] text-muted-gold uppercase">
              By {BUSINESS_CONFIG.materialPartnerName}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-warm-white/75">
              {BUSINESS_CONFIG.footerSummary}
            </p>
            <div className="mt-5 rounded border border-warm-white/15 bg-warm-white/5 p-3.5 text-xs text-warm-white/80">
              <p>
                <span className="font-semibold text-muted-gold">Laxmi Interior:</span>{" "}
                Products, Materials &amp; Decorative Surfaces
              </p>
              <p className="mt-1">
                <span className="font-semibold text-muted-gold">Wallnexa:</span>{" "}
                Design Solutions, Installation &amp; Execution
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-warm-white/75">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-warm-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-gold">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-warm-white/75">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-warm-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-gold">
              Locations &amp; Contact
            </h3>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-warm-white/75">
              {LOCATION_LINKS.map((loc) => (
                <Link
                  key={loc.href}
                  href={loc.href}
                  className="underline decoration-warm-white/20 underline-offset-4 hover:text-warm-white hover:decoration-muted-gold"
                >
                  {loc.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 space-y-3 text-xs text-warm-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                <span>{BUSINESS_CONFIG.contact.addressLine}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-muted-gold" />
                {phoneHref ? (
                  <a href={phoneHref} className="hover:text-warm-white">
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </a>
                ) : (
                  <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                    className="block hover:text-warm-white"
                  >
                    {BUSINESS_CONFIG.contact.email}
                  </a>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.contact.secondaryEmail}`}
                    className="block text-warm-white/65 hover:text-warm-white"
                  >
                    {BUSINESS_CONFIG.contact.secondaryEmail}
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1 text-[11px] uppercase tracking-wider text-warm-white/70">
                <a
                  href={BUSINESS_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-muted-gold"
                >
                  Instagram
                </a>
                <a
                  href={BUSINESS_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-muted-gold"
                >
                  YouTube
                </a>
                <a
                  href={BUSINESS_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-muted-gold"
                >
                  Facebook
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-muted-gold/50 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-warm-white transition-colors hover:bg-muted-gold hover:text-charcoal"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-warm-white/10 pt-6 text-xs text-warm-white/60 sm:flex-row sm:items-center">
          <p>
            © 2026 {BUSINESS_CONFIG.fullBrandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-warm-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-warm-white">
              Terms and Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-warm-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
