/** Official brochure and organiser-confirmed information supplied by the project owner. */
import { logos } from "./images";

export const SITE_URL = "https://www.nepalagritech.com.np";

export const event = {
  name: "Nepal Agritech International Expo",
  shortName: "Nepal Agritech",
  fullTitle: "9th Nepal Agritech International Expo 2027",
  edition: 9,
  editionLabel: "9th Edition",
  editionOrdinal: "9th",
  year: 2027,
  dateDisplay: "18–20 February 2027",
  dateShort: "18–20 Feb 2027",
  dayRange: "18–20",
  monthYear: "February 2027",
  startDate: "2027-02-18",
  endDate: "2027-02-20",
  durationDays: 3,
  timezone: "Asia/Kathmandu",
  venue: {
    name: "Bhrikuti Mandap",
    city: "Kathmandu",
    country: "Nepal",
    countryCode: "NP",
    full: "Bhrikuti Mandap, Kathmandu, Nepal",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bhrikuti%20Mandap%2C%20Kathmandu%2C%20Nepal",
  },
  format: "International B2B exhibition",
  description: "The 9th Nepal Agritech International Expo brings agricultural technology, farm machinery, poultry and livestock, dairy, rice and grain processing and animal health together at Bhrikuti Mandap, Kathmandu, on 18–20 February 2027.",
} as const;

export const brochure = {
  href: "/brochure",
  fileName: "Nepal-Agritech-2027-Brochure.pdf",
  label: "Download brochure",
  size: "PDF, 14.7 MB",
} as const;

export type Contact = {
  name: string;
  location: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
};

export const contacts: Contact[] = [
  { name: "Mr. Namit Gupta", location: "India", phoneDisplay: "+91 98108 55697", phoneHref: "tel:+919810855697", email: "namit@futurextrade.com" },
  { name: "Mr. Srijal Bhattarai", location: "Nepal", phoneDisplay: "+977 98011 71141", phoneHref: "tel:+9779801171141", email: "info@mss.com.np" },
];

export const organisers = [
  { name: "Futurex Trade Fair & Events", logo: logos.futurex },
  { name: "Media Space Solutions", logo: logos.mediaSpace },
] as const;

export const promotedBy = {
  name: "Government of Nepal",
  lines: ["Ministry of Agriculture and Livestock Development", "National Agriculture Modernization Program"],
  logo: logos.government,
} as const;

export const supportedBy = [
  { name: "Nepal Agricultural Co-operative Central Federation Ltd.", abbr: "NACCFL", logo: logos.naccfl },
  { name: "Nepal Poultry Federation", logo: logos.poultryFederation },
  { name: "Nepal Feed Industry Association", logo: logos.feedIndustry },
  { name: "National Farmers’ Group Federation", abbr: "NFGF", logo: logos.nfgf },
  { name: "National Association of Rural Municipalities in Nepal", abbr: "NARMIN", logo: logos.narmin },
  { name: "Mushroom Producers’ Association Nepal", logo: logos.mushroom },
] as const;

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/NepalAgritech", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/nepalagritech/", icon: "instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nepalagritech", icon: "linkedin" },
] as const;

export const enquiry = {
  stand: "Stand enquiry – Nepal Agritech 2027",
  visit: "Visitor enquiry – Nepal Agritech 2027",
  general: "Enquiry – Nepal Agritech 2027",
  brochure: "Brochure enquiry – Nepal Agritech 2027",
} as const;

export function mailto(email: string, subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export const mainNav = [
  { label: "About", href: "/about" },
  { label: "Sectors", href: "/sectors" },
  { label: "Exhibit", href: "/exhibit" },
  { label: "Visit", href: "/visit" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const registration = {
  stand: { label: "Book a stand", href: "/book-a-stand" },
  visit: { label: "Register as visitor", href: "/visitor-registration" },
} as const;

export const formRoutes = { contact: "/contact", visitor: registration.visit.href, exhibitor: registration.stand.href, brochure: brochure.href } as const;

/** Navigation-only groups; mainNav remains compatible with the footer and sitemap. */
export const navigationGroups = [
  { label: "About", href: "/about" },
  { label: "Sectors", href: "/sectors", group: "sectors" },
  { label: "Exhibit", href: "/exhibit", group: "exhibit", children: [{ label: "Exhibitor Registration", href: registration.stand.href }] },
  { label: "Visit", href: "/visit", group: "visit", children: [{ label: "Visitor Registration", href: registration.visit.href }] },
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", group: "resources", children: [{ label: "Brochure", href: brochure.href }] },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];

type NavigationLink = { label: string; href: string };
export type NavigationItem = { label: string; href?: string; group?: string; children?: readonly NavigationLink[] };
