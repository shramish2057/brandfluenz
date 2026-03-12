"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";

export default function Header({ onOpenModal }: { onOpenModal: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_var(--color-border)]" : ""
      }`}
    >
      <div className="max-w-[1140px] mx-auto px-6 flex items-center justify-between h-16">
        <a href="/" aria-label="Brandfluenz Startseite">
          <Logo size="small" />
        </a>

        <nav className="hidden md:flex gap-8">
          <a
            href="#fuer-creators"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Für Creators
          </a>
          <a
            href="#so-funktionierts"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            So funktioniert&apos;s
          </a>
          <a
            href="#fuer-brands"
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Für Brands
          </a>
        </nav>

        <button
          onClick={onOpenModal}
          className="hidden md:inline-flex items-center px-5 py-2 text-xs font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-colors"
        >
          Jetzt beitreten
        </button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-1"
          aria-expanded={menuOpen}
          aria-label="Menü öffnen"
        >
          <span
            className={`block w-[22px] h-[2px] bg-ink transition-transform duration-300 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-[22px] h-[2px] bg-ink transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-[22px] h-[2px] bg-ink transition-transform duration-300 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-white border-b border-border px-6 py-6 flex flex-col gap-4">
          <a
            href="#fuer-creators"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-ink-muted"
          >
            Für Creators
          </a>
          <a
            href="#so-funktionierts"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-ink-muted"
          >
            So funktioniert&apos;s
          </a>
          <a
            href="#fuer-brands"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-ink-muted"
          >
            Für Brands
          </a>
          <button
            onClick={() => {
              setMenuOpen(false);
              onOpenModal();
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-accent text-white rounded"
          >
            Jetzt beitreten
          </button>
        </nav>
      )}
    </header>
  );
}
