"use client";

export default function CreatorWaitlist({
  onOpenModal,
}: {
  onOpenModal: () => void;
}) {
  return (
    <section id="waitlist" className="relative bg-accent-light py-20 md:py-24 overflow-hidden">
      {/* Decorative elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[100px] -translate-y-1/2 translate-x-1/3"
      />

      <div className="relative max-w-[580px] mx-auto px-6 text-center">
        {/* Urgency indicator */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/60 border border-accent/15">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-medium text-ink-muted">
            Plätze füllen sich
          </span>
        </div>

        <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight text-ink mb-4">
          Sei von Anfang an dabei.
        </h2>
        <p className="text-base text-ink-muted mb-10">
          Die ersten Plätze für Gründungs-Creator füllen sich. Trag dich jetzt
          ein und gehöre zu den Ersten, die Zugang erhalten.
        </p>

        <button
          onClick={onOpenModal}
          className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold bg-ink text-white rounded hover:bg-[#333] transition-all shadow-sm hover:shadow-md"
        >
          Jetzt Platz sichern
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </button>

        <p className="text-[0.8125rem] text-ink-faint mt-4">
          Kein Spam. Keine Weitergabe. Du erhältst nur relevante Updates zum
          Launch.
        </p>
      </div>
    </section>
  );
}
