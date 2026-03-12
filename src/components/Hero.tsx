export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="relative pt-[calc(64px+5rem)] pb-20 md:pt-[calc(64px+7rem)] md:pb-28 overflow-hidden">
      {/* Large decorative background letter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
      >
        <span className="font-serif text-[28rem] md:text-[40rem] leading-none text-ink/[0.02] -translate-y-8">
          B
        </span>
      </div>

      {/* Accent line at top */}
      <div className="absolute top-[64px] left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-accent/30" />

      {/* Orange urgency circle + platform callout — right side */}
      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -translate-y-[55%] right-[10%] xl:right-[14%] 2xl:right-[18%]">
        <button onClick={onOpenModal} className="group block">
          <div className="relative w-[240px] h-[240px]">
            {/* Outer rotating dashed ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-[spin_25s_linear_infinite]"
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r="115"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                strokeDasharray="8 6"
                opacity="0.4"
              />
            </svg>

            {/* Main circle */}
            <div className="absolute inset-3 rounded-full bg-accent flex flex-col items-center justify-center text-white transition-transform duration-300 group-hover:scale-105 shadow-xl shadow-accent/25">
              {/* Cut / notch at top-right */}
              <div className="absolute -top-1 -right-1 w-14 h-14 bg-surface rounded-full" />

              {/* Pulsing dot in the notch */}
              <span className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-accent/30 animate-pulse" />

              {/* Text */}
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-white/70 mb-1">
                Warteliste
              </span>
              <span className="text-[1.1rem] font-bold leading-tight text-center px-5">
                Plätze sind
              </span>
              <span className="text-[1.1rem] font-bold leading-tight text-center px-5">
                begrenzt
              </span>
              <span className="mt-2 text-[0.65rem] font-medium text-white/80 tracking-wide">
                Jetzt Platz sichern →
              </span>
            </div>
          </div>
        </button>

        {/* Platform icons + influencer callout below the circle */}
        <div className="mt-8 flex flex-col items-center">
          {/* Social platform icons — brand colors */}
          <div className="flex items-center gap-4 mb-4">
            {/* Instagram */}
            <div className="w-10 h-10 rounded-full bg-surface-alt border border-border flex items-center justify-center hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFDC80" />
                    <stop offset="25%" stopColor="#F77737" />
                    <stop offset="50%" stopColor="#E1306C" />
                    <stop offset="75%" stopColor="#C13584" />
                    <stop offset="100%" stopColor="#833AB4" />
                  </linearGradient>
                </defs>
                <path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
            {/* TikTok */}
            <div className="w-10 h-10 rounded-full bg-surface-alt border border-border flex items-center justify-center hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48 6.3 6.3 0 001.86-4.49V8.74a8.26 8.26 0 004.84 1.55V6.84a4.84 4.84 0 01-1.12-.15z" fill="#010101" />
              </svg>
            </div>
            {/* YouTube */}
            <div className="w-10 h-10 rounded-full bg-surface-alt border border-border flex items-center justify-center hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#FF0000" />
              </svg>
            </div>
            {/* LinkedIn */}
            <div className="w-10 h-10 rounded-full bg-surface-alt border border-border flex items-center justify-center hover:scale-110 transition-transform">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="#0A66C2" />
              </svg>
            </div>
          </div>

          {/* Influencer callout text */}
          <p className="text-base font-semibold text-ink text-center leading-snug">
            Bist du Creator oder Influencer?
          </p>
          <p className="text-sm text-ink-muted text-center mt-1">
            Dann bist du hier genau richtig.
          </p>
        </div>
      </div>

      {/* Main content — shifted slightly left on large screens */}
      <div className="relative max-w-[760px] mx-auto lg:mr-auto lg:ml-[calc(50%-380px-60px)] px-6 text-center lg:text-left">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-border bg-white/80 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-medium text-ink-muted tracking-wide">
            Jetzt in der Early-Access-Phase
          </span>
        </div>

        <h1 className="font-serif text-[clamp(2.5rem,5vw+1rem,4.5rem)] leading-[1.08] tracking-tight text-ink mb-6">
          Dein Talent verdient
          <br />
          <span className="relative inline-block">
            eine Bühne
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 8c50-6 100-6 148-3s100 3 148-3"
                stroke="var(--color-accent)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </span>
          <span className="font-serif">.</span>
        </h1>

        <p className="text-[clamp(1.125rem,1.5vw+0.5rem,1.375rem)] leading-relaxed text-ink-muted max-w-[580px] lg:max-w-[540px] mx-auto lg:mx-0 mb-10">
          Brandfluenz ist der neue Marktplatz, der deutschsprachige Creator mit
          Marken zusammenbringt. Für echte Kooperationen, faire Konditionen und
          professionelle Zusammenarbeit.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
          <button
            onClick={onOpenModal}
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
          >
            Als Creator auf die Warteliste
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
            href="#fuer-brands"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold border-[1.5px] border-ink text-ink rounded hover:bg-ink hover:text-white transition-colors"
          >
            Für Brands entdecken
          </a>
        </div>

        <p className="text-[0.8125rem] text-ink-faint">
          Früher Zugang für die erste Creator-Generation. Kostenlos.
        </p>

        {/* Mobile: platform icons + influencer callout */}
        <div className="lg:hidden mt-10 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-3">
            {/* Instagram */}
            <div className="w-9 h-9 rounded-full bg-surface-alt border border-border flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient id="ig-grad-m" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFDC80" />
                    <stop offset="25%" stopColor="#F77737" />
                    <stop offset="50%" stopColor="#E1306C" />
                    <stop offset="75%" stopColor="#C13584" />
                    <stop offset="100%" stopColor="#833AB4" />
                  </linearGradient>
                </defs>
                <path fill="url(#ig-grad-m)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
            {/* TikTok */}
            <div className="w-9 h-9 rounded-full bg-surface-alt border border-border flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path fill="#010101" d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48 6.3 6.3 0 001.86-4.49V8.74a8.26 8.26 0 004.84 1.55V6.84a4.84 4.84 0 01-1.12-.15z" />
              </svg>
            </div>
            {/* YouTube */}
            <div className="w-9 h-9 rounded-full bg-surface-alt border border-border flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </div>
            {/* LinkedIn */}
            <div className="w-9 h-9 rounded-full bg-surface-alt border border-border flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </div>
          </div>
          <p className="text-sm font-semibold text-ink">
            Bist du Creator oder Influencer?
          </p>
          <p className="text-xs text-ink-muted mt-0.5">
            Dann bist du hier genau richtig.
          </p>

          {/* Mobile urgency pill */}
          <button
            onClick={onOpenModal}
            className="mt-6 flex items-center gap-3 px-5 py-3 rounded-full bg-accent/10 border border-accent/20 hover:bg-accent/15 transition-colors"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="text-sm font-semibold text-accent">
              Plätze sind begrenzt — jetzt sichern
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
