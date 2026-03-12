const steps = [
  {
    num: "01",
    title: "Warteliste beitreten",
    text: "Trag dich mit deiner E-Mail ein und sichere dir deinen Platz. Kein Commitment, kein Risiko.",
  },
  {
    num: "02",
    title: "Frühen Zugang erhalten",
    text: "Sobald wir starten, bekommst du als eine der ersten Personen Zugang zur Plattform.",
  },
  {
    num: "03",
    title: "Profil einrichten",
    text: "Erzähl uns, wer du bist: deine Nische, deine Plattformen, dein Stil. In wenigen Minuten erledigt.",
  },
  {
    num: "04",
    title: "Portfolio hochladen",
    text: "Zeig deine besten Arbeiten. Dein Portfolio ist dein Aushängeschild für Marken.",
  },
  {
    num: "05",
    title: "Für Kampagnen sichtbar werden",
    text: "Marken sehen dein Profil und können dich für passende Kampagnen auswählen. Ohne dass du dich bewerben musst.",
  },
  {
    num: "06",
    title: "Zusammenarbeiten und verdienen",
    text: "Erhalte Angebote, arbeite mit Marken direkt über die Plattform und werde fair bezahlt.",
  },
];

export default function HowItWorks() {
  return (
    <section id="so-funktionierts" className="relative py-20 md:py-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
          So funktioniert&apos;s
        </p>
        <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight text-ink mb-16 max-w-[680px]">
          In sechs Schritten zur
          <br />
          ersten Kooperation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
          {steps.map((s, i) => (
            <div
              key={s.num}
              className={`group flex gap-5 items-start py-7 ${
                i < steps.length - 1 ? "border-b border-border" : ""
              } ${i < 2 ? "md:border-b md:border-border" : ""}`}
            >
              <span className="font-serif text-[2rem] leading-none text-accent/30 shrink-0 w-10 transition-colors group-hover:text-accent">
                {s.num}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink mb-1">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {s.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
