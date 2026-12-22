import { experience } from "@/content/site";
import { EyebrowHeading } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="rule-b flex flex-col gap-6 py-12 sm:py-[72px]"
    >
      <EyebrowHeading id="experience-title">{experience.eyebrow}</EyebrowHeading>
      <ol className="rule-b flex flex-col">
        {experience.items.map((item, i) => (
          <li
            key={i}
            className="rule-t grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] items-start gap-x-6 py-6"
          >
            <span className="font-mono text-xs text-muted">{item.period}</span>
            <span className="font-semibold">{item.role}</span>
            <span className="text-soft">{item.org}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
