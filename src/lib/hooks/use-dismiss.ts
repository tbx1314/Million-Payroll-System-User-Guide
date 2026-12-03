"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { type Layer, openLayer, ownsEscape } from "@/lib/layers";

export function useDismiss(open: boolean, onDismiss: () => void) {
  const dismissRef = useRef(onDismiss);
  useLayoutEffect(() => {
    dismissRef.current = onDismiss;
  });

  useEffect(() => {
    if (!open) return;

    const layer: Layer = { escape: true };
    const closeLayer = openLayer(layer);

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !ownsEscape(layer, event)) return;
      event.preventDefault();
      dismissRef.current();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      closeLayer();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
}
