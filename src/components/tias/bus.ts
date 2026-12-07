import type { Stimulus } from "./useTias";

/*
 * A tiny window event channel so any client component can tell Tias something
 * happened (the contact form was sent, a new section scrolled into view…) without
 * knowing where she lives or importing her state.
 */
const EVENT = "tias:stimulus";

/** Tell Tias something happened. Safe to call anywhere on the client. */
export function tellTias(stimulus: Stimulus) {
  window.dispatchEvent(new CustomEvent<Stimulus>(EVENT, { detail: stimulus }));
}

/** Subscribe to what the rest of the site tells Tias. Returns an unsubscribe function. */
export function listenTias(handler: (stimulus: Stimulus) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<Stimulus>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
