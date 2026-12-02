import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Download, Mail, MapPin, Phone } from 'lucide-react';
import { event, brochure, contacts, organisers, social } from '@/content/site';
import { photos } from '@/content/images';
import { PageHero } from '@/components/sections/PageHero';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { absoluteUrl, createPageMetadata, createBreadcrumbSchema, serializeJsonLd } from '@/content/seo';
import { LeadForm } from './LeadForm';
import { LeadReveal, LeadArtwork } from './LeadMotion';
import type { Kind } from '@/lib/leads/schema';
import './lead.css';

const config = {
  contact: { path:'/contact', title:'Contact the organisers', eyebrow:'Contact & enquiries', intro:'Speak to the organising team about exhibition participation, visitor information and business partnerships.', image:photos.expoBusinessDiscussion, alt:'Business discussions at a previous exhibition', heading:'How can we help you?', description:'Send your enquiry using the form or contact our organising teams directly. For stand availability, entry arrangements or general information, our official contacts are listed below.', points:['Exhibition stand enquiries','Visitor and group arrangements','Partnership and general information'], action:'Send an enquiry' },
  visitor: { path:'/visitor-registration', title:'Visitor registration', eyebrow:'Visit the exhibition', intro:'Discover agricultural technologies, meet suppliers and explore the specialised exhibitions in Kathmandu.', image:photos.expoExhibitionAisle, alt:'Visitors on the exhibition floor', heading:'Plan a productive visit.', description:'Register your interest in attending Nepal Agritech International Expo. The exhibition brings agricultural machinery, inputs and allied technologies together with five concurrent events.', points:['Explore machinery, inputs and agricultural solutions','Meet manufacturers, dealers and technology providers','Compare technologies across the six specialised shows'], action:'Register as a visitor' },
  exhibitor: { path:'/book-a-stand', title:'Book a stand', eyebrow:'Exhibitor registration', intro:'Present your products and services to Nepal’s agricultural industry and explore business partnerships.', image:photos.expoPoultryStand, alt:'Exhibitor stand at a previous exhibition', heading:'Bring your business to the exhibition.', description:'Tell the organising team about your company, products and preferred exhibition space. They can share relevant stand options, availability and participation terms.', points:['Showcase agricultural products and technologies','Meet prospective buyers and distributors','Explore distribution and sourcing partnerships'], action:'Submit a stand enquiry' },
  brochure: { path:'/brochure', title:'Download the exhibition brochure', eyebrow:'Official exhibition brochure', intro:'Access information about the exhibition, specialised shows and participation opportunities.', image:photos.expoMachineryDemonstration, alt:'Machinery demonstration at a previous exhibition', heading:'Explore the official exhibition guide.', description:'Complete the enquiry form to download the official brochure. Use it to review the exhibition’s industry focus and relevant exhibitor and visitor categories.', points:['Exhibition and concurrent event information','Exhibitor and visitor profiles','Industry focus and participation information'], action:'Request the brochure' },
} as const;

export function leadMetadata(kind: Kind) {
  const c = config[kind];
  return createPageMetadata({title:c.title,description:`${c.intro} ${event.dateDisplay}, ${event.venue.full}.`,path:c.path,image:c.image.src as `/${string}`});
}

function DirectContacts() {
  return <div className="ag-lead-contact-list">{contacts.map(c => <article key={c.email} className="ag-lead-contact-item">
    <p className="ag-lead-kicker">{c.location}</p><h3>{c.name}</h3>
    <a href={c.phoneHref}><Phone size={17} aria-hidden="true"/>{c.phoneDisplay}</a>
    <a href={`mailto:${c.email}`}><Mail size={17} aria-hidden="true"/>{c.email}</a>
  </article>)}</div>;
}

