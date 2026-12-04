/**
 * @file RootLayout (src/app/layout.tsx)
 * @description Master HTML layout for Sebin Mathew's portfolio.
 * Configures Google Fonts (Inter, Space Grotesk) with preconnect for low-ms latency,
 * dynamic metadata resolving production Vercel/custom domain URLs, OpenGraph previews,
 * and global layout wrappers (Navbar, Footer, FloatingContactWidget).
 */

import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactWidget } from "@/components/ui/FloatingContactWidget";

// Dynamic production URL resolution for Vercel and local environments
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sebin Mathew | Technical Project Coordinator, Dubai",
    template: "%s | Sebin Mathew",
  },
  description:
    "Sebin Mathew is a technical project coordinator with a full-stack background, based in Dubai and available immediately. 33+ live web, SaaS and mobile projects, including an LMS app for 2,000+ students and a 318-listing property marketplace.",
  keywords: [
    "Sebin Mathew",
    "Technical Project Coordinator",
    "Junior Technical Project Manager",
    "Full Stack Developer",
    "Dubai TPM",
    "Project Coordinator Dubai",
    "Agile Delivery",
    "PRD Authoring",
    "MERN Stack",
    "Next.js",
    "Software Product Management",
    "Dubai Tech Jobs",
  ],
  authors: [{ name: "Sebin Mathew", url: siteUrl }],
  creator: "Sebin Mathew",
  publisher: "Sebin Mathew",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Sebin Mathew | Technical Project Coordinator, Dubai",
    description:
      "Technical project coordinator with a full-stack background, based in Dubai. 33+ live web, SaaS and mobile projects.",
    url: siteUrl,
    siteName: "Sebin Mathew Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sebin Mathew, Technical Project Coordinator",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebin Mathew | Technical Project Coordinator, Dubai",
    description:
      "Technical project coordinator with a full-stack background, based in Dubai. 33+ live web, SaaS and mobile projects.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface antialiased min-h-screen flex flex-col max-w-full overflow-x-clip">
        {/* === Header Navigation === */}
        <Navbar />

        {/* === Main Content Route Slot === */}
        <div className="flex-1 flex flex-col pt-20">{children}</div>

        {/* === Footer Navigation & Dubai Coordinates === */}
        <Footer />

        {/* === Floating Quick-Contact Widgets (WhatsApp & Call) === */}
        <FloatingContactWidget />
      </body>
    </html>
  );
}
