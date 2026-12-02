"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
const ease = [0.22, 1, 0.36, 1] as const;
export function PageHeroMotion({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} animate={reduced ? { opacity: 1, y: 0 } : { opacity: [0.45, 1], y: [18, 0] }} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease }}>{children}</motion.div>;
}
export function HeroFieldLines() {
  const reduced = useReducedMotion();
  const paths = ["M0 96 Q62 20 156 38", "M0 110 Q74 36 156 52", "M0 124 Q87 52 156 66", "M0 138 Q101 68 156 80"];
  return <svg viewBox="0 0 156 140" fill="none" aria-hidden="true" focusable="false">
    {paths.map((d, i) => <motion.path key={d} d={d} stroke="currentColor" strokeWidth="1.5" initial={false} animate={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: [0, 1], opacity: [0.3, 1] }} transition={{ duration: reduced ? 0 : 1.15, delay: reduced ? 0 : i * .12, ease }}/>) }
  </svg>;
}
