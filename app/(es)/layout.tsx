import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "../globals.css";

const title = "Amaro Araneda | Desarrollador Full Stack Junior";
const description =
  "Portafolio de Amaro Araneda, Santiago de Chile. Aplicaciones web y móviles con React, TypeScript, NestJS y PostgreSQL.";
export const metadata: Metadata = {
  metadataBase: new URL("https://kode-khaki.vercel.app"),
  alternates: { languages: { es: "/", en: "/en" } },
  title,
  description,
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg" },
  openGraph: { title, description, locale: "es_CL", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-CL">
      <body className={GeistSans.variable + " " + GeistMono.variable}>
        {children}
      </body>
    </html>
  );
}
