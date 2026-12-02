# Handover notes

Delivered on 27 November 2026. Scope: the public website only. As specified, there is no admin, CMS, database, accounts, forms, registration, payments or API.

## 1. Verification performed (actual results)

Tools: Next.js production build plus Playwright (`playwright-core`) driving local Google Chrome headless. All checks ran against `next start` (the production build) unless noted otherwise.

| Check | Result |
|---|---|
| `npm run lint` (ESLint 9, next/core-web-vitals + TS) | Pass, 0 problems |
| `tsc --noEmit` after `next typegen` | Pass, 0 errors |
| `npm run build` | Pass. 20 routes prerendered (13 pages + sitemap, robots, OG image, icons, 404) |
| Full-page screenshots, 13 routes × 5 widths (1440, 1024, 768, 390, 320) | Reviewed. No horizontal overflow, no broken images, no console errors, exactly one `<h1>` per page |
| Unknown URL | Custom 404 page with HTTP 404 status |
| Internal links (18 unique targets) and in-page anchors (`#enquire`, `#plan`, `#visitor-profile`, `#why-nepal`, sector anchors) | All resolve |
| Brochure download | `200 application/pdf`, 14,714,581 bytes |
| Calendar file | `200 text/calendar` |
| `tel:` links | `tel:+919810855697`, `tel:+9779801171141` |
| `mailto:` links | `namit@futurextrade.com`, `info@mss.com.np` (with pre-filled subject lines) |
| Desktop "Sectors" dropdown | Opens on hover and click; Escape closes it and returns focus to the toggle |
| Mobile menu (390px) | Native `<dialog>`: opens, Escape closes, scroll lock released, link navigates and closes |
| Gallery lightbox | Opens; ← and → navigate and wrap (1/16 → 16/16); Escape closes and focus returns to the photo that was clicked |
| Keyboard | Skip link is the first tab stop; visible focus ring on all controls (navy on light, gold on dark) |
| SEO | Unique title, description and canonical on every page. Open Graph and Twitter image on every page. `sitemap.xml` has 13 URLs. `robots.txt` present. `ExhibitionEvent` JSON-LD on the home page, with the five concurrent events as `subEvent` |

**Not performed:** Lighthouse/axe audits, real-device testing (iOS Safari, Android), screen-reader testing, and testing on browsers other than Chromium. No performance scores are claimed. Run Lighthouse and test on a real phone after deployment.

## 2. Content sources and assumptions

- **Event facts:** 9th edition, 18–20 February 2027, Bhrikuti Mandap, Kathmandu, Nepal, jointly organised by Futurex Trade Fair & Events and Media Space Solutions. These follow the confirmed brief and the 2027 brochure. Older dates, venues and the "Aquatech" brand are not used anywhere.
- **Agritech, Poultry & Livestock, Dairytech, Rice & Graintech:** copy, market overviews, exhibitor and visitor profiles and "why participate" lists are transcribed from brochure pages 2–6. The brochure has no market overview or "why participate" list for Dairytech, so none was invented.
- **⚠ Farm Machinery Show and Vet — proposed copy awaiting organiser review.** Both are named on the brochure cover but have no brochure page. Their descriptions are conservative summaries built only from brochure pages 2–4 (machinery and animal-health categories). They are flagged with `proposedCopy: true` in `src/content/sectors.ts`.
- **Contacts:** names, phone numbers and emails come from brochure page 8. The "India" and "Nepal" labels come from the project kit's `event.json`. Each contact's organisation is not stated on the site.
- **Headline:** "Where Nepal's agriculture does business." is original creative copy, not an official tagline.
- **No invented facts:** no visitor or exhibitor numbers, opening hours, ticket prices, stand rates, exhibitor names, testimonials or sponsor logos. The "3 days" and "6 shows" figures follow directly from the dates and the brochure.
- **Visitor entry and opening hours:** the site says these are "available from the organisers". Update `src/app/visit/page.tsx` once they are published.
- **Registration:** the current live site has `/exhibitor-registration/` and `/visitor-registration/` pages. No registration URL was supplied for this build, so the calls to action lead to direct organiser contact. To link a verified registration page, see README → "Adding a registration link later".
- **Social links:** Facebook `/NepalAgritech`, Instagram `/nepalagritech`, LinkedIn `/company/nepalagritech`. These were verified on the current official website on 27 Nov 2026 and match the brochure handle.

## 3. Asset provenance

No external, stock or AI-generated images were added. Every image comes from the official 2027 brochure supplied by the organiser.

| Asset | Source | Notes |
|---|---|---|
| `src/assets/photos/expo-*.jpg` (16) | Brochure pp. 7–8, "Glimpses from our previous editions" | Genuine previous-edition photos. Captions describe only what is visible; no years or names |
| `src/assets/photos/sector-*.jpg` (10) | Brochure pp. 3–6 (sector imagery) | Used as sector illustrations. `sector-expo-dairy-processing` shows an exhibition scene and is captioned without a year |
| Not used | Brochure p. 3 "glowing flasks" image | Left out on purpose: it looks AI-generated and stock-like |
| `nepal-agritech-9th.png` (main logo) | Brochure cover raster | The amber cover gradient was removed programmatically. Shapes and colours are unchanged. Use only on light backgrounds |
| Concurrent-event, supporter, government and organiser logos | Brochure pp. 1, 4, 5, 6 and 8, rendered from the PDF at high resolution | Original artwork on white, not recoloured. Poultry & Livestock, Dairytech and Rice & Graintech come from their larger versions on pp. 4–6 |
| `src/app/icon.png`, `apple-icon.png` | Mountain-and-leaf mark cropped from the main logo | |
| `src/fonts/archivo-latin-wdth.woff2` | Archivo (SIL Open Font License), via Fontsource | Self-hosted |
| `public/downloads/nepal-agritech-2027-brochure.pdf` | Official 2027 brochure, unchanged | |

Photos were converted to sRGB (the brochure files are CMYK) and recompressed. Originals remain in the organiser's brochure and kit.

## 4. Open items for the organisers

1. **Approve the proposed Farm Machinery Show and Vet copy** (`src/content/sectors.ts`).
2. **Supply official logo files** (SVG/PNG/AI) for the main logo, the five concurrent events, supporters and organisers. The current files are high-resolution extractions from the brochure; native artwork would be sharper, especially the main logo, which has a keyed background.
3. **Confirm publishing rights** for the previous-edition photographs and for any people shown in them.
4. Provide opening hours, visitor entry arrangements and any registration URL once they are available.
5. Provide a venue photograph if one is wanted. None was supplied, so the venue section uses text, a Google Maps link and a calendar file.
6. Confirm redirects for old URLs if this site replaces the current one (see DEPLOYMENT.md).

## 5. Known limitations

- The Archivo font's ampersand reads like "Ɛ", so the `&` character alone uses the visitor's system sans-serif (Arial, Helvetica or Roboto) through a `unicode-range` face in `globals.css`. On a device without any of those fonts, Archivo's own ampersand appears.
- The scroll-linked section reveal uses CSS `animation-timeline` (Chrome, Edge, recent Safari). Other browsers show the content without that animation.
- Image optimisation needs the Node server or Vercel. A pure static export is possible but has not been tested (DEPLOYMENT.md, Option C).
