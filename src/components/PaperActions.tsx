"use client";

import { useState } from "react";
import { Icon } from "./ui/Icon";

type PaperActionsProps = {
  /** Used to link the toggle to the abstract it controls. */
  id: string;
  abstract?: string;
  /** The abstract's language, when it isn't English. */
  lang?: string;
  /** Links shown on the same line as the toggle. */
  children: React.ReactNode;
};

/**
 * One 24px line of actions (abstract toggle + links), with the abstract below it.
 * The abstract is in the static HTML (hidden), so it's still indexed.
 */
export function PaperActions({ id, abstract, lang, children }: PaperActionsProps) {
  const [open, setOpen] = useState(false);
  const abstractId = `${id}-abstract`;

  return (
    <>
      <div className="flex flex-wrap gap-x-6">
        {abstract && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={abstractId}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-6 items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-text"
          >
            <Icon
              name="chevron-right"
              size={14}
              strokeWidth={2}
              className={`transition-transform motion-reduce:transition-none ${open ? "rotate-90" : ""}`}
            />
            Abstract
          </button>
        )}
        {children}
      </div>
      {abstract && (
        <p
          id={abstractId}
          lang={lang}
          hidden={!open}
          className="mt-6 max-w-[72ch] border-l border-line-heavy pl-4 text-sm text-soft"
        >
          {abstract}
        </p>
      )}
    </>
  );
}
