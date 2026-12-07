import type { Link } from "@/content/site";
import { ArrowLink } from "./ArrowLink";

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono text-xs text-muted ${className}`}>{children}</p>;
}

/** Section title: 40px type on a 48px (two-line) line height. */
export const h2Class = "font-display text-[40px] leading-[48px] font-semibold tracking-[-0.02em]";

type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  link?: Link;
};

/** Eyebrow + h2, with an optional "All …" link aligned to the right (or below, when wrapped). */
export function SectionHeader({ id, eyebrow, title, link }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className={h2Class}>
          {title}
        </h2>
      </div>
      {link && <ArrowLink href={link.href}>{link.label}</ArrowLink>}
    </div>
  );
}
