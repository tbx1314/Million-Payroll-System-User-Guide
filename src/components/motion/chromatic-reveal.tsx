"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ElementType, useRef } from "react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface ChromaticTextRevealProps {
  text: string;
  as?: ElementType;
  /** Gradient colors along the sweeping edge. Defaults to Rockbell orange + warm amber tones. */
  colors?: readonly string[];
  /** Final text color after the sweep passes. */
  foregroundColor?: string;
  duration?: number;
  delay?: number;
  once?: boolean;
  amount?: "some" | "all" | number;
  className?: string;
}

const DEFAULT_COLORS = [
  "#F36F21", // Rockbell tangerine
  "#FF9E5E", // Warm amber highlight
  "#D94E1F", // Deep clay orange
  "#F36F21",
] as const;

export function ChromaticTextReveal({
  text,
  as: Comp = "span",
  colors = DEFAULT_COLORS,
  foregroundColor = "var(--foreground)",
  duration = 1.15,
  delay = 0,
  once = false,
  amount = 0.3,
  className,
}: ChromaticTextRevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount });

  if (reduce) {
    return <Comp className={className}>{text}</Comp>;
  }

  const spectrum = colors.join(", ");
  // Left side settles into solid foregroundColor; middle band carries the chromatic sweep; right side starts transparent.
  const backgroundImage = `linear-gradient(90deg, ${foregroundColor} 0%, ${foregroundColor} 36%, ${spectrum} 48%, transparent 56%, transparent 100%)`;

  return (
    <Comp ref={ref} className={cn("inline-block", className)}>
      <motion.span
        initial={{ backgroundPosition: "100% 0%" }}
        animate={
          inView
            ? { backgroundPosition: "0% 0%" }
            : { backgroundPosition: "100% 0%" }
        }
        transition={{
          duration,
          delay,
          ease: EASE_OUT,
        }}
        style={{
          backgroundImage,
          backgroundSize: "300% 100%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
        }}
        className="inline-block pb-0.5"
      >
        {text}
      </motion.span>
    </Comp>
  );
}
