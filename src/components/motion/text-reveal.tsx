"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ElementType, useMemo, useRef } from "react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  /** Text string to split and animate */
  text: string;
  /** Semantic HTML tag or component to render as wrapper (default: "p") */
  as?: ElementType;
  /** Granularity of the reveal animation: word-by-word or character-by-character */
  split?: "word" | "char";
  /** Delay between each animated word or character, in seconds */
  stagger?: number;
  /** Initial delay before the first unit begins animating, in seconds */
  delay?: number;
  /** Starting blur radius in pixels before sharpening into focus */
  blur?: number;
  /** Starting vertical offset in pixels before sliding into place */
  y?: number;
  /** Whether the animation plays only once or replays every time it enters view */
  once?: boolean;
  /** IntersectionObserver threshold ("some", "all", or 0..1 ratio) */
  amount?: "some" | "all" | number;
  /** Classes merged onto the outer wrapper element */
  className?: string;
}

/**
 * Scroll-triggered text reveal that animates words or characters sequentially
 * with a staggered slide-up and blur-to-sharp transition.
 */
export function TextReveal({
  text,
  as: Comp = "p",
  split = "word",
  stagger = 0.045,
  delay = 0,
  blur = 6,
  y = 10,
  once = false,
  amount = 0.3,
  className,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount });

  // Pre-compute split tokens and their stagger indices outside render (React Compiler safe)
  const items = useMemo(() => {
    const rawUnits = split === "char" ? Array.from(text) : text.split(/(\s+)/);
    let count = 0;

    return rawUnits.map((unit) => {
      const isSpace = /^\s+$/.test(unit);
      // Whitespace preserves natural spacing without consuming a stagger delay slot
      const animatedIndex = isSpace ? -1 : count++;
      return { unit, isSpace, animatedIndex };
    });
  }, [text, split]);

  // Render static text immediately if the user prefers reduced motion
  if (reduce) {
    return <Comp className={className}>{text}</Comp>;
  }

  return (
    // aria-label ensures screen readers read the full sentence instead of individual spans
    <Comp ref={ref} aria-label={text} className={cn(className)}>
      {items.map(({ unit, isSpace, animatedIndex }, idx) => {
        if (isSpace) {
          return <span key={idx}>{unit}</span>;
        }

        return (
          <motion.span
            key={idx}
            aria-hidden="true"
            initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
            animate={
              inView
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y, filter: `blur(${blur}px)` }
            }
            transition={{
              duration: 0.45,
              delay: delay + animatedIndex * stagger,
              ease: EASE_OUT,
            }}
            className="inline-block will-change-transform"
          >
            {unit}
          </motion.span>
        );
      })}
    </Comp>
  );
}
