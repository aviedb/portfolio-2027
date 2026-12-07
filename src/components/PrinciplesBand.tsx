import { principles } from "@/content/site";

/*
 * Sized by the space it has, so it's never clipped:
 *  - container ≥ 32rem: one line; the font scales so the whole phrase fits
 *    (the phrase is ~7.6em wide in this font, 7.8 leaves a little slack), max 120px
 *  - narrower (phones, 1024px laptops): one word per line, sized so the widest
 *    line ("Simple ·", ~3.1em) fits, max 96px
 * Line height is the font size rounded up to a whole number of 24px editor lines,
 * so the band stays on the gutter grid at any size.
 */
export function PrinciplesBand() {
  const { words } = principles;
  const last = words.length - 1;

  return (
    <section aria-label={principles.label} className="@container rule-y overflow-hidden py-12">
      <p className="text-outline font-display text-[length:min(96px,calc(100cqi/3.2))] leading-[round(up,1em,24px)] font-bold tracking-[-0.04em] whitespace-nowrap @lg:text-[length:min(120px,calc(100cqi/7.8))]">
        {words.map((word, i) => (
          <span key={word}>
            {i > 0 && " "}
            <span className={`block @lg:inline ${i === last ? "text-fill text-text" : ""}`}>
              {word}
              {i < last && (
                <>
                  {" "}
                  <span aria-hidden="true" className="text-fill text-accent">
                    ·
                  </span>
                </>
              )}
            </span>
          </span>
        ))}
      </p>
      <p className="mt-6 font-mono text-xs text-muted">{principles.caption}</p>
    </section>
  );
}
