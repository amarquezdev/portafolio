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
        {/* Google Analytics 4. Para no contar las visitas propias: abrir el sitio una vez con
            ?analytics=off en cada navegador (?analytics=on lo revierte). Localhost nunca se cuenta. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-P0S64482ZM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            (function () {
              var off = /^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname);
              try {
                var choice = new URLSearchParams(location.search).get('analytics');
                if (choice === 'off') localStorage.setItem('analytics-off', '1');
                if (choice === 'on') localStorage.removeItem('analytics-off');
                if (localStorage.getItem('analytics-off') === '1') off = true;
                if (choice === 'off') alert('Listo: tus visitas desde este navegador no se contarán.');
                if (choice === 'on') alert('Listo: tus visitas desde este navegador se volverán a contar.');
              } catch (e) {}
              if (off) window['ga-disable-G-P0S64482ZM'] = true;
            })();
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-P0S64482ZM');

            // Evento click_whatsapp: ubicacion = parte del sitio, mensaje = texto con que se abre el chat
            document.addEventListener('click', function (e) {
              var link = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
              if (!link) return;
              var section = link.closest('section');
              var ubicacion = section ? section.id || 'portada'
                : link.closest('footer') ? 'pie_de_pagina'
                : link.closest('main') ? 'menu'
                : 'boton_flotante';
              gtag('event', 'click_whatsapp', {
                ubicacion: ubicacion,
                mensaje: (new URL(link.href).searchParams.get('text') || '').slice(0, 100)
              });
            }, true);
          `}
        </Script>
      </body>
    </html>
  );
}
