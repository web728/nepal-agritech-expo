import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Globe, Handshake, Sprout, Network, Users, Tractor, Check, FileText, Mail, CalendarCheck } from "lucide-react";
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from "@/content/seo";
import { photos } from "@/content/images";
import { brochure, enquiry, event } from "@/content/site";
import { coreSector, sectors } from "@/content/sectors";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCards } from "@/components/sections/ContactCards";
import { ExhibitReveal, ExhibitFieldArt } from "@/components/ui/ExhibitMotion";
import "./exhibit.css";

const title = "Exhibit & Book a Stand";
const description = `Exhibit at ${event.fullTitle}, ${event.dateDisplay}, ${event.venue.full}. Explore exhibitor profiles, meet prospective buyers and contact the organisers for stand availability.`;
export const metadata: Metadata = createPageMetadata({ title, description, path: "/exhibit", image: photos.expoPoultryStand.src as `/${string}` });
const schema = {
  "@context": "https://schema.org", "@type": "WebPage", "@id": `${absoluteUrl("/exhibit")}#webpage`,
  url: absoluteUrl("/exhibit"), name: `${title} – ${event.fullTitle}`, description, inLanguage: "en",
  about: { "@id": `${absoluteUrl()}#event-${event.year}` },
};
const reasons = [
  { icon: Sprout, title: "Explore Nepal’s market", text: "Introduce your products and services to Nepal’s agricultural and agribusiness sector." },
  { icon: Users, title: "Meet prospective buyers", text: "Connect with importers, distributors and potential customers." },
  { icon: Tractor, title: "Showcase your technology", text: "Present agricultural products, equipment and technologies to an industry audience." },
  { icon: Network, title: "Build distribution networks", text: "Explore relationships with dealers, distributors and business partners." },
  { icon: Handshake, title: "Develop business leads", text: "Discuss customer requirements and identify potential business opportunities." },
  { icon: Globe, title: "Explore cross-border trade", text: "Meet domestic and international participants and explore market expansion." },
];
const steps = [
  { icon: FileText, title: "Review the brochure", text: "Find the exhibition and product categories relevant to your company." },
  { icon: Mail, title: "Contact the organisers", text: "Share your company name, products and preferred exhibition." },
  { icon: CalendarCheck, title: "Confirm participation", text: "Discuss stand availability, options and participation terms with the organising team." },
];
export default function ExhibitPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(createBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Exhibit", path: "/exhibit" }])) }} />
    <PageHero eyebrow="Exhibitor information" title="Exhibit at Nepal Agritech International Expo" intro="Showcase your products, meet prospective buyers and explore distribution partnerships in Nepal’s agricultural sector."
      image={{ src: photos.expoPoultryStand, alt: "Visitor reviewing product literature with exhibitors at a poultry stand", position: "45% 40%", caption: "Exhibitor stand — previous edition" }} crumbs={[{ label: "Home", href: "/" }, { label: "Exhibit" }]}>
      <div className="flex flex-wrap gap-3"><a href="#enquire" className="btn btn--green">Book a stand <ArrowRight size={17} aria-hidden="true" /></a><a href={brochure.href} download={brochure.fileName} className="btn btn--ghost"><Download size={17} aria-hidden="true" /> {brochure.label}</a></div>
    </PageHero>
    <div className="ex-page">
      <section className="ex-section bg-white" aria-labelledby="why-exhibit-title">
        <div className="shell">
          <ExhibitReveal className="ex-heading"><p className="eyebrow">Why exhibit</p><h2 id="why-exhibit-title">Turn industry connections into business opportunities.</h2><p>{event.fullTitle} brings manufacturers, suppliers and agricultural stakeholders together in Kathmandu.</p></ExhibitReveal>
          <div className="ex-benefits">{reasons.map(({ icon: Icon, title, text }, i) => <ExhibitReveal key={title} delay={(i%3)*0.08} className="ex-benefit-wrap"><article className="ex-benefit"><span className="ex-icon"><Icon size={27} strokeWidth={1.65} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article></ExhibitReveal>)}</div>
        </div>
      </section>
      <section className="ex-section ex-soft" aria-labelledby="meet-title">
        <div className="shell ex-meet">
          <ExhibitReveal><figure className="ex-figure"><div className="ex-photo"><Image src={photos.expoExhibitorMeeting} alt="Exhibitors meeting visitors at a stand desk" fill placeholder="blur" sizes="(min-width: 1024px) 42vw, 100vw" /></div><figcaption>Business meeting — previous edition</figcaption></figure></ExhibitReveal>
          <ExhibitReveal delay={0.1}><p className="eyebrow">Who you’ll meet</p><h2 id="meet-title">Connect across the agricultural value chain.</h2><p className="ex-copy">The core exhibition welcomes farmers, importers, dealers, cooperatives, researchers, policymakers and investors. Each concurrent event has its own specialist visitor profile.</p><h3 className="ex-small-heading">Visitor profile — Nepal Agritech</h3><ul className="ex-checks ex-checks-grid">{coreSector.visitors.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}</ul><Link className="ex-text-link" href="/visit#visitor-profile">Visitor profiles for all six shows <ArrowRight size={18} aria-hidden="true" /></Link></ExhibitReveal>
        </div>
      </section>
      <section className="ex-section bg-white" aria-labelledby="exhibitor-profile-title">
        <div className="shell">
          <ExhibitReveal className="ex-heading"><p className="eyebrow">Exhibitor profile</p><h2 id="exhibitor-profile-title">Find the right exhibition for your business.</h2><p>Explore the exhibitor categories for Nepal Agritech and its concurrent events.</p></ExhibitReveal>
          <div className="ex-profiles">{sectors.map((s,i) => <ExhibitReveal key={s.slug} delay={(i%2)*0.08}><details className="ex-disclosure"><summary><span className="ex-logo"><Image src={s.logo} alt="" sizes="100px" /></span><span className="ex-summary-text"><span>{s.role}</span><strong>{s.name}</strong></span><span className="ex-plus" aria-hidden="true" /></summary><div className="ex-disclosure-body"><ul className="ex-checks">{s.exhibitors.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}</ul><Link href={`/sectors/${s.slug}`} className="ex-text-link">Explore {s.shortName} <ArrowUpRight size={17} aria-hidden="true" /></Link></div></details></ExhibitReveal>)}</div>
        </div>
      </section>
      <section id="enquire" className="ex-section ex-enquire" aria-labelledby="enquire-title">
        <div className="shell">
          <div className="ex-enquire-head"><ExhibitReveal><p className="eyebrow">Stand enquiries</p><h2 id="enquire-title">Plan your participation.</h2><p>Contact the organisers for stand options and availability for {event.dateDisplay} at {event.venue.full}.</p></ExhibitReveal><ExhibitFieldArt /></div>
          <div className="ex-steps">{steps.map(({icon: Icon,title,text},i) => <ExhibitReveal key={title} delay={i*0.08}><div className="ex-step"><Icon size={26} strokeWidth={1.7} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div></ExhibitReveal>)}</div>
          <div className="ex-contact-grid"><ExhibitReveal className="ex-contact-note"><h3>Speak to the organising team</h3><p>Stand bookings and participation terms are confirmed directly by the organisers.</p><a href={brochure.href} download={brochure.fileName} className="btn btn--green"><Download size={17} aria-hidden="true" /> {brochure.label}</a><Link className="ex-text-link" href="/contact">More contact information <ArrowRight size={17} aria-hidden="true" /></Link></ExhibitReveal><ExhibitReveal className="ex-contacts" delay={0.08}><ContactCards subject={enquiry.stand} /></ExhibitReveal></div>
        </div>
      </section>
    </div>
  </>;
}
