import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { sectors } from "@/content/sectors";
import { ProfileList } from "./ProfileList";

type Props = { kind: "exhibitors" | "visitors" };

/** Native <details> accordions — keyboard accessible and fully functional without JavaScript. */
export function SectorDisclosures({ kind }: Props) {
  return (
    <div className="border-b border-line">
      {sectors.map((s, i) => (
        <details key={s.slug} className="disclosure group border-t border-line" open={i === 0}>
          <summary className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 sm:gap-6">
            <span className="flex h-14 w-24 items-center justify-center bg-white p-1.5 ring-1 ring-line sm:w-32">
              <Image src={s.logo} alt="" className="max-h-full w-auto object-contain" sizes="130px" />
            </span>
            <span>
              <span className="block font-semibold leading-snug text-navy sm:text-[1.125rem]">{s.name}</span>
              <span className="mt-0.5 block text-[0.8125rem] text-muted">
                {s.role} · {(kind === "exhibitors" ? s.exhibitors : s.visitors).length} {kind === "exhibitors" ? "exhibitor" : "visitor"} categories
              </span>
            </span>
            <span className="grid size-10 place-items-center border border-line text-navy" style={{ color: s.accent }}>
              <Plus className="disclosure-icon size-5" aria-hidden />
            </span>
          </summary>
          <div className="pb-8 sm:pl-[9.5rem]">
            <ProfileList items={kind === "exhibitors" ? s.exhibitors : s.visitors} accent={s.accent} columns={2} />
            <Link href={`/sectors/${s.slug}`} className="link-arrow mt-5 text-[0.9375rem]">
              About {s.shortName} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}
