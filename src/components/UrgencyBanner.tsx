export default function UrgencyBanner() {
  return (
    <div className="bg-ink py-3 overflow-hidden">
      <div className="flex animate-[scroll_20s_linear_infinite] whitespace-nowrap">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="flex items-center gap-6 mx-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60">
              Early Access geöffnet
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent/50 shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60">
              Gründungs-Creator gesucht
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60">
              Plätze begrenzt
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
