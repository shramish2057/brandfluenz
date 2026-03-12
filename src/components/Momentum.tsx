const stats = [
  {
    label: "Gründungs-Creator",
    detail: "Erste Profile werden bereits aufgebaut",
  },
  {
    label: "Frühes Onboarding",
    detail: "Ausgewählte Creator erhalten bereits Zugang",
  },
  {
    label: "Launch 2026",
    detail: "Marktplatz-Start für Creator und Brands",
  },
];

export default function Momentum({
  onOpenModal,
}: {
  onOpenModal: () => void;
}) {
  return (
    <section className="relative bg-dark-bg text-dark-text py-20 md:py-28 overflow-hidden">
      {/* Decorative gradient orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px]"
      />

      <div className="relative max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
              Momentum
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight text-dark-text mb-6">
              Die erste Welle hat bereits begonnen.
            </h2>
            <p className="text-[clamp(1.125rem,1.5vw+0.5rem,1.375rem)] leading-relaxed text-dark-muted">
              Deutschsprachige Creator aus den Bereichen Lifestyle, Beauty, Food,
              Fitness und Tech haben sich bereits registriert. Das Onboarding der
              Gründungsgeneration läuft.
            </p>

            {/* Visual: animated dots suggesting activity */}
            <div className="mt-8 flex items-center gap-3">
              <span className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-accent/60 animate-pulse [animation-delay:200ms]" />
                <span className="w-2 h-2 rounded-full bg-accent/30 animate-pulse [animation-delay:400ms]" />
              </span>
              <span className="text-sm text-dark-muted">
                Anmeldungen kommen herein
              </span>
            </div>

            {/* Urgency CTA */}
            <button
              onClick={onOpenModal}
              className="group inline-flex items-center gap-2 mt-8 px-6 py-2.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-semibold hover:bg-accent/20 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Warte nicht zu lange — Plätze füllen sich
              <svg
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-0">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-7 ${
                  i < stats.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                <span className="block font-semibold text-lg text-dark-text mb-1">
                  {s.label}
                </span>
                <span className="text-sm text-dark-muted">{s.detail}</span>
              </div>
            ))}

            {/* Urgency bar at bottom of stats */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-dark-muted">Early-Access-Kapazität</span>
                <span className="font-semibold text-accent">Füllt sich</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-gradient-to-r from-accent to-accent/70 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
