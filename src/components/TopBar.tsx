import Link from "next/link";
import { files, profile } from "@/content/site";
import { LocalTime } from "./LocalTime";
import { TopNav } from "./TopNav";

export function TopBar() {
  const { handle, path, availability, location } = profile;

  return (
    // Editor title/tab bar. Desktop: pinned to the top (--header-h), laid out on the same
    // columns as the page so the file tabs start exactly above the main column.
    // The bottom rule is an inset shadow so the active tab's background can cover it.
    <header className="z-30 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-panel px-5 pt-3.5 font-mono text-xs text-muted shadow-[inset_0_-1px_0_var(--color-line)] sm:px-7 lg:sticky lg:top-0 lg:grid lg:h-(--header-h) lg:grid-cols-[280px_minmax(0,1fr)_auto] lg:gap-0 lg:px-0 lg:pt-0">
      <div className="flex items-center gap-2.5 lg:h-full lg:border-r lg:border-line lg:px-7">
        <Link
          href="/"
          aria-label={`${handle} — home`}
          className="inline-flex size-[22px] items-center justify-center rounded-chip bg-accent font-medium text-bg no-underline hover:text-bg"
        >
          <span aria-hidden="true">{handle.charAt(0)}</span>
        </Link>
        <span className="text-text">{handle}</span>
        <span className="hidden sm:inline lg:hidden xl:inline">{path}</span>
      </div>

      <TopNav files={files} />

      <div className="flex flex-wrap items-center gap-4 lg:flex-nowrap lg:pr-7 lg:pl-6">
        {/* Hidden on mid-size desktops where the tabs need the room. */}
        <span className="inline-flex items-center gap-2 rounded-chip border border-line-strong px-2.5 py-1 whitespace-nowrap text-text lg:max-[1359px]:hidden">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-accent" />
          {availability}
        </span>
        <span className="whitespace-nowrap">
          {location.label} · {location.timeZoneLabel} <LocalTime timeZone={location.timeZone} />
        </span>
      </div>
    </header>
  );
}
