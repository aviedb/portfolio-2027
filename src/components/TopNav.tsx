"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { EditorFile } from "@/content/site";
import { Icon } from "./ui/Icon";

/**
 * Editor-style file tabs: one per "file" (page). The open file's tab takes the
 * editor background, gets an accent top edge and covers the bar's bottom line.
 * Mobile: a full-width strip that scrolls sideways. Desktop: starts where the main column starts.
 */
/** "/my-publications.html", "/my-publications/" and "/index.html" → "/my-publications", "/". */
function normalizePath(path: string) {
  return (
    path
      .replace(/\.html$/, "")
      .replace(/\/index$/, "/")
      .replace(/\/$/, "") || "/"
  );
}

export function TopNav({ files }: { files: EditorFile[] }) {
  const pathname = normalizePath(usePathname());

  return (
    <nav
      aria-label="Files"
      className="order-last -mx-5 w-[calc(100%+2.5rem)] border-t border-line sm:-mx-7 sm:w-[calc(100%+3.5rem)] lg:order-none lg:mx-0 lg:h-full lg:w-auto lg:min-w-0 lg:border-t-0"
    >
      <ul className="scrollbar-none flex h-10 overflow-x-auto lg:h-full">
        {files.map((file) => {
          const isOpen = file.href === pathname;
          return (
            <li key={file.href} className="h-full shrink-0">
              <Link
                href={file.href}
                aria-current={isOpen ? "page" : undefined}
                className={`relative flex h-full items-center gap-2 border-r border-line px-4 whitespace-nowrap no-underline lg:px-3 xl:px-4 ${
                  isOpen
                    ? "bg-bg text-text before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-accent"
                    : "text-muted hover:bg-bg/40 hover:text-text"
                }`}
              >
                <Icon
                  name="file"
                  size={13}
                  className={`shrink-0 lg:hidden xl:block ${isOpen ? "text-accent" : ""}`}
                />
                {file.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
