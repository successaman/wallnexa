"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/business";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Wallnexa on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-charcoal px-4 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white shadow-lg ring-1 ring-muted-gold/50 transition-transform hover:scale-105 hover:bg-muted-gold hover:text-charcoal"
    >
      <MessageCircle className="h-4 w-4 text-muted-gold group-hover:text-charcoal" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
