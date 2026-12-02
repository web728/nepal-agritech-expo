'use client';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export function LeadReveal({children,className,delay=0}:{children:ReactNode;className?:string;delay?:number}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced?undefined:{opacity:[.45,1],y:[24,0]}} viewport={{once:true,amount:.12}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
export function LeadArtwork(){
  const reduced=useReducedMotion();
  return <svg className="ag-lead-venue-art" viewBox="0 0 420 100" fill="none" aria-hidden="true" focusable="false">{Array.from({length:5},(_,i)=><motion.path key={i} d={`M0 ${35+i*12} C120 ${-30+i*12} 240 ${105+i*12} 420 ${i*12}`} stroke="currentColor" strokeWidth="1.4" initial={false} whileInView={reduced?undefined:{pathLength:[0,1]}} viewport={{once:true}} transition={{duration:1.3,delay:i*.08}}/>)}</svg>;
}
