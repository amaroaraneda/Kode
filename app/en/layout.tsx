import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "../globals.css";

const title = "Amaro Araneda | Junior Full Stack Developer";
const description =
  "Amaro Araneda, Santiago, Chile. Web and mobile development with React, TypeScript, NestJS and PostgreSQL.";
export const metadata: Metadata = {
  metadataBase: new URL("https://kode-khaki.vercel.app"),
  alternates: { languages: { es: "/", en: "/en" } },
  title,
  description,
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg" },
  openGraph: { title, description, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={GeistSans.variable + " " + GeistMono.variable}>
        {children}
      </body>
    </html>
  );
}
