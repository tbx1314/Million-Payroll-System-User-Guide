"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useRef } from "react";
import { EASE_OUT } from "@/lib/ease";

export interface ScrollRevealProps {
  /** Content to reveal when scrolled into view */
  children: ReactNode;
  /** Vertical slide distance in pixels before settling into place (default: 16) */
  y?: number;
  /** Starting enter blur in pixels, kept <= 10 for smooth rendering (default: 8) */
  blur?: number;
  /** Reveal transition duration in seconds (default: 0.6) */
  duration?: number;
  /** Delay before the reveal starts, in seconds (default: 0) */
  delay?: number;
  /** Classes merged onto the outer motion wrapper element */
  className?: string;
}

/**
 * Viewport-triggered wrapper that fades, slides up, and sharpens child content
 * once it enters the visible screen area.
 */
export function ScrollReveal({
  children,
  y = 16,
  blur = 8,
  duration = 0.6,
  delay = 0,
  className,
}: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // Trigger once when at least 30% of the element enters the viewport
  const inView = useInView(ref, { once: true, amount: 0.3 });

  // Fall back to a simple opacity fade when the user prefers reduced motion
  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, y, filter: `blur(${blur}px)` };
  const shown = reduce
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={inView ? shown : hidden}
      transition={{ duration, ease: EASE_OUT, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
