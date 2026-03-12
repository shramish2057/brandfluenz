import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-[1140px] mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <Logo size="small" />
          <p className="text-[0.8125rem] text-ink-faint mt-2">
            Der Creator-Marktplatz für Deutschland.
          </p>
        </div>

        <div className="md:text-right">
          <nav className="flex flex-wrap gap-4 md:gap-6 mb-2">
            <a
              href="#fuer-creators"
              className="text-[0.8125rem] text-ink-muted hover:text-ink transition-colors"
            >
              Für Creators
            </a>
            <a
              href="#fuer-brands"
              className="text-[0.8125rem] text-ink-muted hover:text-ink transition-colors"
            >
              Für Brands
            </a>
            <a
              href="#"
              className="text-[0.8125rem] text-ink-muted hover:text-ink transition-colors"
            >
              Impressum
            </a>
            <a
              href="#"
              className="text-[0.8125rem] text-ink-muted hover:text-ink transition-colors"
            >
              Datenschutz
            </a>
          </nav>
          <p className="text-[0.8125rem] text-ink-faint">
            &copy; 2026 Brandfluenz. Ein Projekt der TEI Group.
          </p>
        </div>
      </div>
    </footer>
  );
}
