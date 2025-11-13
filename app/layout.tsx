import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OMNIA IMPIANTI - Tutto quello che serve per i tuoi impianti",
  description: "Soluzioni complete per impianti fotovoltaici, elettrici, termici e idrici. Partner unico per casa, condominio e azienda. Preventivo gratuito in 24h.",
  keywords: ["impianti elettrici", "fotovoltaico", "pompe di calore", "climatizzazione", "idraulica", "riqualificazione energetica"],
  authors: [{ name: "Omnia Impianti" }],
  openGraph: {
    title: "OMNIA IMPIANTI - Tutto quello che serve per i tuoi impianti",
    description: "Soluzioni complete per impianti fotovoltaici, elettrici, termici e idrici.",
    type: "website",
    locale: "it_IT",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
