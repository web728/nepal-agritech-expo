import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Download, Check, Users, Building2 } from "lucide-react";
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from "@/content/seo";
import { brochure, event } from "@/content/site";
import { getSector, sectors } from "@/content/sectors";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCards } from "@/components/sections/ContactCards";
import { SectorReveal, SectorFieldLines } from "@/components/ui/SectorMotion";
import "../sectors.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return sectors.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSector((await params).slug);
  if (!s) return {};
  return createPageMetadata({ title: s.role === "Core exhibition" ? "Agritech – Core Exhibition" : s.name,
    description: `${s.summary} ${event.dateDisplay}, ${event.venue.full}.`, path: `/sectors/${s.slug}`, image: s.hero.src.src as `/${string}` });
}

function Checks({ items }: { items: readonly string[] }) {
  return <ul className="sector-checks sector-detail-checks">{items.map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>;
}

export default async function SectorPage({ params }: Props) {
  const s = getSector((await params).slug);
  if (!s) notFound();
  const path = `/sectors/${s.slug}` as const;
  const others = sectors.filter(o => o.slug !== s.slug);
  const schema = { "@context": "https://schema.org", "@type": "WebPage", "@id": `${absoluteUrl(path)}#webpage`, url: absoluteUrl(path), name: s.name, description: s.summary, inLanguage: "en", about: { "@id": `${absoluteUrl()}#event-${event.year}` }, isPartOf: { "@id": `${absoluteUrl("/sectors")}#webpage` } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(createBreadcrumbSchema([{name:"Home",path:"/"},{name:"Sectors",path:"/sectors"},{name:s.shortName,path}])) }} />
    <PageHero eyebrow={s.role} title={s.name} intro={s.statement}
      image={{ src: s.hero.src, alt: s.hero.alt, position: s.hero.position }}
      crumbs={[{label:"Home",href:"/"},{label:"Sectors",href:"/sectors"},{label:s.shortName}]}
      badge={<span className="inline-flex h-16 w-40 items-center justify-center rounded-lg bg-white p-3"><Image src={s.logo} alt={`${s.name} logo`} className="max-h-full w-auto object-contain" sizes="150px" /></span>}>
      <div className="flex flex-wrap gap-3"><a href="#enquire" className="btn btn--green">Enquire about a stand <ArrowRight size={16} aria-hidden="true" /></a><a href={brochure.href} download={brochure.fileName} className="btn btn--ghost"><Download size={16} aria-hidden="true" /> Brochure</a></div>
    </PageHero>
    <div className="sector-pages">
      <section className="sector-section bg-white" aria-labelledby="overview-title"><div className="shell sector-split">
        <SectorReveal className="sector-heading"><p className="eyebrow">Overview</p><h2 id="overview-title">About {s.name}</h2><div className="prose-body">{s.intro.map(p => <p key={p}>{p}</p>)}</div></SectorReveal>
        {s.market?.length ? <SectorReveal delay={0.12} className="sector-panel sector-soft"><h3>{s.marketTitle || "Market overview"}</h3><Checks items={s.market} /></SectorReveal> : <SectorReveal className="sector-panel sector-soft"><h3>{event.fullTitle}</h3><p>{event.dateDisplay} · {event.venue.full}</p><SectorFieldLines /></SectorReveal>}
      </div></section>
      {s.focus?.length ? <section className="sector-section sector-soft" aria-labelledby="focus-title"><div className="shell sector-split"><SectorReveal className="sector-heading"><p className="eyebrow">Industry focus</p><h2 id="focus-title">{s.focusTitle || "Focus sectors"}</h2><SectorFieldLines /></SectorReveal><SectorReveal><Checks items={s.focus} /></SectorReveal></div></section> : null}
      <section className="sector-section sector-soft" aria-labelledby="profiles-title"><div className="shell">
        <SectorReveal className="sector-heading"><p className="eyebrow">Industry participation</p><h2 id="profiles-title">Who exhibits and who visits?</h2></SectorReveal>
        <div className="sector-profile-grid"><SectorReveal className="sector-panel bg-white"><Building2 className="text-green" size={30} aria-hidden="true" /><h3>Exhibitor profile</h3><Checks items={s.exhibitors} /></SectorReveal><SectorReveal delay={0.12} className="sector-panel bg-white"><Users className="text-green" size={30} aria-hidden="true" /><h3>Visitor profile</h3><Checks items={s.visitors} /></SectorReveal></div>
      </div></section>
      {(s.whyParticipate?.length || s.closing || s.gallery.length) ? <section className="sector-section sector-dark on-dark" aria-labelledby="why-title"><div className="shell sector-split">
        <SectorReveal className="sector-heading"><p className="eyebrow">Why participate</p><h2 id="why-title">{s.closing?.title || `Participate in ${s.shortName}`}</h2>{s.closing && <p>{s.closing.text}</p>}{s.whyParticipate?.length ? <Checks items={s.whyParticipate} /> : null}</SectorReveal>
        <SectorReveal className="sector-gallery" delay={0.1}>{s.gallery.slice(0,2).map((photo,i) => <figure key={i}><div className="sector-gallery-photo"><Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 46vw, 100vw" /></div>{photo.caption && <figcaption>{photo.caption}</figcaption>}</figure>)}{!s.gallery.length && <SectorFieldLines />}</SectorReveal>
      </div></section> : null}
      <section id="enquire" className="sector-section bg-white" aria-labelledby="enquire-title"><div className="shell sector-split"><SectorReveal className="sector-heading"><p className="eyebrow">Participation enquiries</p><h2 id="enquire-title">Exhibit at {s.shortName}</h2><p>Contact the organisers for stand availability, options and participation terms.</p><Link href="/exhibit#enquire" className="btn btn--green mt-6">Exhibitor information <ArrowRight size={16} aria-hidden="true" /></Link></SectorReveal><SectorReveal className="sector-contact"><ContactCards subject={`${s.shortName} stand enquiry – Nepal Agritech ${event.year}`} /></SectorReveal></div></section>
      <nav aria-labelledby="other-title" className="sector-section sector-soft"><div className="shell"><SectorReveal className="sector-heading"><h2 id="other-title">Other exhibitions</h2></SectorReveal><ul className="sector-related">{others.map(o => <li key={o.slug}><Link href={`/sectors/${o.slug}`}><Image src={o.logo} alt="" sizes="120px" /><span>{o.shortName}</span><ArrowRight size={18} aria-hidden="true" /></Link></li>)}</ul><Link href="/sectors" className="sector-card-link mt-6">All exhibition sectors <ArrowRight size={18} aria-hidden="true" /></Link></div></nav>
    </div>
  </>;
}
