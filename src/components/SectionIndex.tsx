"use client";

import { comingSoon } from "@/content/site";
import { useActiveSection } from "./ActiveSection";

type Item = { id: string; label: string };

/** Right-hand outline of the current file. Highlights the section on screen. */
export function SectionIndex({ items }: { items: readonly Item[] }) {
  const active = useActiveSection();

  return (
    <nav
      aria-labelledby="section-index-title"
      // Desktop: pinned between the fixed header and footer.
      className="border-t border-line px-5 py-8 font-mono text-xs sm:px-6 lg:scrollbar-thin lg:sticky lg:top-(--header-h) lg:h-panel lg:self-start lg:overflow-y-auto lg:border-t-0 lg:border-l"
    >
      <h2 id="section-index-title" className="mb-3 text-muted">
        On this page
      </h2>
      {items.length === 0 ? (
        <p className="text-dim">{comingSoon.outlineEmpty}</p>
      ) : (
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const isActive = item.id === active;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-8 items-center gap-2.5 no-underline ${
                    isActive ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 shrink-0 rounded-full transition-colors ${
                      isActive ? "bg-accent" : "bg-transparent"
                    }`}
                  />
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}
