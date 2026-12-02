import Link from "next/link";
import { CalendarDays, Download, MapPin } from "lucide-react";
import { brochure, event } from "@/content/site";

export function UtilityBar() {
  return (
    <div className="on-dark bg-navy-950 text-white">
      <div className="shell flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium">
          <span className="whitespace-nowrap font-semibold text-gold">{event.editionLabel}</span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <CalendarDays className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span><time dateTime={event.startDate}>{event.dayRange.split("–")[0]}</time>–<time dateTime={event.endDate}>{event.dayRange.split("–")[1]} {event.monthYear}</time></span>
          </span>
          <a href={event.venue.mapUrl} className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-gold motion-reduce:transition-none">
            <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className="lg:hidden">{event.venue.city}, {event.venue.country}</span>
            <span className="hidden lg:inline">{event.venue.full}</span>
          </a>
        </div>
        <Link href={brochure.href} className="inline-flex min-h-9 items-center gap-2 font-semibold text-gold transition-colors hover:text-white motion-reduce:transition-none">
          <Download className="size-4 shrink-0" aria-hidden="true" />
          {brochure.label}
          <span className="hidden font-normal text-white/70 xl:inline">({brochure.size})</span>
        </Link>
      </div>
    </div>
  );
}
