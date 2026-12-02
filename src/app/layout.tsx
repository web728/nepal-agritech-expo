import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { SITE_URL, event } from "@/content/site";
import "./globals.css";

const archivo = localFont({
  src: "../fonts/archivo-latin-wdth.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["Arial", "Helvetica", "sans-serif"],
  preload: true,
});

const siteName = "Nepal Agritech International Expo";
const siteUrl = new URL("/", SITE_URL).href;
const defaultTitle = `${event.fullTitle} | ${event.dateDisplay} | Kathmandu`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName} 2027`,
  },
  description: event.description,
  applicationName: siteName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_GB",
    title: defaultTitle,
    description: event.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: event.description,
  },
  formatDetection: { telephone: false },
  // Define canonical, OG URL and unique metadata in each indexable page.
  // Use app/opengraph-image.jpg (or a page-specific image) for social previews.
};

export const viewport: Viewport = {
  themeColor: "#0a2b4a",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}#website`,
  url: siteUrl,
  name: siteName,
  description: event.description,
  inLanguage: "en",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
        <UtilityBar />
        <SiteHeader />
        <main id="main" className="min-w-0 flex-1" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
