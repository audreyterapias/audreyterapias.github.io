import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import { Cormorant_Garamond, Montserrat, Nunito_Sans } from "next/font/google";

import type { Metadata } from "next";

import "@mantine/core/styles.css";
import "./globals.css";

/* Headings: elegant serif (echoes the display type in Audrey's artwork) */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-titulos",
});

/* Body: warm, humanist sans */
const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-corpo",
});

/* Accents / labels: geometric sans */
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-destaques",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://audreyfisio.com.br"),
  title: "Audrey Machado | Descompressão Tecidual Global",
  description:
    "Fisioterapia integrativa e Descompressão Tecidual Global. Uma técnica terapêutica que libera tensões profundas, melhora a mobilidade e promove bem-estar físico e emocional. Atendimento individualizado.",
  keywords:
    "descompressão tecidual global, fisioterapia integrativa, terapia manual, liberação miofascial, bem-estar, alívio de dores, Audrey Machado, fisioterapeuta",
  authors: [{ name: "Audrey Machado" }],
  creator: "Audrey Machado",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://audreyfisio.com.br",
    title: "Audrey Machado | Descompressão Tecidual Global",
    description:
      "Mais leveza para o corpo. Mais equilíbrio para a vida. Fisioterapia integrativa com atendimento individualizado.",
    siteName: "Audrey Machado — Fisioterapia Integrativa",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <ColorSchemeScript />
      </head>
      <body
        className={`${cormorant.variable} ${nunitoSans.variable} ${montserrat.variable} antialiased`}
        suppressHydrationWarning
      >
        <MantineProvider
          theme={{
            primaryColor: "green",
            fontFamily: "var(--font-corpo), system-ui, sans-serif",
            headings: {
              fontFamily: "var(--font-titulos), serif",
            },
          }}
        >
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
