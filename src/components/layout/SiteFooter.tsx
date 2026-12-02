import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, ChevronRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { logos } from "@/content/images";
import { brochure, contacts, event, mainNav, organisers, social } from "@/content/site";
import { sectors } from "@/content/sectors";
import { SocialIcon } from "@/components/ui/SocialIcon";
import "./site-footer.css";

export function SiteFooter() {
  const links = [
    { href: "/", label: "Home" },
    ...mainNav,
  ];
  return (
    <footer className="ag-footer">
      <svg className="ag-footer__fields" viewBox="0 0 1440 100" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M-80 ${32 + i * 12} C280 ${-45 + i * 12} 550 ${120 + i * 12} 900 ${42 + i * 12} S1250 ${-25 + i * 12} 1520 ${35 + i * 12}`} stroke="currentColor" strokeWidth="1.2" />
        ))}
      </svg>
      <div className="shell ag-footer__grid">
        <div className="ag-footer__brand">
          <Link href="/" className="ag-footer__logo" aria-label={`${event.name} — home`}>
            <Image src={logos.main} alt={event.fullTitle} className="h-12 w-auto max-w-full object-contain" sizes="190px" />
          </Link>
          <p className="ag-footer__description">{event.format} for agricultural innovation, farm mechanisation, agricultural inputs and allied technologies.</p>
          <div className="ag-footer__event">
            <p><CalendarDays aria-hidden="true" /><span>{event.dateDisplay}</span></p>
            <a href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /><span>{event.venue.full}<span className="sr-only"> (opens in a new tab)</span></span></a>
          </div>
          <ul className="ag-footer__social" aria-label="Social media">
            {social.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}><SocialIcon name={s.icon} /></a></li>)}
          </ul>
        </div>
        <nav aria-labelledby="footer-links-title">
          <h2 id="footer-links-title" className="ag-footer__heading">Quick links</h2>
          <ul className="ag-footer__links">
            {links.map(n => <li key={n.href}><Link href={n.href}><ChevronRight aria-hidden="true" /><span>{n.label}</span></Link></li>)}
          </ul>
        </nav>
        <nav aria-labelledby="footer-sectors-title">
          <h2 id="footer-sectors-title" className="ag-footer__heading">Exhibition sectors</h2>
          <ul className="ag-footer__links">
            {sectors.map(s => <li key={s.slug}><Link href={`/sectors/${s.slug}`}><ChevronRight aria-hidden="true" /><span>{s.name}</span></Link></li>)}
          </ul>
        </nav>
        <div className="ag-footer__contact">
          <h2 className="ag-footer__heading">Contact the organisers</h2>
          <ul className="ag-footer__contacts">
            {contacts.map(c => (
              <li key={c.email}>
                <p className="ag-footer__location">{c.location}</p>
                <p className="ag-footer__name">{c.name}</p>
                <a href={c.phoneHref}><Phone aria-hidden="true" /><span>{c.phoneDisplay}</span></a>
                <a href={`mailto:${c.email}`}><Mail aria-hidden="true" /><span>{c.email}</span></a>
              </li>
            ))}
          </ul>
          <a href={brochure.href} download={brochure.fileName} className="ag-footer__download"><Download aria-hidden="true" /><span>{brochure.label}</span><ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="shell ag-footer__organisers">
        <p>Jointly organised by</p>
        <ul>{organisers.map(o => <li key={o.name}>{o.name}</li>)}</ul>
      </div>
      <div className="ag-footer__bottom"><div className="shell ag-footer__bottom-inner"><p>© Nepal Agritech International Expo. All rights reserved.</p><Link href="/contact">Contact us <ArrowUpRight aria-hidden="true" /></Link></div></div>
    </footer>
  );
}
