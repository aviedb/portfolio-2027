import { about } from "@/content/site";
import { RichText } from "./ui/RichText";
import { Eyebrow, h2Class } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
// The portrait has a fixed 384px (16-line) height instead of an aspect ratio,
// because a ratio would make its height depend on the column width.
export function About() {
  const { portrait } = about;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="rule-b flex flex-wrap gap-12 py-12 sm:py-[72px]"
    >
      <div className="flex min-w-0 flex-[3_1_360px] flex-col gap-6">
        <div>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 id="about-title" className={h2Class}>
            <RichText value={about.title} />
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 text-soft">
          {about.paragraphs.map((paragraph, i) => (
            <p key={i}>
              <RichText value={paragraph} />
            </p>
          ))}
        </div>
      </div>

      <figure className="flex max-w-[300px] flex-[1_1_220px] flex-col">
        {portrait.src ? (
          // Plain <img>: the static export has no image optimisation server.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={portrait.src}
            alt={portrait.alt}
            width={600}
            height={800}
            loading="lazy"
            className="frame frame-strong h-[384px] w-full rounded-panel object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label="Portrait placeholder"
            className="bg-dots frame frame-strong flex h-[384px] items-center justify-center rounded-panel font-mono text-xs text-muted"
          >
            {portrait.placeholder}
          </div>
        )}
        <figcaption className="font-mono text-2xs text-muted">{portrait.caption}</figcaption>
      </figure>
    </section>
  );
}
