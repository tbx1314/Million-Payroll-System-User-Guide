"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { SPRING_MOUSE } from "@/lib/ease";
import { useHoverCapable } from "@/lib/hooks/use-hover-capable";
import { cn } from "@/lib/utils";

export interface TiltCardProps {
  children: ReactNode;
  /** Tilt range edge to edge, in degrees, so each edge leans half of it. Default: 12 */
  max?: number;
  /** Classes merged onto the root element. */
  className?: string;
}

/**
 * Interactive 3D perspective card that tilts toward the user's cursor on hover
 * and springs smoothly back to flat when the pointer leaves.
 */
export function TiltCard({ children, max = 12, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();

  // Disable tilt on touchscreens (prevents stuck hover states) and when reduced motion is enabled
  const enabled = !reduce && canHover;

  // Raw rotation angles (in degrees) driven by cursor coordinates
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  // Spring-smoothed rotation values for natural follow-through
  const srx = useSpring(rx, SPRING_MOUSE);
  const sry = useSpring(ry, SPRING_MOUSE);

  // Map normalized cursor position (0..1) inside the card to [-max/2, +max/2] degrees
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !enabled) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    ry.set((px - 0.5) * max);
    rx.set((0.5 - py) * max);
  };

  // Reset tilt back to flat (0deg) when the pointer exits the card
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  // Combine perspective depth and spring rotations into a single GPU-accelerated transform
  const transform = useMotionTemplate`perspective(1000px) rotateX(${srx}deg) rotateY(${sry}deg)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform, transformStyle: "preserve-3d" }}
      className={cn(
        "relative overflow-hidden rounded-2xl will-change-transform",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
