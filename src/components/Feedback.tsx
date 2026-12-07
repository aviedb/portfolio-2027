import { clientFeedback, work } from "@/content/site";
import { ArrowLink } from "./ui/ArrowLink";
import { SectionHeader } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
// Cards keep a column width (auto-fill), so one short quote doesn't stretch across the page.
export function Feedback() {
  return (
    <section
      id="feedback"
      aria-labelledby="feedback-title"
      className="rule-b flex flex-col gap-6 py-12 sm:py-[72px]"
    >
      <SectionHeader
        id="feedback-title"
        eyebrow={clientFeedback.eyebrow}
        title={clientFeedback.title}
      />

      <ul className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {clientFeedback.items.map((item) => {
          const project = item.project ? work.find((w) => w.id === item.project) : undefined;
          return (
            <li key={`${item.name}-${item.feedback}`}>
              <figure className="frame flex h-full flex-col rounded-card bg-panel p-6">
                <span
                  aria-hidden="true"
                  className="font-display text-[64px] leading-[48px] font-bold text-accent"
                >
                  &ldquo;
                </span>
                <blockquote className="font-display text-[22px] font-medium">
                  <p>{item.feedback}</p>
                </blockquote>
                {/* mt-auto keeps the attribution at the bottom when cards in a row differ in height */}
                <figcaption className="mt-auto flex flex-col pt-6">
                  <span className="text-sm font-semibold text-text">{item.name}</span>
                  <span className="font-mono text-xs text-muted">{item.role}</span>
                  {project && (
                    <span className="mt-6">
                      <ArrowLink href={`/things-shipped#${project.id}`}>{project.name}</ArrowLink>
                    </span>
                  )}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
