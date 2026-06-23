import type { Metadata, Viewport } from "next";
import { display, sans } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { AmbientBackground } from "@/components/AmbientBackground";
import "./globals.css";

const SITE = "https://trendoraclout.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Trendora Clout — Where Brands Meet the New Creator Economy",
    template: "%s · Trendora Clout",
  },
  description:
    "Trendora Clout builds culturally relevant brands online — strategy, creators and campaigns. Influencer marketing, paid collaboration, social media management, UGC and creative strategy, based in Gurgaon.",
  keywords: [
    "influencer marketing",
    "paid collaboration",
    "social media management",
    "UGC",
    "creative strategy",
    "creator economy",
    "influencer marketing agency Gurgaon",
    "Trendora Clout",
  ],
  authors: [{ name: "Trendora Clout" }],
  openGraph: {
    type: "website",
    url: SITE,
    title: "Trendora Clout — Where Brands Meet the New Creator Economy",
    description:
      "Discover verified creators, run measurable campaigns, and turn insight into influence.",
    siteName: "Trendora Clout",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trendora Clout",
    description: "Where brands meet the new creator economy.",
  },
  icons: { icon: "/favicon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0F14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-teal-glow focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <AmbientBackground />
        <SmoothScroll />
        <Cursor />
        <Navbar />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
