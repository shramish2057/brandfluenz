const values = [
  {
    num: "01",
    title: "Bezahlte Kooperationen statt Hoffnung",
    text: "Keine endlosen DMs, keine unbezahlten Testprojekte. Brandfluenz bringt dich direkt mit Marken zusammen, die für guten Content bezahlen. Du entscheidest, was du annimmst.",
  },
  {
    num: "02",
    title: "Dein Profil, deine Regeln",
    text: "Zeige dein Portfolio, deine Nischen und deine Plattformen. Marken finden dich auf Basis dessen, was du wirklich kannst. Kein Algorithmus, kein Zufall.",
  },
  {
    num: "03",
    title: "Früh dabei, lange profitieren",
    text: "Wer jetzt beitritt, gehört zur ersten Generation auf Brandfluenz. Das bedeutet: bessere Sichtbarkeit, direkter Zugang zu Kampagnen und den Vorteil, von Anfang an dabei zu sein.",
  },
];

export default function CreatorValue() {
  return (
    <section id="fuer-creators" className="relative bg-surface-alt py-20 md:py-28">
      {/* Top border accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-accent/40" />

      <div className="max-w-[1140px] mx-auto px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
          Für Creators
        </p>
        <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight text-ink mb-16 max-w-[680px]">
          Warum Brandfluenz?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {values.map((v) => (
            <div key={v.num} className="group relative">
              <span className="block font-serif text-5xl text-accent/10 mb-4 transition-colors group-hover:text-accent/20">
                {v.num}
              </span>
              <h3 className="text-base font-semibold text-ink mb-3">
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
