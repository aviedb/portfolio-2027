/**
 * Chips sit on the 24px line grid: 18px tall + 3px margin above and below = one line,
 * so wrapped rows stay aligned and each label is centred on its line.
 */
export const chipClass = "my-[3px] h-[18px] rounded-chip px-2.5 leading-[18px]";

/** Outlined variant (the border sits inside the 18px, so the text line shrinks to 16px). */
export const chipOutlineClass = `${chipClass} border border-line-strong leading-4`;
