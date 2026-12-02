import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from "@/content/seo";
import { photos } from "@/content/images";
import { event } from "@/content/site";
import { coreSector, sectors } from "@/content/sectors";
import { PageHero } from "@/components/sections/PageHero";
import { SectorReveal, SectorFieldLines } from "@/components/ui/SectorMotion";
import "./sectors.css";

const description = `Explore ${sectors.length} specialised shows at Nepal Agritech ${event.year}: agricultural technology, poultry and livestock, dairy, farm machinery, rice and grain processing, and animal health.`;
export const metadata: Metadata = createPageMetadata({
  title: "Exhibition Sectors & Concurrent Events",
  description,
  path: "/sectors",
  image: photos.expoMachineryDemonstration.src as `/${string}`,
});

const schema = {
  "@context": "https://schema.org", "@type": "CollectionPage",
  "@id": `${absoluteUrl("/sectors")}#webpage`, url: absoluteUrl("/sectors"),
  name: `Exhibition sectors – ${event.fullTitle}`, description, inLanguage: "en",
  about: { "@id": `${absoluteUrl()}#event-${event.year}` },
  mainEntity: { "@type": "ItemList", itemListElement: sectors.map((s, i) => ({
    "@type": "ListItem", position: i+1, name: s.name, url: absoluteUrl(`/sectors/${s.slug}`),
  })) },
};

export default function SectorsPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(createBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Sectors", path: "/sectors" }])) }} />
    <PageHero eyebrow="Exhibition sectors" title="Six specialised shows. One expo."
      intro="The core Nepal Agritech exhibition runs alongside five concurrent events, each dedicated to a part of the agricultural value chain."
      image={{ src: photos.expoMachineryDemonstration, alt: "Visitors examining a power tiller at a previous Nepal Agritech exhibition", position: "55% 50%", caption: "Previous edition" }}
      crumbs={[{ label: "Home", href: "/" }, { label: "Sectors" }]} />
    <div className="sector-pages">
      <section className="sector-section bg-white" aria-labelledby="shows-title">
        <div className="shell">
          <SectorReveal className="sector-heading">
            <p className="eyebrow">The exhibitions</p>
            <h2 id="shows-title">Find your industry.</h2>
            <p>Explore the core exhibition and its concurrent events, including their exhibitor profiles and focus areas.</p>
          </SectorReveal>
          <nav aria-label="Jump to an exhibition" className="sector-index">
            {sectors.map(s => <a key={s.slug} href={`#${s.slug}`}>{s.shortName}</a>)}
          </nav>
          <div className="sector-grid">
            {sectors.map((s, i) => <SectorReveal key={s.slug} delay={(i%3)*0.09} className="sector-card-wrap">
              <article id={s.slug} aria-labelledby={`${s.slug}-title`} className="sector-card">
                <Link href={`/sectors/${s.slug}`} className="sector-card-photo" aria-label={`Explore ${s.name}`}>
                  <Image src={s.hero.src} alt={s.hero.alt} fill placeholder="blur" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" style={{ objectPosition: s.hero.position }} />
                  <span className="sector-photo-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
                </Link>
                <div className="sector-card-body">
                  <div className="sector-brand"><Image src={s.logo} alt={`${s.name} logo`} sizes="150px" /><span>{s.role}</span></div>
                  <h3 id={`${s.slug}-title`}>{s.name}</h3>
                  <p>{s.summary || s.intro[0]}</p>
                  <ul className="sector-checks">{s.exhibitors.slice(0, 3).map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
                  <Link href={`/sectors/${s.slug}`} className="sector-card-link">Explore {s.shortName}<ArrowRight size={19} aria-hidden="true" /></Link>
                </div>
              </article>
            </SectorReveal>)}
          </div>
        </div>
      </section>
      <section className="sector-section sector-soft" aria-labelledby="focus-title">
        <div className="shell sector-split">
          <SectorReveal className="sector-heading sector-focus-heading">
            <p className="eyebrow">Industry focus</p><h2 id="focus-title">From seed to storage.</h2>
            <p>Discover the technologies and inputs covered by the core Nepal Agritech exhibition.</p>
            <Link href={`/sectors/${coreSector.slug}`} className="btn btn--green mt-6">Core exhibition <ArrowRight size={16} aria-hidden="true" /></Link>
            <SectorFieldLines />
          </SectorReveal>
          <SectorReveal><ul className="sector-focus-list">{(coreSector.focus ?? []).map(f => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}</ul></SectorReveal>
        </div>
      </section>
    </div>
  </>;
}
