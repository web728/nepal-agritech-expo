"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

// Keep server-rendered text visible; use a clear slide/opacity animation on entry.
export function AboutReveal({ children, className, delay = 0, entrance = false }: {
  children: ReactNode; className?: string; delay?: number; entrance?: boolean;
}) {
  const reduced = useReducedMotion();
  const target = { y: [28, 0], opacity: [0.35, 1], transition: { duration: 0.72, delay, ease } };
  return (
    <motion.div className={className} initial={false}
      animate={entrance && !reduced ? target : undefined}
      whileInView={!entrance && !reduced ? target : undefined}
      viewport={{ once: true, amount: "some", margin: "0px 0px -20px 0px" }}>
      {children}
    </motion.div>
  );
}

export function AboutFieldArt() {
  const reduced = useReducedMotion();
  const paths = [
    "M15 154 Q120 85 225 154", "M15 174 Q120 105 225 174", "M15 194 Q120 125 225 194",
    "M120 126 Q115 70 120 20", "M120 90 Q65 90 48 42 Q98 39 120 90",
    "M120 65 Q149 25 195 34 Q181 73 120 65", "M120 116 Q158 79 205 90 Q176 123 120 116",
  ];
  return (
    <svg className="about-field-art" viewBox="0 0 240 205" fill="none" aria-hidden="true" focusable="false">
      <circle cx="120" cy="102" r="94" stroke="currentColor" strokeOpacity=".18" />
      {paths.map(d => <path key={d} d={d} stroke="currentColor" strokeOpacity=".15" strokeWidth="1.5" />)}
      {paths.map((d, i) => <motion.path key={d} d={d} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" initial={false}
        whileInView={reduced ? undefined : { pathLength: [0, 1], opacity: [0.2, 0.85] }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.15, delay: i * .08, ease }} />)}
    </svg>
  );
}
