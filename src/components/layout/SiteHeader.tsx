import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { logos } from "@/content/images";
import { event, registration } from "@/content/site";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white shadow-sm">
      <div className="shell flex h-16 items-center justify-between gap-3 xl:h-20 xl:gap-4">
        <Link href="/" className="flex shrink-0 items-center rounded-sm" aria-label={`${event.name} — home`}>
          <Image src={logos.main} alt={event.fullTitle} className="h-10 w-auto max-w-[45vw] object-contain xl:h-[2.8rem] 2xl:h-[3.15rem]" sizes="(min-width: 1280px) 180px, 140px" loading="eager" />
        </Link>
        <DesktopNav />
        <div className="flex shrink-0 items-center gap-2">
          <Link href={registration.stand.href} className="btn btn--green hidden min-h-11 whitespace-nowrap px-4 text-sm xl:inline-flex motion-safe:hover:-translate-y-0.5 motion-safe:transition-transform">
            {registration.stand.label}<ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
