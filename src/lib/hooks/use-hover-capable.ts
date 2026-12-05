"use client";

import { useEffect, useState } from "react";

/**
 * Returns true only on devices that have a true hover (mouse / trackpad).
 * Touch devices fire phantom `:hover` on tap that sticks until tap-elsewhere
 * - gate hover-only effects (scale lifts, magnetic pulls) behind this.
 */
export function useHoverCapable() {
  // Default to false on initial render to keep SSR/hydration safe
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    // Guard against non-browser environments or older browsers without matchMedia
    if (typeof window === "undefined" || !window.matchMedia) return;

    // Query for primary input devices supporting true hover and fine pointer precision
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");

    // Sync state immediately and listen for dynamic input changes (e.g. docking a tablet)
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener?.("change", update);

    return () => mq.removeEventListener?.("change", update);
  }, []);

  return canHover;
}
