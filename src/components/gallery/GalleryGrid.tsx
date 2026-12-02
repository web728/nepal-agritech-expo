"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { GalleryPhoto } from "./gallery-data";

export function GalleryGrid({ items }: { items: readonly GalleryPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{x:number;y:number} | null>(null);
  const open = active !== null;
  const current = active === null ? undefined : items[active];
  const move = (direction: number) => setActive(index => index === null || !items.length ? index : (index + direction + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      opener.current?.focus({ preventScroll: true });
    };
  }, [open]);

  function onTouchEnd(e: TouchEvent<HTMLDivElement>) {
    const start = touch.current;
    touch.current = null;
    const end = e.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
  }

  return <>
    <ul className="ag-gallery-grid">
      {items.map((item, i) => <motion.li key={`${typeof item.src === "string" ? item.src : item.src.src}-${i}`} className="ag-gallery-tile"
        initial={false} whileInView={reduced ? { opacity: 1, y: 0 } : { opacity: [0.35, 1], y: [24, 0] }}
        viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduced ? 0 : .65, delay: reduced ? 0 : (i % 3) * .07, ease: [.22, 1, .36, 1] }}>
        <figure><button type="button" className="ag-gallery-image" aria-label={`View larger: ${item.alt}`} onClick={e => { opener.current = e.currentTarget; setActive(i); }}>
          <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1100px) 50vw, (min-width: 640px) 50vw, 100vw" loading="lazy" placeholder={typeof item.src !== "string" && item.src.blurDataURL ? "blur" : "empty"} style={{ objectPosition: item.position ?? "center" }} />
          <span className="ag-gallery-expand" aria-hidden="true"><Maximize2 size={18} strokeWidth={1.8}/></span>
        </button>{item.caption && <figcaption>{item.caption}</figcaption>}</figure>
      </motion.li>)}
    </ul>
    <dialog ref={dialog} className="ag-gallery-dialog" aria-label="Exhibition photograph viewer" onCancel={e => { e.preventDefault(); setActive(null); }} onKeyDown={e => { if(e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); } }} onClick={e => { if(e.target === e.currentTarget) setActive(null); }}>
      <div className="ag-gallery-viewer">
        <button type="button" autoFocus className="ag-gallery-close ag-gallery-control" aria-label="Close photo viewer" onClick={() => setActive(null)}><X size={25}/></button>
        {items.length > 1 && <button type="button" className="ag-gallery-prev ag-gallery-control" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeft size={24}/></button>}
        <div className="ag-gallery-stage" onTouchStart={e => {const p=e.touches[0]; if(p) touch.current={x:p.clientX,y:p.clientY};}} onTouchEnd={onTouchEnd} onTouchCancel={() => {touch.current=null;}}>
          <AnimatePresence initial={false} mode="wait">
            {current && <motion.div className="ag-gallery-full" key={active} initial={reduced ? false : {opacity:0, scale:.985}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:.18}}>
              <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1280px) 1120px, 94vw" style={{objectFit:"contain"}} loading="eager" />
            </motion.div>}
          </AnimatePresence>
        </div>
        {items.length > 1 && <button type="button" className="ag-gallery-next ag-gallery-control" aria-label="Next photograph" onClick={() => move(1)}><ArrowRight size={24}/></button>}
        <p className="ag-gallery-caption" aria-live="polite">{current?.caption || current?.alt}</p>
      </div>
    </dialog>
  </>;
}
