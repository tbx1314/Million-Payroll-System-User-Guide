"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ElementType, useMemo, useRef } from "react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  text: string;
  as?: ElementType;
  split?: "word" | "char";
  stagger?: number;
  delay?: number;
  blur?: number;
  y?: number;
  once?: boolean;
  amount?: "some" | "all" | number;
  className?: string;
}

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

  const items = useMemo(() => {
    const rawUnits = split === "char" ? Array.from(text) : text.split(/(\s+)/);
    let count = 0;

    return rawUnits.map((unit) => {
      const isSpace = /^\s+$/.test(unit);
      const animatedIndex = isSpace ? -1 : count++;
      return { unit, isSpace, animatedIndex };
    });
  }, [text, split]);

  if (reduce) {
    return <Comp className={className}>{text}</Comp>;
  }

  return (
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
