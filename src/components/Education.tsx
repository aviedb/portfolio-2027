import { education } from "@/content/site";
import { EyebrowHeading } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
// Laid out like Experience (dates on the left) so the two read as one background block.
export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="rule-b flex flex-col gap-6 py-12 sm:py-[72px]"
    >
      <EyebrowHeading id="education-title">{education.eyebrow}</EyebrowHeading>
      <ol className="rule-b flex flex-col">
        {education.items.map((item) => (
          <li
            key={`${item.schoolName}-${item.subHeader}`}
            className="rule-t grid items-start gap-x-6 py-6 sm:grid-cols-[180px_minmax(0,1fr)]"
          >
            <span className="font-mono text-xs text-muted">{item.duration}</span>
            <div className="flex min-w-0 flex-col">
              <h3 className="font-display text-[20px] font-semibold">{item.subHeader}</h3>
              <p className="text-soft">{item.schoolName}</p>
              <p className="max-w-[64ch] text-sm text-muted">{item.desc}</p>
              {item.descBullets.length > 0 && (
                <ul className="max-w-[64ch] list-disc pl-[18px] text-sm text-muted">
                  {item.descBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
