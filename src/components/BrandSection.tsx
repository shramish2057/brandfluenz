const points = [
  {
    title: "Kuratierte Creator-Basis",
    text: "Kein endloses Scrollen durch irrelevante Profile. Finde Creator, die zu deiner Marke und deiner Zielgruppe passen.",
  },
  {
    title: "Fokus auf den DACH-Raum",
    text: "Deutschsprachig, kulturell relevant, lokal verankert. Creator, die wissen, wie der deutsche Markt tickt.",
  },
  {
    title: "Echte Zusammenarbeit",
    text: "Brandfluenz ist kein Verzeichnis. Kampagnenmanagement, Kommunikation und Bezahlung laufen über die Plattform.",
  },
];

export default function BrandSection() {
  return (
    <section id="fuer-brands" className="relative bg-surface-alt py-20 md:py-28">
      {/* Decorative corner accent */}
      <div aria-hidden="true" className="absolute top-12 right-12 hidden lg:block">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <path d="M0 0h64v2H2v62H0V0z" fill="var(--color-accent)" opacity="0.15" />
        </svg>
      </div>

      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
              Für Marken und Agenturen
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight text-ink mb-6 max-w-[480px]">
              Der Zugang zu Deutschlands Creator-Szene.
            </h2>
            <p className="text-base leading-relaxed text-ink-muted mb-4">
              Brandfluenz baut gerade den größten kuratierten Pool
              deutschsprachiger UGC-Creator und Influencer auf. Keine
              Massenplattform, kein internationales Chaos. Sondern gezielte
              Zusammenarbeit mit Creatorn, die den deutschen Markt verstehen.
            </p>
            <p className="text-base leading-relaxed text-ink-muted mb-8">
              Wer jetzt früh dazukommt, sichert sich Zugang zu einer wachsenden
              Community, bevor der Marktplatz offiziell startet.
            </p>
            <a
              href="#brand-contact"
              className="group inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
            >
              Frühzeitig Zugang sichern
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="flex flex-col gap-0">
            {points.map((p, i) => (
              <div
                key={p.title}
                className={`group py-7 ${
                  i < points.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <h3 className="text-base font-semibold text-ink mb-2 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 transition-transform group-hover:scale-150" />
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted pl-[18px]">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
