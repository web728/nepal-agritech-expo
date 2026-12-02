
import type { Metadata } from "next";
import { SITE_URL, event, organisers } from "./site";

/* =========================================================
   Types
========================================================= */

type LocalPath = `/${string}`;

type PageSeo = {
  title: string;
  description: string;
  path: LocalPath;
  image?: LocalPath;
};

type BreadcrumbItem = {
  name: string;
  path: LocalPath;
};

/* =========================================================
   Absolute URL Generator
========================================================= */

export function absoluteUrl(path: LocalPath = "/"): string {
  const base = new URL(SITE_URL);
  const url = new URL(path, base);

  if (url.origin !== base.origin) {
    throw new Error("Expected a local website path");
  }

  return url.href;
}

/* =========================================================
   Legacy SEO Helper — Backward Compatibility

   Supports existing pages using:
   ...seo("/contact")
========================================================= */

export function seo(path: LocalPath = "/"): Metadata {
  const url = absoluteUrl(path);

  return {
    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      siteName: event.name,
      locale: "en_GB",
      url,
    },

    twitter: {
      card: "summary_large_image",
    },
  };
}

/* =========================================================
   Advanced Page Metadata
========================================================= */

export function createPageMetadata({
  title,
  description,
  path,
  image,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${event.name} ${event.year}`;

  return {
    title,
    description,

    alternates: {
      canonical: url,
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

    openGraph: {
      type: "website",
      siteName: event.name,
      locale: "en_GB",
      url,
      title: fullTitle,
      description,

      ...(image
        ? {
            images: [
              {
                url: absoluteUrl(image),
                alt: fullTitle,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,

      ...(image
        ? {
            images: [absoluteUrl(image)],
          }
        : {}),
    },
  };
}

/* =========================================================
   Event Structured Data
   Render on the main event landing page.
========================================================= */

export function createEventSchema(image?: LocalPath) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${absoluteUrl()}#event-${event.year}`,

    name: event.fullTitle,
    description: event.description,
    url: absoluteUrl(),

    startDate: event.startDate,
    endDate: event.endDate,

    eventAttendanceMode:
      "https://schema.org/OfflineEventAttendanceMode",

    eventStatus:
      "https://schema.org/EventScheduled",

    location: {
      "@type": "Place",
      name: event.venue.name,

      address: {
        "@type": "PostalAddress",
        addressLocality: event.venue.city,
        addressCountry: event.venue.countryCode,
      },
    },

    organizer: organisers.map(({ name }) => ({
      "@type": "Organization",
      name,
    })),

    ...(image
      ? {
          image: [absoluteUrl(image)],
        }
      : {}),
  };
}

/* =========================================================
   Breadcrumb Structured Data
========================================================= */

export function createBreadcrumbSchema(
  items: ReadonlyArray<BreadcrumbItem>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: items.map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: absoluteUrl(path),
      }),
    ),
  };
}

/* =========================================================
   Safe JSON-LD Serialization
========================================================= */

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
