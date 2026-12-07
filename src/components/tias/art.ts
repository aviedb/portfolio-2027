import type { Mood } from "@/content/tias";

/**
 * Tias's ASCII frames. Every frame is FX_ROW (speech marks: zZ, ?, #) + 5 body rows,
 * so the panel never changes height between moods. ASCII + Latin-1 only (¬ ò ó °):
 * the mono font is loaded with the "latin" subset, and anything else falls back to a
 * font with different glyph widths and breaks the drawing.
 */

/** -1: looking left, 0: ahead, 1: looking right (towards the cursor). */
export type Look = -1 | 0 | 1;

export type Frame = {
  /** Speech marks above her head, drawn in the accent colour. */
  fx: string;
  body: string[];
  /** One-line face for the compact mobile dock, e.g. "(-.-)". */
  face: string;
};

const head = (face: string) => ["    /\\_/\\", `  =( ${face} )=`];

// Sitting, tail swishing between two positions.
const sitA = ["   /     \\    )", "  (  ) (  )  (", "   `\"\"-\"\"'--'"];
const sitB = ["   /     \\   (", "  (  ) (  )   )", "   `\"\"-\"\"'--'"];
// Fur up, tail puffed.
const bristle = ["  /\\/\\/\\/\\/\\  }", "  (  ) (  )  {", "   `\"\"-\"\"'--'"];
// Tail up like a question mark.
const alert = ["   /     \\   ?", "  (  ) (  )  |", "   `\"\"-\"\"'--'"];

const withBowl = (rows: string[], bowl: string) =>
  rows.map((row, i) => (i === rows.length - 1 ? `${row}  ${bowl}` : row));

const sit = (face: string, tail: 0 | 1, rows?: string[]) => [
  ...head(face),
  ...(rows ?? (tail ? sitB : sitA)),
];

// Curled-up loaf, sitting on the same floor line as the other poses.
const loaf = (face: string) => ["", "", "     /\\_/\\ _____", `   =( ${face} )     \`.`, "    (_u__u_______)~"];

const lookFace: Record<Look, string> = { [-1]: "<.<", 0: "¬.¬", 1: ">.>" };

/** Milliseconds per animation frame, per mood. */
export const frameMs: Record<Mood, number> = {
  sleeping: 900,
  waking: 600,
  idle: 700,
  curious: 650,
  annoyed: 800,
  angry: 140,
  hungry: 550,
  eating: 320,
  happy: 650,
  watching: 420,
};

/**
 * The frame to draw for a mood at animation tick `t`. Pure and deterministic, so the
 * server and the first client render agree (both start at t = 0).
 */
export function getFrame(mood: Mood, t: number, look: Look = 0): Frame {
  const tail = (t % 4 < 2 ? 0 : 1) as 0 | 1;

  switch (mood) {
    case "sleeping": {
      const fx = ["           z", "          z Z", "         z Z z", "          Z z"][t % 4];
      return { fx, body: loaf("-.-"), face: "(-.-) z" };
    }
    case "waking": {
      const face = t % 2 ? "-o-" : "-O-";
      return { fx: "", body: sit(face, 0), face: `(${face})` };
    }
    case "idle": {
      // Mostly side-eyeing, with a slow blink every few seconds.
      const face = t % 6 === 5 ? "-.-" : lookFace[look];
      return { fx: "", body: sit(face, tail), face: `(${face})` };
    }
    case "curious": {
      const face = t % 3 === 2 ? "o.o" : "O.O";
      return { fx: t % 2 ? "            ?" : "           ?", body: sit(face, 0, alert), face: "(O.O) ?" };
    }
    case "annoyed":
      return { fx: t % 2 ? "         -_-" : "", body: sit("=_=", tail), face: "(=_=)" };
    case "angry": {
      // Shakes left/right, one character at a time.
      const shift = t % 2 ? " " : "";
      const body = sit(t % 4 < 2 ? "ò_ó" : "òoó", 0, bristle).map((row) => shift + row);
      return { fx: `${shift}     #  hss`, body, face: "(ò_ó) #" };
    }
    case "hungry": {
      const face = t % 2 ? "°O°" : "°o°";
      return { fx: t % 2 ? "         meow" : "", body: withBowl(sit(face, tail), "\\___/"), face: "(°o°) !" };
    }
    case "eating": {
      const face = t % 2 ? "^o^" : "^.^";
      return { fx: t % 2 ? "        nom" : "            nom", body: withBowl(sit(face, 0), "\\~~~/"), face: "(^o^)" };
    }
    case "watching": {
      // Reading along with whatever's being typed: eyes on it, dots ticking above.
      const face = look === -1 ? "<.<" : ">.>";
      const dots = ["", " .", " . .", " . . ."][t % 4];
      return { fx: `         ${dots}`, body: sit(face, tail), face: `(${face}) ..` };
    }
    case "happy":
      return { fx: t % 2 ? "         prr" : "          <3", body: sit("-w-", tail), face: "(-w-) <3" };
  }
}