export function LeadPage({kind}:{kind:Kind}) {
  const c=config[kind];
  const breadcrumbs=createBreadcrumbSchema([{name:'Home',path:'/'},{name:c.title,path:c.path}]);
  const schema={'@context':'https://schema.org','@type':kind==='contact'?'ContactPage':'WebPage','@id':`${absoluteUrl(c.path)}#webpage`,url:absoluteUrl(c.path),name:c.title,description:c.intro,about:{'@id':`${absoluteUrl()}#event-${event.year}`},...(kind==='contact'?{mainEntity:organisers.map(o=>({'@type':'Organization',name:o.name}))}:{})};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(breadcrumbs)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/>
    <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={{src:c.image,alt:c.alt,caption:'Previous edition'}} crumbs={[{label:'Home',href:'/'},{label:c.title}]}>
      <a className="btn btn--green" href="#enquiry-form">{c.action} <ArrowRight size={17} aria-hidden="true"/></a>
    </PageHero>
    <div className={`ag-lead-page ag-lead-page--${kind}`}>
      <section className="ag-lead-section" id="enquiry-form" aria-labelledby="lead-intro-title">
        <div className="shell ag-lead-layout">
          <LeadReveal className="ag-lead-main"><LeadForm kind={kind} eventName={event.fullTitle}/></LeadReveal>
          <aside className="ag-lead-aside">
            <LeadReveal className="ag-lead-editorial" delay={.08}>
              <p className="ag-lead-kicker">{c.eyebrow}</p><h2 id="lead-intro-title">{c.heading}</h2><p>{c.description}</p>
              <ul>{c.points.map(p=><li key={p}><Check size={19} aria-hidden="true"/><span>{p}</span></li>)}</ul>
              {kind==='visitor'&&<p className="ag-lead-notice">Registration records your interest. Contact the organisers for confirmed entry arrangements and opening hours.</p>}
              {kind==='exhibitor'&&<p className="ag-lead-notice">Submitting an enquiry does not reserve a booth. Stand availability and terms are confirmed by the organisers.</p>}
              {kind==='brochure'&&<p className="ag-lead-notice">Your download becomes available after successful submission. No direct public PDF link is provided.</p>}
            </LeadReveal>
            <LeadReveal className="ag-lead-contacts" delay={.12}><p className="ag-lead-kicker">Official contacts</p><h2>Speak to the organising team</h2><DirectContacts/>
              <ul className="ag-lead-social" aria-label="Official social media">{social.map(s=><li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}><SocialIcon name={s.icon}/></a></li>)}</ul>
            </LeadReveal>
          </aside>
        </div>
      </section>
      <section className="ag-lead-venue" id="venue" aria-labelledby="lead-venue-title"><div className="shell ag-lead-venue-grid">
        <LeadReveal><p className="ag-lead-kicker">Exhibition venue</p><h2 id="lead-venue-title">{event.venue.name}</h2><p>{event.venue.city}, {event.venue.country}</p><LeadArtwork/></LeadReveal>
        <LeadReveal delay={.1} className="ag-lead-venue-details"><p><CalendarDays size={21} aria-hidden="true"/>{event.dateDisplay}</p><p><MapPin size={21} aria-hidden="true"/>{event.venue.full}</p><div className="ag-lead-venue-actions"><a href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer">Google Maps <ArrowUpRight size={17} aria-hidden="true"/></a><a href="/downloads/nepal-agritech-2027.ics" download>Add to calendar <CalendarDays size={17} aria-hidden="true"/></a></div></LeadReveal>
      </div></section>
      <nav className="shell ag-lead-related" aria-label="Related exhibition information">
        {kind!=='brochure'&&<Link href="/brochure"><Download size={20} aria-hidden="true"/>{brochure.label}<ArrowRight size={16} aria-hidden="true"/></Link>}
        {kind!=='visitor'&&<Link href="/visitor-registration">Visitor registration <ArrowRight size={16} aria-hidden="true"/></Link>}
        {kind!=='exhibitor'&&<Link href="/book-a-stand">Book a stand <ArrowRight size={16} aria-hidden="true"/></Link>}
        <Link href="/sectors">Exhibition sectors <ArrowRight size={16} aria-hidden="true"/></Link>
      </nav>
    </div>
  </>;
}
