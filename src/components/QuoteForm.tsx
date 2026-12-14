"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Upload, AlertCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { JHARKHAND_LOCATIONS } from "@/data/locations";
import { getWhatsAppUrl } from "@/config/business";

export function QuoteForm({
  defaultService = "",
  defaultLocation = "",
}: {
  defaultService?: string;
  defaultLocation?: string;
}) {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState(defaultLocation);
  const [propertyType, setPropertyType] = useState("Residential Home");
  const [service, setService] = useState(defaultService);

  useEffect(() => {
    const paramService = searchParams.get("service");
    const paramLocation = searchParams.get("location");
    if (paramService) setService(paramService);
    if (paramLocation) setLocation(paramLocation);
  }, [searchParams]);
  const [area, setArea] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [requirements, setRequirements] = useState("");
  const [referencePhoto, setReferencePhoto] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("phone", phone.trim());
      formData.append("location", location.trim());
      formData.append("propertyType", propertyType);
      formData.append("service", service);
      formData.append("area", area.trim());
      formData.append("budgetRange", budgetRange);
      formData.append("requirements", requirements.trim());
      formData.append("website", honeypot);
      if (referencePhoto) {
        formData.append("referencePhoto", referencePhoto);
      }

      const res = await fetch("/enquiries.php", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to submit your enquiry. Please try again.");
        return;
      }

      setReferenceId(data.referenceId || "");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network error while submitting. Please try again or use WhatsApp.");
    }
  }

  if (status === "success") {
    const waSummary = `Hello Wallnexa, I submitted consultation request ${referenceId} for ${
      service || "wall/ceiling solutions"
    } in ${location || "Jharkhand"}. Name: ${name}, Phone: ${phone}.`;

    return (
      <div className="border border-muted-gold/40 bg-soft-beige/40 p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-muted-gold" />
          <div>
            <h3 className="text-xl font-bold text-charcoal">
              Consultation Request Received
            </h3>
            <p className="mt-2 text-sm text-charcoal/80">
              Thank you, <span className="font-semibold">{name}</span>. Your
              enquiry has been logged
              {referenceId ? ` (Ref: ${referenceId})` : ""}. Our team will
              review your space details and reach out shortly.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(waSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-warm-white hover:bg-muted-gold"
              >
                <MessageCircle className="h-4 w-4" />
                Share on WhatsApp Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setName("");
                  setPhone("");
                  setArea("");
                  setRequirements("");
                  setReferencePhoto(null);
                }}
                className="border border-charcoal/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-white"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-charcoal/10 bg-white p-6 sm:p-8"
      noValidate
    >
      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-300 bg-red-50 p-3.5 text-xs text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Customer Name *
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-location"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            City / District *
          </label>
          <select
            id="quote-location"
            name="location"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          >
            <option value="">Select city or district</option>
            {JHARKHAND_LOCATIONS.map((loc) => (
              <option key={loc.slug} value={loc.name}>
                {loc.name}
                {loc.type === "priority-city" ? " (East Singhbhum)" : ""}
              </option>
            ))}
            <option value="Other Location in India">
              Other Location in India
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-property"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Property Type *
          </label>
          <select
            id="quote-property"
            name="propertyType"
            required
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          >
            <option value="Residential Home">Residential Home / House</option>
            <option value="Apartment / Flat">Apartment / Flat</option>
            <option value="Office / Corporate">Office / Corporate</option>
            <option value="Retail Shop / Showroom">Retail Shop / Showroom</option>
            <option value="Hotel / Restaurant / Cafe">
              Hotel / Restaurant / Cafe
            </option>
            <option value="Educational Institution">
              Educational Institution
            </option>
            <option value="Builder / Contractor Project">
              Builder / Contractor Project
            </option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-service"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Required Service *
          </label>
          <select
            id="quote-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          >
            <option value="">Select required service</option>
            <option value="Complete Wall & Ceiling Package">
              Complete Wall &amp; Ceiling Package
            </option>
            <option value="Material Supply Only (Laxmi Interior)">
              Material Supply Only (Laxmi Interior)
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-area"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Approximate Wall / Ceiling Area *
          </label>
          <input
            id="quote-area"
            name="area"
            type="text"
            required
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. 120 sq. ft. or 12ft x 10ft"
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-budget"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Budget Range (Optional)
          </label>
          <select
            id="quote-budget"
            name="budgetRange"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
          >
            <option value="">Prefer to discuss during consultation</option>
            <option value="Practical / Budget-Friendly">
              Practical / Budget-Friendly
            </option>
            <option value="Mid-Range Feature Transformation">
              Mid-Range Feature Transformation
            </option>
            <option value="Full Room / Multi-Surface Package">
              Full Room / Multi-Surface Package
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-photo"
            className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
          >
            Reference Photograph (Optional)
          </label>
          <label
            htmlFor="quote-photo"
            className="mt-1.5 flex cursor-pointer items-center gap-2 border border-dashed border-charcoal/30 bg-warm-white px-3.5 py-2.5 text-xs text-charcoal/75 hover:border-charcoal"
          >
            <Upload className="h-4 w-4 text-muted-gold" />
            <span className="truncate">
              {referencePhoto
                ? referencePhoto.name
                : "Upload wall photo or design idea (JPG/PNG/WebP, max 4MB)"}
            </span>
          </label>
          <input
            id="quote-photo"
            name="referencePhoto"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setReferencePhoto(e.target.files?.[0] || null)}
            className="sr-only"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-requirements"
          className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
        >
          Additional Requirements
        </label>
        <textarea
          id="quote-requirements"
          name="requirements"
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us about your room, preferred colours/textures, or timeline..."
          className="mt-1.5 w-full border border-charcoal/20 bg-warm-white px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-warm-white transition-colors hover:bg-muted-gold disabled:opacity-60"
      >
        {status === "submitting"
          ? "Submitting Request..."
          : "Request a Free Consultation"}
      </button>
    </form>
  );
}
