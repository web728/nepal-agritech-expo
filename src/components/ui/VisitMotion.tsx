"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
const ease = [0.22, 1, 0.36, 1] as const;
export function VisitReveal({children, className, delay = 0}: {children: ReactNode; className?: string; delay?: number}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false}
    whileInView={reduced ? {opacity: 1, y: 0} : {opacity: [0.25, 1], y: [30, 0]}}
    viewport={{once: true, amount: "some"}}
    transition={{duration: reduced ? 0 : 0.7, delay: reduced ? 0 : delay, ease}}>{children}</motion.div>;
}
export function VisitRouteArt() {
  const reduced = useReducedMotion();
  return <motion.svg className="visit-route-art" viewBox="0 0 320 160" fill="none" aria-hidden="true" focusable="false" initial={false}>
    {[0,1,2,3,4].map(i => <path key={i} d={`M-10 ${80+i*16} Q120 ${-12+i*16} 330 ${55+i*16}`} stroke="currentColor" strokeOpacity=".18" strokeWidth="1.2" />)}
    <motion.path d="M35 121 C80 121 69 51 130 68 S205 138 253 47" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" initial={false} whileInView={reduced ? {pathLength: 1} : {pathLength: [0,1]}} viewport={{once:true}} transition={{duration: reduced ? 0 : 1.3, ease}} />
    <circle cx="35" cy="121" r="5" fill="currentColor" />
    <motion.g initial={false} whileInView={reduced ? {opacity:1,y:0} : {opacity:[0,1],y:[-12,0]}} viewport={{once:true}} transition={{duration:reduced?0:.55,delay:reduced?0:.75,ease}}><path d="M253 47 C253 47 235 28 235 17 A18 18 0 0 1 271 17 C271 28 253 47 253 47Z" fill="currentColor"/><circle cx="253" cy="17" r="6" fill="#0d3524"/></motion.g>
  </motion.svg>;
}
