"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { tellTias } from "./tias/bus";

const ActiveSectionContext = createContext<string | null>(null);

/** The id of the section currently on screen (or null before any is observed). */
export function useActiveSection() {
  return useContext(ActiveSectionContext);
}

type ProviderProps = {
  /** Section ids to observe, in page order. */
  ids: readonly string[];
  children: React.ReactNode;
};

/**
 * Watches the given sections with a single IntersectionObserver and exposes the
 * active one. A section is "active" while it crosses a thin band ~40% down the
 * viewport; when several do, the one furthest down the page wins.
 */
export function ActiveSectionProvider({ ids, children }: ProviderProps) {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();

    const pick = () => {
      // At the very bottom the last section may be too short to reach the band.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActive(ids[ids.length - 1]);
        return;
      }
      for (let i = ids.length - 1; i >= 0; i--) {
        if (visible.has(ids[i])) {
          setActive(ids[i]);
          return;
        }
      }
      // Above the first section (e.g. the hero): highlight the first one.
      const first = elements[0];
      if (first.getBoundingClientRect().top > window.innerHeight * 0.4) {
        setActive(ids[0]);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        pick();
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", pick, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pick);
    };
  }, [ids]);

  // Tias has an opinion about most sections (she says it once per visit).
  useEffect(() => {
    if (active) tellTias({ kind: "section", id: active });
  }, [active]);

  return <ActiveSectionContext.Provider value={active}>{children}</ActiveSectionContext.Provider>;
}
