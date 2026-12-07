"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/site";
import type { Look } from "./art";
import { listenTias } from "./bus";
import type { TiasActions } from "./useTias";

/*
 * Everything Tias notices around the site. Each sense turns a browser event into a
 * stimulus; the state machine (useTias) decides whether she cares.
 *
 *   eyes     cursor position (desktop), the field being typed in
 *   pointer  cursor close to her → curious
 *   scroll   scrolling fast → curious
 *   files    opening another file (route change)
 *   typing   typing in any form (the contact form)
 *   links    downloading the CV, mailto: links, links that leave the site
 *   copy     copying text (or the email address)
 *   name     hovering a link with her name in it (the avied-tias.love email)
 *   back     returning to the tab after a while
 *   bus      whatever other components tell her (contact form result, sections)
 */

const AWAY_FOR = 60_000; // "back" only counts after a minute away
const TYPING_THROTTLE = 300;

/** Where she is on screen: the desktop drawing or the mobile dock, whichever is visible. */
function whereIsTias() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-tias]")) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0) return rect;
  }
  return null;
}

/** -1 / 0 / 1: is `x` left of her, roughly level, or right of her? */
function directionTo(x: number, rect: DOMRect): Look {
  const dx = x - (rect.left + rect.width / 2);
  return dx < -80 ? -1 : dx > 80 ? 1 : 0;
}

/** Wires up all her senses. Returns where she's looking. */
export function useTiasSenses(actions: TiasActions): Look {
  const [look, setLook] = useState<Look>(0);

  usePointer(actions, setLook);
  useFastScroll(actions);
  useFiles(actions);
  useSiteEvents(actions, setLook);

  return look;
}

/** Desktop: side-eyes the cursor, and gets curious when it comes close ("is that… a mouse?"). */
function usePointer(actions: TiasActions, setLook: (look: Look) => void) {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;

    const update = () => {
      frame = 0;
      const r = whereIsTias();
      if (!r) return;
      setLook(directionTo(x, r));
      const near = x > r.left - 48 && x < r.right + 48 && y > r.top - 48 && y < r.bottom + 48;
      if (near) actions.notice("pointer");
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [actions, setLook]);
}

/** Scrolling fast (about a screen and a half within a second) makes her wonder where you're going. */
function useFastScroll(actions: TiasActions) {
  useEffect(() => {
    let lastY = window.scrollY;
    let windowStart = 0;
    let travelled = 0;

    const onScroll = () => {
      const now = performance.now();
      if (now - windowStart > 1000) {
        windowStart = now;
        travelled = 0;
      }
      travelled += Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      if (travelled > window.innerHeight * 1.5) {
        travelled = 0;
        actions.notice("scroll");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [actions]);
}

/** Opening another file (she lives in the layout, so she sees every route change). */
function useFiles(actions: TiasActions) {
  const pathname = usePathname();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    // The first render is just the page loading, not a navigation.
    if (previous.current !== null && previous.current !== pathname) {
      actions.react({ kind: "file", href: pathname });
    }
    previous.current = pathname;
  }, [pathname, actions]);
}

const isTextField = (el: EventTarget | null): el is HTMLInputElement | HTMLTextAreaElement =>
  (el instanceof HTMLInputElement && !["checkbox", "radio", "hidden", "submit"].includes(el.type)) ||
  el instanceof HTMLTextAreaElement;

/** Document-level events: typing, link clicks, copying, her name, coming back to the tab. */
function useSiteEvents(actions: TiasActions, setLook: (look: Look) => void) {
  useEffect(() => {
    let lastTyping = 0;
    let hiddenAt = 0;

    const onInput = (e: Event) => {
      const field = e.target;
      if (!isTextField(field) || !field.form) return;
      const now = performance.now();
      if (now - lastTyping < TYPING_THROTTLE) return;
      lastTyping = now;

      // Look at the field being typed in.
      const tias = whereIsTias();
      if (tias) {
        const box = field.getBoundingClientRect();
        setLook(directionTo(box.left + box.width / 2, tias));
      }

      const text = [...field.form.elements]
        .filter(isTextField)
        .map((el) => el.value)
        .join(" ");
      actions.react({ kind: "typing", length: text.length, mentionsName: /\btias\b/i.test(text) });
    };

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      if (link.hasAttribute("download")) actions.react({ kind: "link", link: "cv" });
      else if (link.protocol === "mailto:") actions.react({ kind: "link", link: "mail" });
      else if (link.target === "_blank" || link.origin !== window.location.origin) {
        actions.react({ kind: "link", link: "external" });
      }
    };

    const onCopy = () => {
      const text = String(document.getSelection() ?? "");
      if (text.trim()) actions.react({ kind: "copy", email: text.includes(profile.email) });
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if ((e.target as Element | null)?.closest?.('a[href*="tias"]')) actions.react({ kind: "name" });
    };

    const onVisibility = () => {
      if (document.hidden) hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt > AWAY_FOR) actions.react({ kind: "back" });
    };

    document.addEventListener("input", onInput);
    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("copy", onCopy);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("visibilitychange", onVisibility);
    const unlisten = listenTias(actions.react);
    return () => {
      document.removeEventListener("input", onInput);
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("visibilitychange", onVisibility);
      unlisten();
    };
  }, [actions, setLook]);
}
