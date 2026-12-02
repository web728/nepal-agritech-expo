"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectorReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: "some", margin: "0px 0px -24px 0px" });
  const reduced = useReducedMotion();
  return (
    <motion.div ref={ref} className={className} initial={false}
      animate={visible && reduced === false ? { opacity: [0.3, 1], y: [30, 0] } : { opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.72, delay: visible && !reduced ? delay : 0, ease }}>
      {children}
    </motion.div>
  );
}

export function SectorFieldLines() {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  return <svg ref={ref} viewBox="0 0 360 160" fill="none" aria-hidden="true" focusable="false" className="sector-field-art">
    {Array.from({ length: 6 }, (_, i) => <motion.path key={i}
      d={`M-20 ${90+i*14} C85 ${-20+i*14} 210 ${190+i*14} 380 ${20+i*14}`}
      stroke="currentColor" strokeWidth="1.5" initial={false}
      animate={visible && reduced === false ? { pathLength: [0, 1], opacity: [0.2, 0.8] } : { pathLength: 1, opacity: 0.5 }}
      transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : i*0.08, ease }} />)}
  </svg>;
}
