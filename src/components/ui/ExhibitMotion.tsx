"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
const ease = [0.22, 1, 0.36, 1] as const;
export function ExhibitReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false}
    whileInView={reduced === true ? { opacity: 1, y: 0 } : { opacity: [0.15, 1], y: [32, 0] }}
    viewport={{ once: true, amount: "some", margin: "0px 0px -16px 0px" }}
    transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : delay, ease }}>
    {children}
  </motion.div>;
}
export function ExhibitFieldArt() {
  const reduced = useReducedMotion();
  return <motion.svg viewBox="0 0 360 180" fill="none" aria-hidden="true" focusable="false" className="ex-field-art" initial={false}>
    {Array.from({ length: 7 }, (_, i) => <motion.path key={i} d={`M-20 ${90+i*13} C100 ${-35+i*13} 220 ${185+i*13} 380 ${25+i*13}`} stroke="currentColor" strokeWidth="1.4" initial={false} whileInView={reduced === true ? { pathLength: 1 } : { pathLength: [0, 1] }} viewport={{ once: true, amount: "some" }} transition={{ duration: reduced ? 0 : 1.3, delay: reduced ? 0 : i*0.07, ease }} />)}
  </motion.svg>;
}
