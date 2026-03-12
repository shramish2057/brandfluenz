"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";

const collaborationOptions = [
  "UGC Content für Ads",
  "Influencer Kooperation",
  "Kombination aus beidem",
  "Noch nicht sicher",
];

export default function BrandForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    website: "",
    collaboration_type: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const { error } = await getSupabase().from("brand_interest").insert({
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      website: form.website.trim() || null,
      collaboration_type: form.collaboration_type || null,
    });

    if (error) {
      setErrorMsg("Etwas ist schiefgelaufen. Bitte versuche es erneut.");
      setStatus("error");
      return;
    }

    setStatus("success");
  }

  if (status === "success") {
    return (
      <section id="brand-contact" className="py-20 md:py-24">
        <div className="max-w-[580px] mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-[clamp(1.125rem,1.5vw+0.5rem,1.375rem)] font-medium text-ink">
            Danke für dein Interesse.
          </p>
          <p className="text-base text-ink-muted mt-2">
            Wir melden uns in Kürze bei dir.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="brand-contact" className="relative py-20 md:py-24">
      {/* Subtle top accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-accent/30" />

      <div className="max-w-[580px] mx-auto px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
          Für Brands
        </p>
        <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight text-ink mb-4">
          Du vertrittst eine Marke oder Agentur?
        </h2>
        <p className="text-base text-ink-muted mb-10 leading-relaxed">
          Wir bauen gerade das Creator-Netzwerk auf, das du für den deutschen
          Markt brauchst. Lass uns sprechen, bevor der Marktplatz offiziell
          startet.
        </p>

        <form onSubmit={handleSubmit} className="text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <input
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Name"
              required
              className="px-4 py-3.5 text-sm border-[1.5px] border-border rounded focus:border-ink outline-none transition-colors placeholder:text-ink-faint shadow-sm"
            />
            <input
              type="text"
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              placeholder="Unternehmen"
              required
              className="px-4 py-3.5 text-sm border-[1.5px] border-border rounded focus:border-ink outline-none transition-colors placeholder:text-ink-faint shadow-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="Geschäftliche E-Mail"
              required
              className="px-4 py-3.5 text-sm border-[1.5px] border-border rounded focus:border-ink outline-none transition-colors placeholder:text-ink-faint shadow-sm"
            />
            <input
              type="url"
              value={form.website}
              onChange={(e) => update("website", e.target.value)}
              placeholder="Website oder Produktlink"
              className="px-4 py-3.5 text-sm border-[1.5px] border-border rounded focus:border-ink outline-none transition-colors placeholder:text-ink-faint shadow-sm"
            />
          </div>

          <select
            value={form.collaboration_type}
            onChange={(e) => update("collaboration_type", e.target.value)}
            className="w-full px-4 py-3.5 text-sm border-[1.5px] border-border rounded focus:border-ink outline-none transition-colors text-ink-faint mb-4 bg-white appearance-none shadow-sm"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 1rem center",
            }}
          >
            <option value="" disabled>
              Art der Zusammenarbeit
            </option>
            {collaborationOptions.map((opt) => (
              <option key={opt} value={opt} className="text-ink">
                {opt}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full px-7 py-3.5 text-sm font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-all disabled:opacity-60 shadow-sm hover:shadow-md hover:shadow-accent/20"
          >
            {status === "loading"
              ? "Wird gesendet..."
              : "Interesse als Marke anmelden"}
          </button>

          {status === "error" && (
            <p className="text-sm text-accent-dark mt-3 text-center">
              {errorMsg}
            </p>
          )}

          <p className="text-[0.8125rem] text-ink-faint mt-3 text-center">
            Unverbindlich. Wir melden uns persönlich.
          </p>
        </form>
      </div>
    </section>
  );
}
