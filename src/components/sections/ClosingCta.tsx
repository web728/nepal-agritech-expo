import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { brochure, event } from "@/content/site";

type Props = {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
};

/** Harvest-gold closing band used at the foot of every page. */
export function ClosingCta({
  title = "Take your place at the 9th edition.",
  text = `Meet Nepal’s agricultural buyers, distributors and decision-makers at ${event.venue.name}, Kathmandu, on ${event.dateDisplay}.`,
  primary = { label: "Book a stand", href: "/exhibit#enquire" },
}: Props) {
  return (
    <section aria-labelledby="closing-cta" className="on-gold relative overflow-hidden bg-gold text-navy-950">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[38%] bg-[#f5c454] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] lg:block" />
      <div className="shell relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-8" data-reveal>
          <p className="meta text-navy-950/70">
            {event.editionLabel} · {event.dateDisplay} · {event.venue.name}, {event.venue.city}
          </p>
          <h2 id="closing-cta" className="headline mt-5 max-w-[16ch]">
            {title}
          </h2>
          <p className="lead mt-6 max-w-[38rem] text-navy-950/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch" data-reveal>
          <Link href={primary.href} className="btn btn--navy">
            {primary.label} <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href={brochure.href} download={brochure.fileName} className="btn btn--ghost border-navy-950/40">
            <Download className="size-4" aria-hidden /> {brochure.label} <span className="font-normal opacity-70">({brochure.size})</span>
          </a>
        </div>
      </div>
    </section>
  );
}
