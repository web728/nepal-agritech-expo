import { Mail, Phone } from "lucide-react";
import { contacts, mailto } from "@/content/site";

type Props = { subject: string; dark?: boolean };

/** Direct organiser contacts (brochure page 8). Phone + pre-addressed email, no forms. */
export function ContactCards({ subject, dark }: Props) {
  return (
    <ul className="grid gap-px overflow-hidden sm:grid-cols-2" style={{ background: dark ? "rgb(255 255 255 / 0.14)" : "var(--color-line)" }}>
      {contacts.map((c) => (
        <li key={c.email} className={`flex flex-col p-6 sm:p-8 ${dark ? "bg-navy" : "bg-white"}`}>
          <p className={`meta ${dark ? "text-gold" : "text-green"}`}>{c.location}</p>
          <p className={`title mt-3 ${dark ? "text-white" : "text-navy"}`}>{c.name}</p>
          <div className="mt-6 grid gap-2 text-[0.9375rem]">
            <a href={c.phoneHref} className={`group inline-flex min-h-11 items-center gap-3 font-semibold ${dark ? "text-white hover:text-gold" : "text-ink hover:text-green"}`}>
              <span className={`grid size-9 place-items-center ${dark ? "bg-white/10" : "bg-paper"}`}>
                <Phone className="size-4" aria-hidden />
              </span>
              <span>
                <span className="sr-only">Call </span>
                {c.phoneDisplay}
              </span>
            </a>
            <a href={mailto(c.email, subject)} className={`group inline-flex min-h-11 items-center gap-3 font-semibold ${dark ? "text-white hover:text-gold" : "text-ink hover:text-green"}`}>
              <span className={`grid size-9 place-items-center ${dark ? "bg-white/10" : "bg-paper"}`}>
                <Mail className="size-4" aria-hidden />
              </span>
              <span className="break-all">
                <span className="sr-only">Email </span>
                {c.email}
              </span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
