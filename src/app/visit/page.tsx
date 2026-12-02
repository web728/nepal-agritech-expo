import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, CalendarPlus, Clock, MapPin, Sprout, Layers, Handshake, Users, Check, Download } from "lucide-react";
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from "@/content/seo";
import { photos } from "@/content/images";
import { brochure, enquiry, event } from "@/content/site";
import { sectors } from "@/content/sectors";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCards } from "@/components/sections/ContactCards";
import { VisitReveal, VisitRouteArt } from "@/components/ui/VisitMotion";
import "./visit.css";

const title = "Visit Nepal Agritech – Visitor Information & Travel Planning";
const description = `Plan your visit to ${event.fullTitle}, ${event.dateDisplay}, at ${event.venue.full}. Explore visitor profiles, exhibition sectors, directions and entry enquiries.`;
export const metadata: Metadata = createPageMetadata({title, description, path: "/visit", image: photos.expoExhibitionAisle.src as `/${string}`});
const schema = {"@context":"https://schema.org", "@type":"WebPage", "@id":`${absoluteUrl("/visit")}#webpage`, url:absoluteUrl("/visit"), name:title, description, inLanguage:"en", about:{"@id":`${absoluteUrl()}#event-${event.year}`}};
const reasons = [
  {icon:Sprout, title:"Discover agricultural technology", text:"Explore machinery, inputs and technologies from domestic and international companies."},
  {icon:Layers, title:"Compare solutions across six shows", text:"Explore agritech, poultry and livestock, dairy, farm machinery, grain and animal health in one venue."},
  {icon:Handshake, title:"Meet suppliers directly", text:"Discuss your requirements with manufacturers, importers, dealers and technology providers."},
  {icon:Users, title:"Connect with the industry", text:"Meet peers, consultants, researchers, institutions and potential business partners."},
];

export default function VisitPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(createBreadcrumbSchema([{name:"Home",path:"/"},{name:"Visit",path:"/visit"}]))}} />
    <PageHero eyebrow="Visitor information" title={`Visit Nepal Agritech International Expo ${event.year}`} intro="Meet suppliers, compare agricultural technologies and discover solutions for Nepal’s farms and agribusinesses."
      image={{src:photos.expoExhibitionAisle,alt:"Visitors walking along an aisle of exhibition stands at a previous Nepal Agritech Expo",position:"50% 50%",caption:"Exhibition aisle — previous edition"}} crumbs={[{label:"Home",href:"/"},{label:"Visit"}]}>
      <div className="flex flex-wrap gap-3"><a href="#plan" className="btn btn--green">Plan your visit <ArrowRight size={17} aria-hidden="true" /></a><a href="#visitor-profile" className="btn btn--ghost">Who visits</a></div>
    </PageHero>
    <div className="visit-page">
      <section className="visit-section" aria-labelledby="why-visit-title">
        <div className="shell visit-intro-grid">
          <VisitReveal><p className="eyebrow">Why visit</p><h2 id="why-visit-title">Discover solutions for your next agricultural investment.</h2><p className="visit-copy">Explore {event.fullTitle} and connect with suppliers across the agricultural value chain.</p><figure className="visit-figure"><div className="visit-photo"><Image src={photos.expoProductDemonstration} alt="Exhibitor presenting equipment to visitors at a previous exhibition" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" /></div><figcaption>Product demonstration — previous edition</figcaption></figure></VisitReveal>
          <div className="visit-benefits">{reasons.map(({icon:Icon,title,text},i)=><VisitReveal key={title} delay={(i%2)*.09} className="visit-benefit-wrap"><article className="visit-benefit"><span className="visit-icon"><Icon size={27} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article></VisitReveal>)}</div>
        </div>
      </section>
      <section id="visitor-profile" className="visit-section visit-soft" aria-labelledby="visitor-profile-title">
        <div className="shell"><VisitReveal className="visit-heading"><p className="eyebrow">Visitor profiles</p><h2 id="visitor-profile-title">Find the exhibition relevant to your work.</h2><p>Each specialised show has its own visitor profile. Explore the categories below to plan your time at the expo.</p></VisitReveal>
          <div className="visit-profiles">{sectors.map((s,i)=><VisitReveal key={s.slug} delay={(i%2)*.08}><details className="visit-disclosure"><summary><span className="visit-logo"><Image src={s.logo} alt="" sizes="112px" /></span><span className="visit-summary"><span>{s.role}</span><strong>{s.name}</strong></span><span className="visit-plus" aria-hidden="true" /></summary><div className="visit-disclosure-body"><ul className="visit-checks">{s.visitors.map(item=><li key={item}><Check size={17} aria-hidden="true"/><span>{item}</span></li>)}</ul><Link href={`/sectors/${s.slug}`} className="visit-link">Explore {s.shortName} <ArrowUpRight size={17} aria-hidden="true" /></Link></div></details></VisitReveal>)}</div>
          <Link href="/sectors" className="visit-link">View all exhibition sectors <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <section id="plan" className="visit-section" aria-labelledby="plan-title">
        <div className="shell"><VisitReveal className="visit-heading"><p className="eyebrow">Plan your visit</p><h2 id="plan-title">Everything you need before arriving.</h2><p>Find the event dates, venue and visitor enquiry information in one place.</p></VisitReveal>
          <div className="visit-plan-grid"><VisitReveal className="visit-plan-wrap"><div className="visit-plan on-dark"><VisitRouteArt/><div className="visit-plan-content"><h3>Meet us in Kathmandu</h3><dl className="visit-facts"><div><CalendarDays size={23} aria-hidden="true"/><div><dt>Event dates</dt><dd>{event.dateDisplay}</dd></div></div><div><MapPin size={23} aria-hidden="true"/><div><dt>Venue</dt><dd>{event.venue.full}</dd></div></div><div><Clock size={23} aria-hidden="true"/><div><dt>Opening hours & entry</dt><dd>Contact the organisers for current opening hours, entry requirements and visitor arrangements.</dd></div></div></dl><div className="visit-actions"><a href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer" className="visit-map"><MapPin size={17} aria-hidden="true"/> Google Maps <ArrowUpRight size={15} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a><a href={`/downloads/nepal-agritech-${event.year}.ics`} download className="visit-calendar"><CalendarPlus size={17} aria-hidden="true"/> Add to calendar</a></div></div></div></VisitReveal>
          <VisitReveal delay={.1} className="visit-contact"><h3>Visitor enquiries</h3><p>For entry information, group visits or questions before the show, contact the organising team directly.</p><div className="visit-contact-cards"><ContactCards subject={enquiry.visit}/></div><div className="visit-contact-links"><a href={brochure.href} download={brochure.fileName} className="visit-link"><Download size={17} aria-hidden="true"/> {brochure.label}</a><Link href="/contact" className="visit-link">More contact information <ArrowRight size={17} aria-hidden="true"/></Link></div></VisitReveal></div>
        </div>
      </section>
    </div>
  </>;
}
