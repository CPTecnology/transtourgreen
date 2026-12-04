
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/anguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://transtourgreen.com"),

  title: {
    default: "Trans Tour Green Monte | Explore Cabo Verde",
    template: "%s | Trans Tour Green Monte",
  },

  description:
    "Descubra São Vicente e Santo Antão com a Trans Tour Green Monte. Tours guiados, transfers, excursões privadas e experiências autênticas em Cabo Verde.",

  applicationName: "Trans Tour Green Monte",

  keywords: [
    "Trans Tour Green Monte",
    "Turismo em Cabo Verde",
    "Tours em São Vicente",
    "Passeios em Mindelo",
    "Tour de Santo Antão",
    "Excursões em Cabo Verde",
    "Transfer aeroporto São Vicente",
    "Snorkeling em São Vicente",
    "Passeios guiados",
    "Experiências culturais",
  ],

  authors: [{ name: "CP Technology" }],
  creator: "CP Technology",
  publisher: "Trans Tour Green Monte",

  icons: {
    icon: "/images/brand/logo.jpg",
    shortcut: "/images/brand/logo.jpg",
    apple: "/images/brand/logo.jpg",
  },

  openGraph: {
    title: "Trans Tour Green Monte | Explore Cabo Verde",
    description:
      "Explore São Vicente e Santo Antão com tours guiados, transfers e experiências personalizadas. Descubra Cabo Verde connosco.",
    url: "https://transtourgreen.com",
    siteName: "Trans Tour Green Monte",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Trans Tour Green Monte - Experiências em Cabo Verde",
      },
    ],
    locale: "pt_PT",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Trans Tour Green Monte | Explore Cabo Verde",
    description:
      "Tours guiados, transfers e experiências autênticas em São Vicente e Santo Antão.",
    images: ["/images/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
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
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
