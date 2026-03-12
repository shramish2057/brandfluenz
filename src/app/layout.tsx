import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brandfluenz — Der Creator-Marktplatz für Deutschland",
  description:
    "Brandfluenz verbindet deutschsprachige Creator mit Marken. Werde Teil der ersten Generation und sichere dir frühen Zugang zu bezahlten Kooperationen.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "512x512" },
    ],
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Brandfluenz — Der Creator-Marktplatz für Deutschland",
    description:
      "Deutschsprachige Creator treffen auf Marken, die echte Zusammenarbeit suchen. Jetzt auf die Warteliste.",
    locale: "de_DE",
    type: "website",
    siteName: "Brandfluenz",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans text-ink bg-surface antialiased">
        {children}
      </body>
    </html>
  );
}
