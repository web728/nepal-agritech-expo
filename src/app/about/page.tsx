import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sprout, Handshake, Tractor, Globe2, Download } from "lucide-react";
import { photos } from "@/content/images";
import { brochure, event, organisers } from "@/content/site";
import { concurrentSectors, coreSector } from "@/content/sectors";
import { PageHero } from "@/components/sections/PageHero";
import { AboutReveal, AboutFieldArt } from "@/components/ui/AboutMotion";
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from "@/content/seo";
import "./about.css";

const title = `About Nepal Agritech Expo ${event.year}`;
const description = `Learn about the ${event.editionLabel} of Nepal Agritech International Expo, its six agricultural shows, business opportunities and organisers. ${event.dateDisplay}, Kathmandu, Nepal.`;
const heroPhoto = photos.expoInauguration;
const imageUrl = new URL(typeof heroPhoto === "string" ? heroPhoto : heroPhoto.src, absoluteUrl()).href;
const base = createPageMetadata({ title, description, path: "/about" });
export const metadata: Metadata = {
  ...base,
  title: { absolute: `${title} | Agriculture Exhibition in Nepal` },
  openGraph: { ...base.openGraph, images: [{ url: imageUrl, alt: "Inauguration of a previous Nepal Agritech exhibition" }] },
  twitter: { ...base.twitter, card: "summary_large_image", images: [imageUrl] },
};

const breadcrumbs = createBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]);
const aboutSchema = {
  "@context": "https://schema.org", "@type": "AboutPage",
  "@id": `${absoluteUrl("/about")}#webpage`, url: absoluteUrl("/about"), name: title, description, inLanguage: "en",
  about: { "@type": "Event", "@id": `${absoluteUrl()}#event-${event.year}`, name: event.fullTitle },
  breadcrumb: { "@type": "BreadcrumbList", itemListElement: breadcrumbs.itemListElement },
};
const sectors = [coreSector, ...concurrentSectors];
const opportunities = [
  { icon: Sprout, title: "Agricultural inputs and technology", text: "Explore seeds, crop protection, irrigation and agricultural production technologies." },
  { icon: Tractor, title: "Farm mechanisation", text: "Discover equipment and machinery for agricultural operations." },
  { icon: Handshake, title: "Distribution and sourcing", text: "Meet manufacturers, suppliers, importers and prospective business partners." },
  { icon: Globe2, title: "International participation", text: "Connect with domestic and international companies across the agricultural value chain." },
];

export default function AboutPage() {
  return (
    <div className="agritech-about">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutSchema) }} />
      <PageHero
        eyebrow="About the exhibition"
        title={`About Nepal Agritech International Expo ${event.year}`}
        intro="An international B2B exhibition bringing agricultural innovation, farm mechanisation, inputs and allied technologies together in Nepal."
        image={{ src: heroPhoto, alt: "Ribbon-cutting ceremony at a previous Nepal Agritech International Expo", position: "52% 50%", caption: "Inauguration — previous edition" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/sectors" className="btn btn--green">Explore exhibition sectors <ArrowRight size={18} aria-hidden /></Link>
          <a href={brochure.href} download={brochure.fileName} className="btn btn--ghost"><Download size={18} aria-hidden /> Brochure</a>
        </div>
      </PageHero>

      <section className="ab-section ab-story" aria-labelledby="story-title">
        <div className="shell ab-story-grid">
          <AboutReveal><p className="ab-kicker">The exhibition</p><h2 id="story-title">What is Nepal Agritech <em>International Expo?</em></h2><p className="ab-lead">{event.fullTitle} is an international B2B platform for agricultural innovation, farm machinery, inputs and allied industries.</p><p className="ab-copy">The exhibition brings manufacturers, suppliers, technology providers and agricultural stakeholders together. Its purpose is to support sourcing, product discovery, industry collaboration and business networking.</p><Link href="/visit" className="ab-link">Plan your visit <ArrowRight size={17} aria-hidden /></Link></AboutReveal>
          <AboutReveal delay={0.12}><aside className="ab-facts" aria-label="Key exhibition facts"><AboutFieldArt/><dl><div><dt>Edition</dt><dd>{event.editionLabel}</dd></div><div><dt>Format</dt><dd>{event.format}</dd></div><div><dt>Exhibition coverage</dt><dd>{sectors.length} specialised shows</dd></div><div><dt>Joint organisers</dt><dd>{organisers.map(o => o.name).join(" & ")}</dd></div></dl></aside></AboutReveal>
        </div>
      </section>

      <section id="why-nepal" className="ab-section ab-market" aria-labelledby="why-nepal-title">
        <div className="shell">
          <AboutReveal><div className="ab-section-head"><div><p className="ab-kicker">Why Nepal</p><h2 id="why-nepal-title">Explore opportunities across <em>the agricultural value chain.</em></h2></div><p className="ab-copy">Agriculture is important to Nepal’s rural livelihoods. The exhibition provides a place to explore machinery, inputs, technologies and business connections.</p></div></AboutReveal>
          <div className="ab-opportunities">{opportunities.map(({icon: Icon, title, text}, i) => <AboutReveal key={title} delay={(i % 2) * .10}><article className="ab-opportunity"><span className="ab-icon"><Icon size={27} strokeWidth={1.6} aria-hidden /></span><h3>{title}</h3><p>{text}</p></article></AboutReveal>)}</div>
          <AboutReveal><div className="ab-sector-strip"><h3>Specialised exhibition sectors</h3><ul>{sectors.map(s => <li key={s.slug}><Link href={`/sectors/${s.slug}`}>{s.name}<ArrowUpRight size={15} aria-hidden /></Link></li>)}</ul></div></AboutReveal>
        </div>
      </section>

      <section className="ab-section ab-business" aria-labelledby="opportunity-title">
        <div className="shell ab-business-grid">
          <AboutReveal><figure className="ab-business-photo"><div><Image src={photos.expoDelegationTools} alt="Delegation viewing agricultural tools at an exhibitor stand" fill placeholder="blur" sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover"/></div><figcaption>Delegation visit — previous edition</figcaption></figure></AboutReveal>
          <AboutReveal delay={0.12}><p className="ab-kicker">For exhibitors and visitors</p><h2 id="opportunity-title">Meet the industry. <em>Build business connections.</em></h2><p className="ab-copy">Exhibitors can showcase products, meet prospective buyers and explore distribution partnerships. Visitors can compare agricultural solutions and meet suppliers across the specialised shows.</p><div className="ab-actions"><Link href="/exhibit" className="ab-btn ab-btn-green">Why exhibit <ArrowRight size={18} aria-hidden /></Link><Link href="/visit" className="ab-btn ab-btn-border">Visitor information</Link></div><Link href="/contact" className="ab-link">Contact the organisers <ArrowRight size={17} aria-hidden /></Link></AboutReveal>
        </div>
      </section>

    </div>
  );
}
