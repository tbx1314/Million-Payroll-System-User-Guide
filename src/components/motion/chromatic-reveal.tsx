"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ElementType, useRef } from "react";
import { EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface ChromaticTextRevealProps {
  /** Heading or label text to reveal with the gradient sweep */
  text: string;
  /** Semantic HTML tag or component to render as wrapper (default: "span") */
  as?: ElementType;
  /** Gradient colors along the sweeping edge. Defaults to Rockbell orange + warm amber tones. */
  colors?: readonly string[];
  /** Final solid text color after the sweep passes (default: "var(--foreground)") */
  foregroundColor?: string;
  /** Sweep animation duration in seconds (default: 1.15) */
  duration?: number;
  /** Delay before the sweep starts, in seconds (default: 0) */
  delay?: number;
  /** Whether the animation plays only once or replays every time it enters view */
  once?: boolean;
  /** IntersectionObserver threshold ("some", "all", or 0..1 ratio) */
  amount?: "some" | "all" | number;
  /** Classes merged onto the outer wrapper element */
  className?: string;
}

/** Default Rockbell orange-to-amber color band for the leading sweep edge */
const DEFAULT_COLORS = [
  "#F36F21", // Rockbell tangerine
  "#FF9E5E", // Warm amber highlight
  "#D94E1F", // Deep clay orange
  "#F36F21",
] as const;

/**
 * Viewport-triggered text reveal that sweeps a chromatic orange gradient across
 * clipped text before settling into solid Charcoal Ink (`foregroundColor`).
 */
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

  // Render plain static text immediately if the user prefers reduced motion
  if (reduce) {
    return <Comp className={className}>{text}</Comp>;
  }

  const spectrum = colors.join(", ");
  // Left side settles into solid foregroundColor; middle band carries the chromatic sweep; right side starts transparent
  const backgroundImage = `linear-gradient(90deg, ${foregroundColor} 0%, ${foregroundColor} 36%, ${spectrum} 48%, transparent 56%, transparent 100%)`;

  return (
    <Comp ref={ref} className={cn("inline-block", className)}>
      <motion.span
        // Pan a 300%-wide background gradient from right (100%) to left (0%) across the text mask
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
        // Slight bottom padding prevents descenders (g, y, p) from being clipped by `background-clip: text`
        className="inline-block pb-0.5"
      >
        {text}
      </motion.span>
    </Comp>
  );
}
