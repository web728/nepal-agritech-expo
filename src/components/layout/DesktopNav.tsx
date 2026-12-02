"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { navigationGroups, type NavigationItem } from "@/content/site";
import { sectors } from "@/content/sectors";

const links: readonly NavigationItem[] = navigationGroups;

export function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const timer = useRef<number | undefined>(undefined);
  const hover = useRef<string | null>(null);
  if (pathname !== lastPath) { setLastPath(pathname); setOpen(null); }
  const clearTimer = () => window.clearTimeout(timer.current);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) { hover.current = null; return; }
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { window.clearTimeout(timer.current); setOpen(null); buttons.current[open]?.focus(); }
    };
    const pointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) { window.clearTimeout(timer.current); setOpen(null); }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", pointer);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", pointer); };
  }, [open]);
  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const close = () => { clearTimer(); hover.current = null; setOpen(null); };
  const enter = (group: string) => { clearTimer(); if (open !== group) hover.current = group; setOpen(group); };
  const leave = (group: string) => { clearTimer(); timer.current = window.setTimeout(() => { hover.current = null; setOpen(value => value === group ? null : value); }, 150); };
  const toggle = (group: string) => { clearTimer(); if (hover.current === group) { hover.current = null; setOpen(group); } else setOpen(value => value === group ? null : group); };
  return (
    <nav ref={navRef} aria-label="Main" className="hidden h-full xl:block">
      <ul className="flex h-full items-center gap-4 2xl:gap-7 whitespace-nowrap">
        {links.map(item => {
          const group = item.group;
          const selected = Boolean((item.href && active(item.href)) || item.children?.some(child => active(child.href)));
          if (!group) return <li key={item.label} className="flex h-full items-center" onMouseEnter={close}><Link href={item.href!} onClick={close} className="nav-link !text-sm" aria-current={selected ? "page" : undefined}>{item.label}</Link></li>;
          const expanded = open === group;
          return (
            <li key={group} className={`flex h-full items-center ${group === "sectors" ? "" : "relative"}`} onMouseEnter={() => enter(group)} onMouseLeave={() => leave(group)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) close(); }}>
              {item.href && <Link href={item.href} onClick={close} className={`nav-link !text-sm ${selected ? "!text-green" : ""}`} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>}
              <button ref={el => { buttons.current[group] = el; }} type="button" className={item.href ? "grid size-8 place-items-center text-ink/70 hover:text-green" : `nav-link !text-sm flex items-center gap-1 ${selected ? "!text-green" : ""}`} aria-expanded={expanded} aria-controls={`nav-panel-${group}`} aria-label={item.href ? `Show ${item.label} submenu` : undefined} onClick={() => toggle(group)}>
                {!item.href && item.label}<ChevronDown className={`size-4 motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {group === "sectors" ? <div id={`nav-panel-${group}`} hidden={!expanded} className="absolute inset-x-0 top-full whitespace-normal border-y border-line/80 bg-white shadow-[0_24px_48px_-24px_rgb(8_35_57/0.35)]">
<div className="shell grid grid-cols-12 gap-8 py-9">
                <div className="col-span-3 border-r border-line pr-8">
                  <p className="eyebrow">One expo, six shows</p>
                  <p className="title mt-4 text-navy">The core exhibition and five concurrent events under one roof.</p>
                  <Link href="/sectors" onClick={() => setOpen(null)} className="link-arrow mt-6 text-[0.9375rem]">All sectors <ArrowRight className="size-4" aria-hidden="true" /></Link>
                </div>
                <ul className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-1">
                  {sectors.map(s => <li key={s.slug}><Link href={`/sectors/${s.slug}`} onClick={() => setOpen(null)} className="group block border-t border-line py-4 transition-colors hover:border-current" style={{ color: s.accent }}>
                    <span className="meta block text-[0.6875rem] text-muted">{s.role}</span>
                    <span className="mt-1.5 flex items-center justify-between gap-3 text-[1.0625rem] font-semibold text-ink group-hover:text-current">{s.shortName}<ArrowRight className="size-4 opacity-0 motion-safe:transition-all group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" /></span>
                    <span className="mt-1 block text-[0.8125rem] leading-snug text-muted">{s.summary}</span>
                  </Link></li>)}
                </ul>
              </div>
              </div> : <div id={`nav-panel-${group}`} hidden={!expanded} className="absolute left-0 top-full z-10 min-w-60 rounded-b-xl border border-line bg-white p-2 shadow-lg whitespace-normal">
                <ul>
                  {item.href && <li><Link href={item.href} onClick={close} aria-current={active(item.href) ? "page" : undefined} className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-4 py-2 text-sm font-medium text-ink hover:bg-green/5 hover:text-green">{item.label} overview<ArrowRight className="size-4" aria-hidden="true" /></Link></li>}
                  {item.children?.map(child => <li key={child.href}><Link href={child.href} onClick={close} aria-current={active(child.href) ? "page" : undefined} className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-green/5 hover:text-green ${active(child.href) ? "bg-green/5 text-green" : "text-ink"}`}>{child.label}<ArrowRight className="size-4" aria-hidden="true" /></Link></li>)}
                </ul>
              </div>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
