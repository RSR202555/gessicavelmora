import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gessica Velmora | Suplementos e Estética no WhatsApp",
    template: "%s | Gessica Velmora",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Gessica Velmora",
    "suplementos",
    "estética",
    "comprar no WhatsApp",
    "catálogo",
  ],
  metadataBase: new URL(siteConfig.siteUrl),
  openGraph: {
    title: "Gessica Velmora | Comprar no WhatsApp",
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          <div className="min-h-dvh">
            <Navbar />
            <main className="pb-24 pt-6">{children}</main>
            <Footer />
            <MobileCtaBar />
          </div>
        </Providers>
      </body>
    </html>
  );
}
