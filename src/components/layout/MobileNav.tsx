"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { contacts, event, navigationGroups, type NavigationItem } from "@/content/site";
import { sectors } from "@/content/sectors";

const links: readonly NavigationItem[] = navigationGroups;

export function MobileNav() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) { setLastPath(pathname); setOpen(false); }
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!open) { if (dialog.open) dialog.close(); return; }
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = previousOverflow; };
  }, [open]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const close = () => { setOpen(false); setExpanded(null); };
  return (
    <>
      <button type="button" className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold text-navy xl:hidden" aria-haspopup="dialog" aria-expanded={open} aria-controls="mobile-site-menu" onClick={() => setOpen(true)}>Menu <Menu className="size-6" aria-hidden="true" /></button>
      <dialog id="mobile-site-menu" ref={dialogRef} aria-label="Site menu" onClose={close} onCancel={close} className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy p-0 text-white backdrop:bg-navy-950/60 xl:hidden">
        <div className="shell flex min-h-full flex-col pb-10">
          <div className="flex h-16 items-center justify-between border-b border-white/15">
            <span className="meta text-gold">{event.editionLabel} · {event.dateShort}</span>
            <button type="button" className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 font-semibold" onClick={close} autoFocus>Close <X className="size-6" aria-hidden="true" /></button>
          </div>
          <nav aria-label="Mobile" className="mt-4">
            <ul>
              <li><Link href="/" onClick={close} className="flex min-h-14 items-center border-b border-white/10 text-[1.75rem] font-semibold [font-stretch:86%]" aria-current={pathname === "/" ? "page" : undefined}>Home</Link></li>
              {links.map(item => {
                const group = item.group;
                const selected = Boolean((item.href && isActive(item.href)) || item.children?.some(child => isActive(child.href)));
                const children = group === "sectors" ? sectors.map(s => ({ label: s.shortName, href: `/sectors/${s.slug}` })) : item.children ?? [];
                return <li key={item.label} className="border-b border-white/10">
                  <div className="flex min-h-14 items-center justify-between gap-2">
                    {item.href ? <Link href={item.href} onClick={close} aria-current={isActive(item.href) ? "page" : undefined} className={`flex min-h-14 flex-1 items-center text-[1.75rem] font-semibold ${selected ? "text-gold" : ""}`}>{item.label}</Link> : <button type="button" className={`flex min-h-14 flex-1 items-center text-left text-[1.75rem] font-semibold ${selected ? "text-gold" : ""}`} aria-expanded={expanded === group} aria-controls={`mobile-panel-${group}`} onClick={() => setExpanded(value => value === group ? null : group!)}>{item.label}</button>}
                    {group ? <button type="button" aria-label={`Toggle ${item.label} submenu`} aria-expanded={expanded === group} aria-controls={`mobile-panel-${group}`} onClick={() => setExpanded(value => value === group ? null : group)} className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/15"><ChevronDown className={`size-5 motion-safe:transition-transform ${expanded === group ? "rotate-180" : ""}`} aria-hidden="true" /></button> : <ArrowRight className="size-5 text-white/50" aria-hidden="true" />}
                  </div>
                  {group && <ul id={`mobile-panel-${group}`} hidden={expanded !== group} className="pb-3 pl-4">
                    {children.map(child => <li key={child.href}><Link href={child.href} onClick={close} aria-current={isActive(child.href) ? "page" : undefined} className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2 text-base ${isActive(child.href) ? "text-gold" : "text-white/85 hover:bg-white/10"}`}>{child.label}<ArrowRight className="size-4" aria-hidden="true" /></Link></li>)}
                  </ul>}
                </li>;
              })}
            </ul>
          </nav>
          <div className="mt-auto pt-10 text-[0.9375rem] text-white/75"><p className="text-white">{event.venue.full}</p><ul className="mt-3 grid gap-1">{contacts.map(c => <li key={c.email}><a href={c.phoneHref} className="inline-flex min-h-10 items-center hover:text-gold">{c.phoneDisplay}</a><span className="text-white/40"> · {c.location}</span></li>)}</ul></div>
        </div>
      </dialog>
    </>
  );
}
