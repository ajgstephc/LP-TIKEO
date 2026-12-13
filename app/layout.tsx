import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";


export const metadata: Metadata = {
  title: "Tikeo — Réservation et paiement en ligne",
  description:
    "Une page de réservation à votre nom, un agenda toujours à jour et l'acompte payé par Mobile Money.",
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "Tikeo — Réservation et paiement en ligne",
    description: "Vos clients réservent et paient. Vous, vous travaillez.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
