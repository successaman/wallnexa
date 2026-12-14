import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import {
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppUrl,
} from "@/config/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Wallnexa by Laxmi Interior in Hazaribagh, Jharkhand for wall panels, ceiling solutions, material enquiries, and installation consultations.",
};

export default function ContactPage() {
  const phoneHref = getPhoneHref();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-gold">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-bold text-charcoal sm:text-4xl">
            Contact {BUSINESS_CONFIG.fullBrandName}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
            Reach out for material availability from Laxmi Interior or wall
            and ceiling installation consultations with Wallnexa.
          </p>

          <div className="mt-8 space-y-5 border border-charcoal/10 bg-white p-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-gold" />
              <div>
                <p className="font-semibold text-charcoal">
                  Primary Origin Location
                </p>
                <p className="mt-1 text-charcoal/75">
                  {BUSINESS_CONFIG.contact.addressLine}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-muted-gold" />
              <div>
                <p className="font-semibold text-charcoal">Phone</p>
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="mt-1 block text-charcoal/75 hover:text-charcoal"
                  >
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </a>
                ) : (
                  <p className="mt-1 text-charcoal/75">
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-muted-gold" />
              <div>
                <p className="font-semibold text-charcoal">Email</p>
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                  className="mt-1 block text-charcoal/75 hover:text-charcoal"
                >
                  {BUSINESS_CONFIG.contact.email}
                </a>
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.secondaryEmail}`}
                  className="mt-0.5 block text-xs text-charcoal/65 hover:text-charcoal"
                >
                  {BUSINESS_CONFIG.contact.secondaryEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-muted-gold" />
              <div>
                <p className="font-semibold text-charcoal">Business Hours</p>
                <p className="mt-1 text-charcoal/75">
                  {BUSINESS_CONFIG.contact.businessHours}
                </p>
              </div>
            </div>

            <div className="border-t border-charcoal/10 pt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                Follow Wallnexa
              </p>
              <div className="mt-2 flex flex-wrap gap-4 text-xs font-medium text-charcoal">
                <a
                  href={BUSINESS_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-muted-gold"
                >
                  Instagram (@wallnexainsta)
                </a>
                <a
                  href={BUSINESS_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-muted-gold"
                >
                  YouTube (@wallnexatube)
                </a>
                <a
                  href={BUSINESS_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-muted-gold"
                >
                  Facebook (@wallnexabook)
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="mb-4 text-xl font-bold text-charcoal">
            Send an Enquiry
          </h2>
          <Suspense
            fallback={
              <div className="border border-charcoal/10 bg-white p-8 text-sm text-charcoal/60">
                Loading enquiry form...
              </div>
            }
          >
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
