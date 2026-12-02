"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useAnimationControls, useInView, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Server-rendered content stays visible before hydration; only offscreen items are prepared. */
export function Reveal({ children, className, delay = 0, entrance = false }: {
  children: ReactNode; className?: string; delay?: number; entrance?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const inView = useInView(ref, { once: true, amount: "some", margin: "0px 0px -36px 0px" });
  const reduced = useReducedMotion();
  const played = useRef(false);
  const prepared = useRef(false);

  useEffect(() => {
    if (prepared.current || !ref.current) return;
    prepared.current = true;
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      played.current = true;
      return;
    }
    if (ref.current.getBoundingClientRect().top >= window.innerHeight) {
      controls.set({ opacity: 0, y: 36 });
    } else if (entrance) {
      played.current = true;
      void controls.start({ opacity: [0.55, 1], y: [20, 0], transition: { duration: 0.75, delay, ease } });
    } else {
      played.current = true;
    }
  }, [controls, reduced, delay, entrance]);

  useEffect(() => {
    if (reduced) {
      played.current = true;
      controls.stop();
      controls.set({ opacity: 1, y: 0 });
    } else if (inView && !played.current) {
      played.current = true;
      void controls.start({ opacity: 1, y: 0, transition: { duration: 0.78, delay, ease } });
    }
  }, [controls, inView, reduced, delay]);

  return (
    <div ref={ref} className={className} onFocusCapture={() => {
      played.current = true;
      controls.stop();
      controls.set({ opacity: 1, y: 0 });
    }}>
      <motion.div className="home-reveal" initial={false} animate={controls}>{children}</motion.div>
    </div>
  );
}

/** Original decorative illustration: a growing plant and its field contours. */
export function FieldArtwork({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });
  const reduced = useReducedMotion();
  const paths = [
    "M160 186 C155 140 162 84 160 31",
    "M160 120 C111 123 77 99 64 64 C110 61 144 83 160 120",
    "M160 91 C184 53 219 45 252 49 C239 83 205 102 160 91",
    "M160 156 C185 122 220 114 267 121 C245 151 204 169 160 156",
    "M160 55 C137 34 143 16 160 5 C180 22 180 41 160 55",
    "M12 195 Q160 126 308 195",
    "M12 218 Q160 149 308 218",
    "M12 241 Q160 172 308 241",
  ];
  return (
    <svg ref={ref} className={className} viewBox="0 0 320 250" fill="none" aria-hidden="true" focusable="false">
      <circle cx="160" cy="117" r="112" stroke="currentColor" strokeOpacity=".12" />
      <circle cx="160" cy="117" r="88" stroke="currentColor" strokeOpacity=".08" strokeDasharray="3 7" />
      {paths.map((d) => <path key={d} d={d} stroke="currentColor" strokeOpacity=".15" strokeWidth="1.5" />)}
      {paths.map((d, i) => (
        <motion.path key={d} d={d} stroke="currentColor" strokeWidth={i < 5 ? 2 : 1.25} strokeLinecap="round" strokeLinejoin="round"
          initial={false}
          animate={visible && !reduced ? { pathLength: [0, 1], opacity: [0.25, 0.9] } : { pathLength: 1, opacity: 0.35 }}
          transition={{ duration: reduced ? 0 : 1.25, delay: reduced ? 0 : i * 0.09, ease }} />
      ))}
    </svg>
  );
}
