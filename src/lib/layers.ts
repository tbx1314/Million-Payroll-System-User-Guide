export interface Layer {
  /** Whether this overlay layer can be dismissed by pressing the Escape key (default: true) */
  escape?: boolean;
}

/** LIFO stack of currently mounted overlay layers, ordered from bottom to top */
const stack: Layer[] = [];

/** Maps each Escape keydown event to the single topmost layer authorized to handle it */
const escapeOwners = new WeakMap<Event, Layer | undefined>();

/** Tracks whether the global capture-phase keydown listener has been attached */
let listening = false;

/** Returns the topmost open layer that accepts Escape dismissal, if any */
function innermostEscapeLayer() {
  for (let index = stack.length - 1; index >= 0; index--) {
    if (stack[index].escape !== false) return stack[index];
  }
  return undefined;
}

/**
 * Capture-phase listener that snapshots which layer owns an Escape keypress
 * before any bubble-phase component handlers run or mutate the stack.
 */
function recordEscapeOwner(event: KeyboardEvent) {
  if (event.key === "Escape") escapeOwners.set(event, innermostEscapeLayer());
}

/**
 * Pushes an overlay `layer` onto the active stack and returns a cleanup function
 * that removes it when the overlay closes or unmounts.
 */
export function openLayer(layer: Layer) {
  if (!listening) {
    document.addEventListener("keydown", recordEscapeOwner, true);
    listening = true;
  }
  stack.push(layer);
  return () => {
    const index = stack.indexOf(layer);
    if (index !== -1) stack.splice(index, 1);
  };
}

/**
 * Checks whether `layer` is the designated topmost owner of the given Escape `event`,
 * ensuring nested overlays (e.g., a modal inside a drawer) dismiss one at a time.
 */
export function ownsEscape(layer: Layer, event: KeyboardEvent) {
  if (event.defaultPrevented) return false;
  const owner = escapeOwners.has(event)
    ? escapeOwners.get(event)
    : innermostEscapeLayer();
  return owner === layer;
}
