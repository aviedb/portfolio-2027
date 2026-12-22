/**
 * Decorative editor gutter: one number per 24px line, the same line height
 * every piece of text in the main panel snaps to.
 *
 * Without `count` it renders more numbers than any page needs and clips them
 * to the column's height, so it stays fully static (no JS, no measuring).
 * With `count` it shows exactly that many lines, like a short file would.
 *
 * The numbers are drawn with CSS from an attribute rather than as text, so search
 * engines don't read "1 2 3 … 999" as page content.
 */
const MAX_LINES = 999;

export function LineNumbers({ count = MAX_LINES }: { count?: number }) {
  const lines = Array.from({ length: count }, (_, i) => i + 1).join("\n");

  return (
    <div aria-hidden="true" className="relative w-9 shrink-0 overflow-hidden select-none sm:w-12">
      <pre
        data-lines={lines}
        className="absolute inset-x-0 top-0 pr-2 text-right font-mono text-2xs leading-6 text-dim/60 before:content-[attr(data-lines)] sm:pr-3"
      />
    </div>
  );
}
