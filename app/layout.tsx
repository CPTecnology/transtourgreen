import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/anguageProvider";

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
    default: "Trans Tour Green Monte | Explore Cabo Verde",
    template: "%s | Trans Tour Green Monte",
  },
  Icon: "/logo.png",
  keywords: [
    "Trans Tour Green Monte",
    "Cabo Verde",
    "São Vicente",
    "Santo Antão",
    "Passeios guiados",
    "Experiências culturais",
    "Transfers",
  ],
  authors: [{ name: "CP Technology" }],
  creator: "CP Technology",
  publisher: "CP Technology",
  openGraph: {
    title: "Trans Tour Green Monte | Explore Cabo Verde",
    description:
      "Descubra São Vicente e Santo Antão com a Trans Tour Green Monte. Passeios guiados, experiências culturais e transfers em Cabo Verde.",
    url: "https://transtourgreen.com/",
    siteName: "Trans Tour Green Monte",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "pt_PT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trans Tour Green Monte | Explore Cabo Verde",
    description:
      "Descubra São Vicente e Santo Antão com a Trans Tour Green Monte. Passeios guiados, experiências culturais e transfers em Cabo Verde.",
    images: ["/images/og-image.jpg"],
  },
  description:
    "Descubra São Vicente e Santo Antão com a Trans Tour Green Monte. Passeios guiados, experiências culturais e transfers em Cabo Verde.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body
        id="top"
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
