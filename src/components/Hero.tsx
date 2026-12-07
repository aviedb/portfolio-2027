import { hero } from "@/content/site";
import { RichText } from "./ui/RichText";
import { Eyebrow } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
// Headline: 48px type on 48px lines (mobile), 64px type on 72px lines (sm+).
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="rule-b flex flex-col gap-6 pt-6 pb-12 sm:pt-[72px] sm:pb-[72px]"
    >
      <Eyebrow>{hero.eyebrow}</Eyebrow>
      <h1
        id="hero-title"
        className="font-display text-[48px] leading-[48px] font-bold tracking-[-0.03em] sm:text-[64px] sm:leading-[72px]"
      >
        <RichText value={hero.headline} />
      </h1>
      <p className="max-w-[580px] font-mono text-md text-soft">
        <RichText value={hero.intro} />
      </p>
    </section>
  );
}
