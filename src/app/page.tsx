import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Download,
  MapPin,
  Sprout,
  Handshake,
  Globe2,
  Check,
} from "lucide-react";
import { photos } from "@/content/images";
import { brochure, event, organisers, registration } from "@/content/site";
import { concurrentSectors, coreSector } from "@/content/sectors";
import { Credentials } from "@/components/sections/Credentials";
import { Reveal, FieldArtwork } from "@/components/ui/HomeMotion";
import {
  absoluteUrl,
  createPageMetadata,
  createEventSchema,
  serializeJsonLd,
} from "@/content/seo";
import "./home.css";
import "./home-hero.css";

const title = `${event.fullTitle} | Kathmandu, Nepal`;
const description = `${event.fullTitle} takes place at ${event.venue.full}, ${event.dateDisplay}. Explore agricultural technology, farm machinery and allied sectors. Exhibit or plan your visit.`;
const heroPhoto = photos.expoPowerToolsDemo;
const imageUrl = new URL(
  typeof heroPhoto === "string" ? heroPhoto : heroPhoto.src,
  absoluteUrl(),
).href;
const baseMetadata = createPageMetadata({ title, description, path: "/" });
export const metadata: Metadata = {
  ...baseMetadata,
  title: { absolute: title },
  openGraph: {
    ...baseMetadata.openGraph,
    title,
    description,
    images: [
      {
        url: imageUrl,
        alt: "Equipment demonstration at a previous Nepal Agritech exhibition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [imageUrl],
  },
};

const sectors = [coreSector, ...concurrentSectors];
const opportunities = [
  {
    icon: Sprout,
    title: "Agricultural modernisation",
    text: "Explore machinery, irrigation, crop inputs and technologies for agricultural production.",
  },
  {
    icon: Handshake,
    title: "Business connections",
    text: "Meet manufacturers, importers, distributors and growers across the agricultural value chain.",
  },
  {
    icon: Globe2,
    title: "International participation",
    text: "Discover domestic and international suppliers and explore distribution partnerships in Nepal.",
  },
];

export default function HomePage() {
  return (
    <div className="agritech-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            ...createEventSchema(),
            image: [imageUrl],
          }),
        }}
      />

      <section className="expo-hero" aria-labelledby="hero-title">
        <div className="expo-hero-stage">
          <div className="expo-hero-image">
            <Image
              src={heroPhoto}
              alt="Live agricultural equipment demonstration at a previous Nepal Agritech exhibition"
              fill
              preload
              placeholder="blur"
              sizes="100vw"
              className="expo-hero-img"
            />
          </div>
          <div className="expo-hero-shade" aria-hidden="true" />
          <div className="shell expo-hero-stage-inner">
            <div className="expo-hero-copy">
              <Reveal entrance>
                <p className="expo-hero-eyebrow"><span aria-hidden="true" />{event.format}</p>
              </Reveal>
              <h1 id="hero-title" className="expo-hero-title">
                {event.editionOrdinal} Nepal Agritech
                <span>International Expo <strong>{event.year}</strong></span>
              </h1>
              <Reveal entrance delay={0.1}>
                <p className="expo-hero-tagline">The meeting place for agricultural technology and trade.</p>
                <p className="expo-hero-intro">Discover machinery, innovations and business opportunities across Nepal’s agricultural industry.</p>
                <div className="expo-hero-actions">
                  <Link href={registration.stand.href} className="expo-hero-primary">
                    Book a stand <ArrowRight size={20} aria-hidden="true" />
                  </Link>
                  <Link href={registration.visit.href} className="expo-hero-secondary">
                    Register as visitor <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
            <span className="expo-hero-caption">Live demonstration · Previous edition</span>
          </div>
          <svg className="expo-hero-contours" viewBox="0 0 500 160" fill="none" aria-hidden="true" focusable="false">
            {Array.from({ length: 6 }, (_, i) => (
              <path key={i} d={`M-20 ${80 + i * 16} C120 ${-35 + i * 16} 280 ${175 + i * 16} 520 ${15 + i * 16}`} stroke="currentColor" strokeWidth="1.2" />
            ))}
          </svg>
        </div>
        <div className="expo-hero-info">
          <div className="shell expo-hero-info-inner">
            <div className="expo-hero-detail">
              <CalendarDays size={26} strokeWidth={1.6} aria-hidden="true" />
              <div><span>Exhibition dates</span><strong>{event.dateDisplay}</strong></div>
            </div>
            <a className="expo-hero-detail expo-hero-venue" href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={26} strokeWidth={1.6} aria-hidden="true" />
              <div><span>Exhibition venue</span><strong>{event.venue.name}, {event.venue.city}</strong><small>{event.venue.country}<span className="sr-only"> (opens in a new tab)</span></small></div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <Link href={brochure.href} className="expo-hero-brochure">
              <Download size={25} strokeWidth={1.6} aria-hidden="true" />
              <div><strong>Exhibition brochure</strong><span>{brochure.size}</span></div>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="home-section home-about"
        aria-labelledby="about-title"
      >
        <div className="shell home-about-grid">
          <Reveal className="home-about-visual">
            <div className="home-about-art">
              <FieldArtwork className="home-about-svg" />
              <span>
                Agriculture.
                <br />
                Technology.
                <br />
                Business.
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="home-kicker">About the expo</p>
            <h2 id="about-title" className="home-heading">
              Connecting Nepal’s agriculture with <em>new technology.</em>
            </h2>
            <p className="home-lead">
              Nepal Agritech International Expo is an international B2B
              exhibition focused on agricultural innovation, farm mechanisation,
              inputs and allied technologies.
            </p>
            <p className="home-body">
              The {event.editionOrdinal} edition brings manufacturers,
              suppliers, technology providers and agricultural stakeholders
              together at {event.venue.full}, from {event.dateDisplay}.
            </p>
            <Link href="/about" className="home-text-link">
              About the exhibition <ArrowRight size={18} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="home-section home-sectors"
        aria-labelledby="sectors-title"
      >
        <div className="shell">
          <Reveal>
            <div className="home-section-heading">
              <div>
                <p className="home-kicker">Exhibition sectors</p>
                <h2 id="sectors-title" className="home-heading">
                  One expo.
                  <br />
                  <em>Six specialised shows.</em>
                </h2>
              </div>
              <p className="home-body">
                Discover dedicated exhibitions covering agriculture, poultry and
                livestock, dairy, machinery, rice and grain, and animal health.
              </p>
            </div>
          </Reveal>
          <div className="home-sector-grid">
            {sectors.map((sector, i) => (
              <Reveal
                key={sector.slug}
                delay={(i % 3) * 0.085}
                className="home-sector-item"
              >
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="home-sector-card"
                >
                  <div className="home-sector-photo">
                    <Image
                      src={sector.hero.src}
                      alt={sector.hero.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 29vw, (min-width: 640px) 46vw, 100vw"
                      style={{ objectPosition: sector.hero.position }}
                      className="object-cover"
                    />
                  </div>
                  <div className="home-sector-content">
                    <span className="home-sector-role">
                      {i === 0 ? "Core exhibition" : "Concurrent exhibition"}
                    </span>
                    <h3>{sector.name}</h3>
                    <span className="home-sector-arrow" aria-hidden>
                      <ArrowUpRight size={21} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link href="/sectors" className="home-text-link home-all-sectors">
              View all exhibition sectors <ArrowRight size={18} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="home-section home-opportunities on-dark"
        aria-labelledby="why-title"
      >
        <div className="shell">
          <Reveal>
            <div className="home-section-heading">
              <div>
                <p className="home-kicker home-kicker-light">Why Nepal</p>
                <h2 id="why-title" className="home-heading">
                  A platform for <em>agricultural business.</em>
                </h2>
              </div>
              <p className="home-body">
                Connect with the agricultural market through technology
                showcases, sourcing conversations and business partnerships.
              </p>
            </div>
          </Reveal>
          <div className="home-opportunity-grid">
            {opportunities.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.11}>
                <article className="home-opportunity">
                  <div className="home-icon">
                    <Icon size={29} strokeWidth={1.5} aria-hidden />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link
              href="/about#why-nepal"
              className="home-text-link home-light-link"
            >
              Explore the Nepal market <ArrowRight size={18} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="home-section home-participate"
        aria-labelledby="participate-title"
      >
        <div className="shell">
          <Reveal>
            <p className="home-kicker">Take part</p>
            <h2 id="participate-title" className="home-heading">
              Meet the industry. <em>Make connections.</em>
            </h2>
          </Reveal>
          <div className="home-participate-grid">
            {[
              {
                label: "For exhibitors",
                heading: "Showcase your technology",
                image: photos.expoBusinessDiscussion,
                alt: "Exhibitors and visitors in a business discussion",
                items: [
                  "Meet importers, distributors and potential buyers",
                  "Present products and agricultural technology",
                  "Explore distribution and business partnerships",
                ],
                href: "/exhibit",
                action: "Exhibitor information",
              },
              {
                label: "For visitors",
                heading: "Discover new solutions",
                image: photos.expoExhibitionAisle,
                alt: "Visitors exploring exhibition stands",
                items: [
                  "Compare machinery, inputs and allied technologies",
                  "Meet domestic and international suppliers",
                  "Connect with agricultural industry professionals",
                ],
                href: "/visit",
                action: "Visitor information",
              },
            ].map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 0.12}
                className="home-participate-item"
              >
                <article className="home-participate-card">
                  <div className="home-participate-photo">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="home-participate-copy">
                    <p className="home-kicker">{item.label}</p>
                    <h3>{item.heading}</h3>
                    <ul>
                      {item.items.map((text) => (
                        <li key={text}>
                          <Check size={18} aria-hidden />
                          {text}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="home-button home-button-green"
                    >
                      {item.action} <ArrowRight size={18} aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-section home-partners"
        aria-labelledby="partners-title"
      >
        <div className="shell">
          <Reveal>
            <div className="home-partner-heading">
              <p className="home-kicker">Organisers & industry support</p>
              <h2 id="partners-title" className="home-heading">
                Working together for <em>agriculture.</em>
              </h2>
              <p className="home-body">
                Jointly organised by{" "}
                {organisers.map((o) => o.name).join(" and ")}.
              </p>
            </div>
          </Reveal>
          <Reveal className="home-credentials">
            <Credentials showOrganisers headingLevel="h3" />
          </Reveal>
          <Reveal>
            <div className="home-footer-links">
              <Link href="/contact" className="home-text-link">
                Organiser contacts <ArrowRight size={17} aria-hidden />
              </Link>
              <Link href="/gallery" className="home-text-link">
                Previous edition gallery <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
