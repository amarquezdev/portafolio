import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono, Onest } from "next/font/google";
import { Suspense } from "react";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PageTransition } from "@/components/page-transition";
import { NavigationTransition } from "@/components/navigation-transition";
import "./globals.css";

// Títulos con carácter, texto limpio, serif cursiva para la palabra destacada y mono para etiquetas
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Google Maps, página web y más clientes para tu negocio | Macno",
  description:
    "Ordeno tu ficha de Google Maps, hago tu página web y te traigo clientes nuevos con avisos en Google. Cada mes te muestro, con números simples, cuántos llegaron.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: el script de abajo agrega una clase a <html> antes de hidratar
    <html lang="es" className="bg-background" suppressHydrationWarning>
      <head>
        {/* Con JS, las secciones parten ocultas y aparecen al hacer scroll (ver Reveal).
            Va antes de pintar para que no se vean un instante y luego desaparezcan. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      </head>
      <body
        className={`${bricolage.variable} ${onest.variable} ${instrument.variable} ${jetbrains.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <Suspense fallback={null}>
          <NavigationTransition />
          <PageTransition>{children}</PageTransition>
        </Suspense>
        <SpeedInsights />
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-P0S64482ZM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-P0S64482ZM');
          `}
        </Script>
      </body>
    </html>
  );
}
