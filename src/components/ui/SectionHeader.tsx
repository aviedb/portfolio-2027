import type { Link } from "@/content/site";
import { ArrowLink } from "./ArrowLink";

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono text-xs text-muted ${className}`}>{children}</p>;
}

/**
 * An eyebrow that is also the section's h2, for sections without a big title.
 * "§ 03 / experience" looks the same, but the "§ 03 / " part is drawn with CSS so the
 * heading's text is just "experience".
 */
export function EyebrowHeading({ id, children }: { id: string; children: string }) {
  const [, prefix, label] = children.match(/^(.* \/ )?(.*)$/) ?? [];
  return (
    <h2
      id={id}
      data-prefix={prefix}
      className="font-mono text-xs text-muted before:content-[attr(data-prefix)]"
    >
      {label}
    </h2>
  );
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
