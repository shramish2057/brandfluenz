"use client";

import { useState, useEffect, useRef } from "react";

interface SuccessData {
  position: number;
  referralCode: string;
}

export default function WaitlistModal({
  open,
  onClose,
  referredBy,
}: {
  open: boolean;
  onClose: () => void;
  referredBy?: string | null;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const [copied, setCopied] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          referredBy: referredBy || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Etwas ist schiefgelaufen.");
        setStatus("error");
        return;
      }

      setSuccessData(data);
      setStatus("success");
    } catch {
      setErrorMsg("Verbindungsfehler. Bitte versuche es erneut.");
      setStatus("error");
    }
  }

  function copyLink() {
    if (!successData) return;
    const link = `brandfluenz.de/invite/${successData.referralCode}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function shareWhatsApp() {
    if (!successData) return;
    const link = `https://brandfluenz.de/invite/${successData.referralCode}`;
    const text = `Ich bin auf der Brandfluenz Warteliste – der neue Creator-Marktplatz für Deutschland. Tritt auch bei: ${link}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  function shareTelegram() {
    if (!successData) return;
    const link = `https://brandfluenz.de/invite/${successData.referralCode}`;
    const text = `Ich bin auf der Brandfluenz Warteliste – der neue Creator-Marktplatz für Deutschland. Tritt auch bei:`;
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[999] flex items-center justify-center px-4 py-8"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-[480px] max-h-[90vh] overflow-y-auto bg-white rounded-lg shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-alt transition-colors text-ink-muted hover:text-ink"
          aria-label="Schließen"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {status === "success" && successData ? (
          /* ——— Success State ——— */
          <div className="p-8 md:p-10">
            {/* Checkmark */}
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <svg
                className="w-7 h-7 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="font-serif text-2xl text-ink mb-2">
              Willkommen bei Brandfluenz
            </h2>

            <p className="text-sm text-ink-muted mb-6">
              Du bist jetzt auf der Brandfluenz Warteliste.
            </p>

            {/* Position */}
            <div className="px-4 py-3 bg-accent-light rounded mb-4">
              <p className="text-sm font-semibold text-accent">
                Du bist Creator #{successData.position} auf der Warteliste.
              </p>
            </div>

            <p className="text-xs text-ink-faint mb-8">
              Wir nehmen aktuell die ersten 500 Creators für den frühen Zugang
              auf.
            </p>

            {/* Referral section */}
            <div className="border-t border-border pt-6 mb-6">
              <p className="text-sm font-semibold text-ink mb-3">
                Lade andere Creators ein und rücke auf der Warteliste nach
                vorne.
              </p>

              {/* Invite link */}
              <div className="flex items-center gap-2 p-3 bg-surface-alt rounded border border-border mb-4">
                <span className="flex-1 text-xs font-mono text-ink truncate">
                  brandfluenz.de/invite/{successData.referralCode}
                </span>
              </div>

              {/* Share buttons */}
              <div className="flex gap-2">
                <button
                  onClick={copyLink}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold border border-border rounded hover:bg-surface-alt transition-colors"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {copied ? "Kopiert" : "Link kopieren"}
                </button>

                <button
                  onClick={shareWhatsApp}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold border border-border rounded hover:bg-surface-alt transition-colors"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </button>

                <button
                  onClick={shareTelegram}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold border border-border rounded hover:bg-surface-alt transition-colors"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  Telegram
                </button>
              </div>
            </div>

            {/* Closing note */}
            <p className="text-xs text-ink-faint leading-relaxed">
              Sobald der Zugang freigeschaltet wird, kannst du dein Creator
              Profil vervollständigen und dich für Kampagnen vorbereiten.
            </p>
          </div>
        ) : (
          /* ——— Form State ——— */
          <div className="p-8 md:p-10">
            {/* Accent bar at top */}
            <div className="w-10 h-1 bg-accent rounded-full mb-6" />

            <h2 className="font-serif text-2xl text-ink mb-2">
              Auf die Warteliste
            </h2>
            <p className="text-sm text-ink-muted mb-8 leading-relaxed">
              Sichere dir deinen Platz als Gründungs-Creator. Die ersten 500
              Creators bekommen frühen Zugang.
            </p>

            <form onSubmit={handleSubmit}>
              <label className="block text-xs font-semibold text-ink mb-1.5">
                E-Mail-Adresse
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="deine@email.de"
                required
                autoFocus
                className="w-full px-4 py-3 text-sm border-[1.5px] border-border rounded bg-white focus:border-ink outline-none transition-colors placeholder:text-ink-faint mb-4"
              />

              {status === "error" && (
                <p className="text-xs text-accent-dark mb-3">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full px-6 py-3 text-sm font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-all disabled:opacity-60"
              >
                {status === "loading"
                  ? "Wird verarbeitet..."
                  : "Platz sichern"}
              </button>

              <p className="text-[0.7rem] text-ink-faint mt-3 text-center">
                Kein Spam. Keine Weitergabe. Du erhältst nur relevante Updates.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
