"use client";

import { useState, useEffect } from "react";

export default function StickyMobileCTA({
  onOpenModal,
}: {
  onOpenModal: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      // Show after scrolling past the hero (~600px)
      setVisible(window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-border px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-ink truncate">
            Warteliste füllt sich
          </p>
          <p className="text-[0.65rem] text-ink-faint truncate">
            Sichere dir deinen Platz als Gründungs-Creator
          </p>
        </div>
        <button
          onClick={onOpenModal}
          className="shrink-0 px-4 py-2 text-xs font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-colors"
        >
          Beitreten
        </button>
      </div>
    </div>
  );
}
