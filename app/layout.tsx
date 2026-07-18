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

export const metadata: Metadata = {
  title: "Kode — Ingeniero Fullstack",
  description:
    "Portafolio de Kode: ingeniería fullstack, arquitectura frontend, soluciones backend y desarrollo de productos digitales.",
  icons: {
    icon: "/K.ico",
    shortcut: "/K.ico",
  },
  openGraph: {
    title: "Kode — Ingeniero Fullstack",
    description: "Código que sostiene productos reales.",
    type: "website",
    locale: "es_CL",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Kode — Ingeniero Fullstack" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kode — Ingeniero Fullstack",
    description: "Código que sostiene productos reales.",
    images: ["/og.png"],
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
