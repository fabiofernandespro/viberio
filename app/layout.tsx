import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://viberio.app"),
  title: "Vibe Rio — Descubra o Rio perto de você",
  description: "Bares, shows, eventos culturais, praias, trilhas e mais — com geolocalização e curadoria.",
  openGraph: {
    title: "Vibe Rio — Descubra o Rio perto de você",
    description: "Bares, shows, eventos culturais e pontos turísticos do Rio de Janeiro — com geolocalização e curadoria.",
    url: "/",
    siteName: "Vibe Rio",
    images: [{ url: "/images/og-home.jpg", width: 1200, height: 630, alt: "Vibe Rio" }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@viberio" },
  alternates: { canonical: "https://viberio.app" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
