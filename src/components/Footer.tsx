import { footer } from "@/content/site";

export function Footer() {
  return (
    // Editor-style status bar. Desktop: pinned to the bottom (--footer-h). Mobile: normal flow.
    <footer className="z-30 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line bg-panel px-5 py-[18px] font-mono text-xs text-muted sm:px-7 lg:sticky lg:bottom-0 lg:h-(--footer-h) lg:flex-nowrap lg:py-0">
      <span>{footer.copyright}</span>
      <span>{footer.updated}</span>
      <ul aria-label="Elsewhere" className="flex gap-4">
        {footer.links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
