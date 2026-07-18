import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kode — Desarrollador Fullstack",
  description:
    "Portafolio de Kode: desarrollo fullstack, arquitectura frontend, soluciones backend y creación de productos digitales.",
  icons: {
    icon: "/K.ico",
    shortcut: "/K.ico",
  },
  openGraph: {
    title: "Kode — Desarrollador Fullstack",
    description: "Código que sostiene productos reales.",
    type: "website",
    locale: "es_CL",
    images: [{ url: "/og-desarrollador.png", width: 1200, height: 630, alt: "Kode — Desarrollador Fullstack" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kode — Desarrollador Fullstack",
    description: "Código que sostiene productos reales.",
    images: ["/og-desarrollador.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geist.variable} ${geistMono.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}
