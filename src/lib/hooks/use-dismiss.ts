"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { type Layer, openLayer, ownsEscape } from "@/lib/layers";

/**
 * Registers an Escape-key dismissal handler on the global overlay layer stack
 * while `open` is true, ensuring only the topmost active layer responds to Escape.
 */
export function useDismiss(open: boolean, onDismiss: () => void) {
  // Store the latest `onDismiss` callback in a ref so the keydown listener
  // does not need to re-subscribe whenever the callback identity changes
  const dismissRef = useRef(onDismiss);
  useLayoutEffect(() => {
    dismissRef.current = onDismiss;
  });

  useEffect(() => {
    if (!open) return;

    // Push this overlay onto the layer stack so nested overlays close in order
    const layer: Layer = { escape: true };
    const closeLayer = openLayer(layer);

    // Dismiss only if this layer currently owns the Escape key event
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !ownsEscape(layer, event)) return;
      event.preventDefault();
      dismissRef.current();
    };

    window.addEventListener("keydown", onKey);

    // Pop the layer and remove the listener when closed or unmounted
    return () => {
      closeLayer();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
}
