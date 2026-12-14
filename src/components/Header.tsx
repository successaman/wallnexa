"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG, getWhatsAppUrl } from "@/config/business";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-warm-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex flex-col leading-none group"
          onClick={() => setDrawerOpen(false)}
        >
          <span className="text-xl font-bold tracking-[0.12em] text-charcoal uppercase">
            {BUSINESS_CONFIG.brandName}
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.16em] text-muted-gold uppercase">
            by {BUSINESS_CONFIG.materialPartnerName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-charcoal underline decoration-muted-gold decoration-2 underline-offset-8"
                    : "text-charcoal/70 hover:text-charcoal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-warm-white transition-colors hover:bg-muted-gold"
          >
            Get Free Consultation
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center border border-charcoal/15 p-2 text-charcoal lg:hidden"
        >
          {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="border-t border-charcoal/10 bg-warm-white lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col divide-y divide-charcoal/10 px-4 py-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`py-3.5 text-sm font-medium ${
                    isActive ? "text-charcoal font-semibold" : "text-charcoal/75"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="flex flex-col gap-2.5 py-4">
              <Link
                href="/quote"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-center gap-2 bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white"
              >
                Get Free Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-charcoal/20 bg-soft-beige/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal"
              >
                <MessageCircle className="h-4 w-4 text-muted-gold" />
                Chat on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
