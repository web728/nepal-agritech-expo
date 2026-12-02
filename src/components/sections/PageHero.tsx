import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId, type CSSProperties, type ReactNode } from "react";
import { CalendarDays, ChevronRight, MapPin } from "lucide-react";
import { event } from "@/content/site";
import { PageHeroMotion, HeroFieldLines } from "../ui/PageHeroMotion";
import "./page-hero.css";

type Crumb = { label: string; href?: string };
type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: { src: StaticImageData; alt: string; position?: string; caption?: string };
  crumbs: Crumb[];
  tone?: "paper" | "navy";
  accent?: string;
  badge?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, intro, image, crumbs, tone = "paper", accent, badge, children }: Props) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={`page-banner ${tone === "navy" ? "page-banner--deep" : ""}`} style={accent ? ({ "--pb-accent": accent } as CSSProperties) : undefined}>
      <div className="page-banner-stage on-dark">
        <figure className="page-banner-photo">
          <Image src={image.src} alt={image.alt} fill preload placeholder="blur" sizes="100vw" style={{ objectPosition: image.position ?? "50% 50%" }} />
          {image.caption && <figcaption className="sr-only">{image.caption}</figcaption>}
        </figure>
        <div className="page-banner-shade" aria-hidden="true" />
        {image.caption && <span className="page-banner-caption" aria-hidden="true">{image.caption}</span>}
        <div className="page-banner-art" aria-hidden="true"><HeroFieldLines /></div>
        <div className="shell page-banner-content">
          {badge && <div className="page-banner-badge">{badge}</div>}
          <p className="page-banner-kicker">{eyebrow}</p>
          <h1 id={titleId}>{title}</h1>
          <PageHeroMotion className="page-banner-rule"><span /></PageHeroMotion>
          {intro && <PageHeroMotion className="page-banner-intro" delay={0.08}>{intro}</PageHeroMotion>}
          {crumbs.length > 0 && <nav aria-label="Breadcrumb" className="page-banner-crumbs">
            <ol>{crumbs.map((c, i) => (
              <li key={`${i}-${c.label}`}>
                {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
                {c.href && i !== crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.label}</span>}
              </li>
            ))}</ol>
          </nav>}
        </div>
      </div>
      <div className="page-banner-bottom">
        <div className="shell page-banner-bottom-inner">
          <dl className="page-banner-facts">
            <div><CalendarDays size={21} aria-hidden="true" /><div><dt>Event dates</dt><dd>{event.dateDisplay}</dd></div></div>
            <div><MapPin size={21} aria-hidden="true" /><div><dt>Exhibition venue</dt><dd>{event.venue.full}</dd></div></div>
          </dl>
          {children && <PageHeroMotion className="page-banner-actions" delay={0.12}>{children}</PageHeroMotion>}
        </div>
      </div>
    </section>
  );
}
