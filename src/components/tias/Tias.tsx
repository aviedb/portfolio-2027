"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { tias, type Mood } from "@/content/tias";
import { frameMs, getFrame, type Frame } from "./art";
import { useTiasSenses } from "./senses";
import { bellyLevel, useTias, type TiasActions, type TiasState } from "./useTias";

/*
 * Tias, the grumpy kitten.
 *   Desktop: a fixed panel at the bottom of the profile sidebar (the profile scrolls above her).
 *   Mobile:  a small face docked in the bottom-right corner; tapping it opens the full
 *            panel above it, where she can be poked, petted and fed. She ducks out of
 *            the way of the footer and the on-screen keyboard.
 * One state machine drives both, so she's in the same mood whichever one you see.
 * What she notices around the site (typing, navigating, links…) lives in senses.ts.
 */
export function Tias() {
  const { state, actions } = useTias();
  const reducedMotion = useReducedMotion();
  const t = useAnimationTick(state.since, frameMs[state.mood], !reducedMotion);
  const look = useTiasSenses(actions);

  const frame = getFrame(state.mood, t, look);

  return (
    <>
      <section
        aria-label={`${tias.name}, the kitten`}
        className="hidden shrink-0 border-t border-line px-7 pt-3 pb-4 lg:block"
      >
        <Card state={state} frame={frame} actions={actions} />
      </section>
      <MobileDock state={state} frame={frame} actions={actions} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Panel                                                               */
/* ------------------------------------------------------------------ */

const dotClass: Record<Mood, string> = {
  sleeping: "bg-dim",
  waking: "bg-muted",
  idle: "bg-muted",
  curious: "bg-text",
  annoyed: "bg-accent/60",
  angry: "bg-accent motion-safe:animate-blink",
  hungry: "bg-accent",
  eating: "bg-text",
  happy: "bg-accent",
  watching: "bg-text",
};

const buttonClass =
  "h-6 rounded-chip border border-line-strong px-2.5 font-mono text-2xs leading-[22px] text-soft transition-colors hover:border-line-heavy hover:bg-chip hover:text-text disabled:opacity-40";

type CardProps = {
  state: TiasState;
  frame: Frame;
  actions: TiasActions;
  onClose?: () => void;
};

function Card({ state, frame, actions, onClose }: CardProps) {
  const mood = tias.moods[state.mood];
  const cells = 6;
  const full = Math.round(bellyLevel(state) * cells);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between font-mono text-2xs leading-6 text-muted">
        <span>{tias.path}</span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-1.5 rounded-full ${dotClass[state.mood]}`} />
            {mood}
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={tias.actions.close}
              className="-mr-1.5 size-6 rounded-chip text-xs leading-6 text-muted hover:bg-chip hover:text-text"
            >
              x
            </button>
          )}
        </span>
      </div>

      {/* The kitten herself: tap/click to poke. A real <button> for keyboard and screen
          readers, but styled as plain art: no hover state, no pointer, no tap flash. */}
      <button
        type="button"
        data-tias // senses.ts uses this to find her on screen
        onClick={actions.poke}
        aria-label={tias.actions.poke.replace("{mood}", mood)}
        className="cursor-default touch-manipulation text-left select-none [-webkit-tap-highlight-color:transparent]"
      >
        <span
          aria-hidden="true"
          className="mx-auto block w-fit font-mono text-[12px] leading-[15px] whitespace-pre"
        >
          <span className="block text-accent">{frame.fx || " "}</span>
          <span className={`block ${state.mood === "angry" ? "text-accent" : "text-soft"}`}>
            {frame.body.join("\n")}
          </span>
        </span>
      </button>

      {/* Two lines tall, so the panel doesn't jump when she says something longer. */}
      <p className="line-clamp-2 min-h-12 font-mono text-xs text-soft">
        <span aria-hidden="true" className="text-accent">
          {">"}{" "}
        </span>
        {state.line}
      </p>
      {/* Only her replies to the visitor are announced, not the idle chatter. */}
      <p aria-live="polite" className="sr-only">
        {state.reply}
      </p>

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-2xs leading-6 whitespace-pre text-muted">
          belly{" "}
          <span aria-hidden="true">
            [<span className="text-accent">{state.ready ? "#".repeat(full) : ""}</span>
            {"·".repeat(state.ready ? cells - full : cells)}]
          </span>
          <span className="sr-only">{state.ready ? `${Math.round((full / cells) * 100)}% full` : ""}</span>
        </span>
        <span className="flex gap-1.5">
          <button type="button" onClick={actions.pet} disabled={!state.ready} className={buttonClass}>
            {tias.actions.pet}
          </button>
          <button type="button" onClick={actions.feed} disabled={!state.ready} className={buttonClass}>
            {tias.actions.feed}
          </button>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile dock                                                         */
/* ------------------------------------------------------------------ */

function MobileDock({ state, frame, actions }: Omit<CardProps, "onClose">) {
  const [open, setOpen] = useState(false);
  const tucked = useTucked();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const hidden = tucked && !open;

  // Close on Escape or a tap anywhere else.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const mood = tias.moods[state.mood];

  return (
    <div
      ref={rootRef}
      inert={hidden}
      className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2 transition duration-300 lg:hidden motion-reduce:transition-none ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : ""
      }`}
    >
      {open && (
        <div
          id={panelId}
          role="region"
          aria-label={`${tias.name}, the kitten`}
          className="frame frame-strong w-[min(18rem,calc(100vw-2rem))] rounded-panel bg-panel px-4 pt-2 pb-3 shadow-2xl shadow-black/60"
        >
          <Card state={state} frame={frame} actions={actions} onClose={() => setOpen(false)} />
        </div>
      )}
      <button
        type="button"
        data-tias
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={tias.actions.open.replace("{mood}", mood)}
        onClick={() => setOpen(!open)}
        className={`frame frame-strong flex h-10 touch-manipulation items-center gap-2 rounded-control bg-panel/95 px-3 font-mono text-xs whitespace-pre shadow-lg shadow-black/50 backdrop-blur ${
          state.mood === "angry" ? "text-accent" : "text-soft"
        }`}
      >
        <span aria-hidden="true" className={`size-1.5 rounded-full ${dotClass[state.mood]}`} />
        <span aria-hidden="true">{frame.face}</span>
      </button>
    </div>
  );
}

/**
 * True while the dock would get in the way: the footer is on screen (its links sit
 * where she does) or the visitor is typing (the on-screen keyboard pushes her up).
 */
function useTucked() {
  const [footerVisible, setFooterVisible] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("body > footer");
    const observer = footer
      ? new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting))
      : null;
    if (footer) observer?.observe(footer);

    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input, textarea, select, [contenteditable]");
    const onFocusIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      observer?.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return footerVisible || typing;
}

/* ------------------------------------------------------------------ */
/* Animation                                                           */
/* ------------------------------------------------------------------ */

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Animation frame number within the current mood (0 when the mood starts, or always 0 if disabled). */
function useAnimationTick(since: number, ms: number, enabled: boolean) {
  const [clock, setClock] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setClock(Date.now()), ms);
    return () => window.clearInterval(id);
  }, [ms, enabled]);
  return enabled ? Math.max(0, Math.floor((clock - since) / ms)) : 0;
}
