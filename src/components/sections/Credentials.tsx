import Image from "next/image";
import { organisers, promotedBy, supportedBy } from "@/content/site";

type Props = { showOrganisers?: boolean; headingLevel?: "h2" | "h3" };

/** Promoted by / Supported by / Jointly organised by — original marks on white, never recoloured. */
export function Credentials({ showOrganisers = false, headingLevel = "h2" }: Props) {
  const H = headingLevel;
  return (
    <div className="grid gap-px bg-line lg:grid-cols-12">
      <div className="bg-white p-6 sm:p-8 lg:col-span-4">
        <H className="meta text-muted">Promoted by</H>
        <div className="mt-6 flex items-center gap-5">
          <Image src={promotedBy.logo} alt="Emblem of the Government of Nepal" className="h-20 w-auto shrink-0" sizes="90px" />
          <p className="text-[0.9375rem] leading-snug">
            <span className="block font-semibold text-navy">{promotedBy.name}</span>
            {promotedBy.lines.map((l) => (
              <span key={l} className="mt-1 block text-muted">{l}</span>
            ))}
          </p>
        </div>
      </div>
      <div className="bg-white p-6 sm:p-8 lg:col-span-8">
        <H className="meta text-muted">Supported by</H>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 xl:grid-cols-6">
          {supportedBy.map((s) => (
            <li key={s.name} className="flex flex-col items-start gap-3">
              <div className="flex h-16 items-center">
                <Image src={s.logo} alt="" className="h-14 w-auto max-w-[5.5rem] object-contain" sizes="90px" />
              </div>
              <p className="text-[0.8125rem] leading-snug text-muted">
                {s.name}
                {"abbr" in s && s.abbr ? ` (${s.abbr})` : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>
      {showOrganisers && (
        <div className="bg-white p-6 sm:p-8 lg:col-span-12">
          <H className="meta text-muted">Jointly organised by</H>
          <ul className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">
            {organisers.map((o) => (
              <li key={o.name} className="flex items-center gap-4">
                <Image src={o.logo} alt={o.name} className="h-10 w-auto sm:h-12" sizes="220px" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
