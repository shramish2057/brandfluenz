import Logo from "./Logo";

export default function FinalCTA({
  onOpenModal,
}: {
  onOpenModal: () => void;
}) {
  return (
    <section className="relative bg-dark-bg text-dark-text py-24 md:py-32 text-center overflow-hidden">
      {/* Decorative gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/6 blur-[150px]"
      />

      <div className="relative max-w-[580px] mx-auto px-6">
        <div className="mb-10 flex justify-center">
          <Logo size="large" light />
        </div>

        <h2 className="font-serif text-[clamp(2.5rem,5vw+1rem,4.5rem)] leading-[1.08] tracking-tight text-dark-text mb-4">
          Bereit?
        </h2>
        <p className="text-[clamp(1.125rem,1.5vw+0.5rem,1.375rem)] leading-relaxed text-dark-muted mb-10 max-w-[480px] mx-auto">
          Brandfluenz startet bald. Ob Creator oder Brand: Jetzt ist der
          richtige Zeitpunkt.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onOpenModal}
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
          >
            Als Creator beitreten
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <a
            href="#brand-contact"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold border-[1.5px] border-white/40 text-dark-text rounded hover:border-white hover:bg-white/10 transition-colors"
          >
            Als Brand starten
          </a>
        </div>
      </div>
    </section>
  );
}
