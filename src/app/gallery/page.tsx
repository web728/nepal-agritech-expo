import type { Metadata } from "next";
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from "@/content/seo";
import { photos } from "@/content/images";
import { galleryItems } from "@/content/gallery";
import { event } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { normalizeGallery } from "@/components/gallery/gallery-data";
import "./gallery.css";

const title = "Nepal Agritech Expo Photo Gallery — Previous Editions";
const description = "Explore photographs from previous editions of Nepal Agritech International Expo, including inauguration ceremonies, equipment demonstrations, exhibitor meetings and the exhibition floor in Nepal.";
export const metadata: Metadata = createPageMetadata({
  title, description, path: "/gallery", image: photos.expoMachineryDemonstration.src as `/${string}`,
});

export default function GalleryPage() {
  const items = normalizeGallery(galleryItems);
  const imageObjects = items.map((item) => {
    const src = typeof item.src === "string" ? item.src : item.src.src;
    const url = /^https?:\/\//i.test(src) ? src : absoluteUrl(`/${src.replace(/^\/+/, "")}`);
    return { "@type": "ImageObject", contentUrl: url, name: item.alt,
      ...(item.caption ? { caption: item.caption } : {}),
      ...(typeof item.src !== "string" ? { width: item.src.width, height: item.src.height } : {}) };
  });
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${absoluteUrl("/gallery")}#webpage`, url: absoluteUrl("/gallery"), name: title, description, inLanguage: "en", about: { "@type": "Thing", name: event.name }, mainEntity: { "@type": "ItemList", itemListElement: imageObjects.map((image, index) => ({ "@type": "ListItem", position: index + 1, item: image })) } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(createBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])) }} />
    <PageHero eyebrow="Exhibition gallery" title="Glimpses of Nepal Agritech" intro="Inaugurations, live demonstrations and business conversations from previous editions of the exhibition."
      image={{ src: photos.expoMachineryDemonstration, alt: "Visitors and media around a power tiller at a machinery stand", position: "55% 50%", caption: "Previous edition" }} crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
    <section className="ag-gallery" aria-labelledby="gallery-title">
      <div className="shell">
        <header className="ag-gallery-heading"><div><p className="ag-gallery-kicker">Previous editions</p><h2 id="gallery-title">The exhibition in pictures.</h2></div><p>Explore photographs from the show floor. Select an image to view it in full.</p></header>
        <GalleryGrid items={items} />
      </div>
    </section>
  </>;
}
