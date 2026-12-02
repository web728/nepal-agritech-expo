import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Sector } from "@/content/sectors";

type Props = { items: Sector[]; startAt?: number; headingLevel?: "h3" | "h2" };

/** Editorial index of the concurrent events: numbered rows with official logos and a photo reveal on hover. */
export function ShowRows({ items, startAt = 2, headingLevel = "h3" }: Props) {
  const H = headingLevel;
  return (
    <ol className="border-b border-line">
      {items.map((s, i) => (
        <li key={s.slug} data-reveal>
          <Link
            href={`/sectors/${s.slug}`}
            className="group relative grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 border-t border-line py-6 transition-colors duration-300 hover:bg-white sm:grid-cols-[3.5rem_10rem_1fr_auto] sm:gap-x-8 sm:py-7 lg:grid-cols-[4rem_12rem_1fr_13rem_auto]"
            style={{ "--accent": s.accent } as React.CSSProperties}
          >
            <span aria-hidden className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-y-100" />
            <span className="numeral hidden pl-4 text-[1.75rem] font-semibold text-muted/45 transition-colors duration-300 group-hover:text-[var(--accent)] sm:block">
              {String(i + startAt).padStart(2, "0")}
            </span>
            <span className="flex h-20 w-28 items-center justify-center bg-white p-2 ring-1 ring-line sm:h-24 sm:w-40 lg:w-48">
              <Image src={s.logo} alt="" className="max-h-full w-auto object-contain" sizes="190px" />
            </span>
            <div className="min-w-0">
              <span className="meta block text-[0.6875rem] text-muted">{s.role}</span>
              <H className="title mt-1.5 text-navy transition-colors duration-300 group-hover:text-[var(--accent)]">{s.name}</H>
              <span className="mt-2 block max-w-[34rem] text-[0.9375rem] leading-snug text-muted">{s.summary}</span>
            </div>
            <span className="relative hidden aspect-[3/2] w-full overflow-hidden bg-sand lg:block">
              <Image
                src={s.hero.src}
                alt=""
                fill
                sizes="208px"
                className="object-cover grayscale-[35%] transition-all duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0"
                style={{ objectPosition: s.hero.position }}
              />
            </span>
            <span className="col-span-2 flex items-center gap-2 text-[0.875rem] font-semibold text-navy sm:col-span-1 sm:pr-4">
              <span className="sm:sr-only">Explore {s.shortName}</span>
              <span className="grid size-10 place-items-center border border-line transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
