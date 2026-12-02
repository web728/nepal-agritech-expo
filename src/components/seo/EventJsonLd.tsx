import { SITE_URL, event, organisers } from "@/content/site";
import { concurrentSectors } from "@/content/sectors";

/** schema.org Event — dates only (opening hours not yet published), no offers or attendance claims. */
export function EventJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ExhibitionEvent",
    name: event.fullTitle,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: SITE_URL,
    image: [`${SITE_URL}/opengraph-image`],
    location: {
      "@type": "Place",
      name: event.venue.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.venue.city,
        addressCountry: event.venue.countryCode,
      },
    },
    organizer: organisers.map((o) => ({ "@type": "Organization", name: o.name })),
    subEvent: concurrentSectors.map((s) => ({
      "@type": "ExhibitionEvent",
      name: s.name,
      startDate: event.startDate,
      endDate: event.endDate,
      url: `${SITE_URL}/sectors/${s.slug}`,
      location: { "@type": "Place", name: event.venue.name, address: { "@type": "PostalAddress", addressLocality: event.venue.city, addressCountry: event.venue.countryCode } },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
