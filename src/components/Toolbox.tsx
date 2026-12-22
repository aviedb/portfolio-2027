import { toolbox } from "@/content/site";
import { EyebrowHeading } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
// Cell borders are drawn with rule-grid / rule-cell so they take up no space.
export function Toolbox() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="rule-b flex flex-col gap-6 py-12 sm:py-[72px]"
    >
      <EyebrowHeading id="stack-title">{toolbox.eyebrow}</EyebrowHeading>
      <dl
        aria-label={toolbox.label}
        className="rule-grid grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))]"
      >
        {toolbox.tools.map((tool) => (
          <div key={tool.name} className="rule-cell flex flex-col px-[18px] py-6">
            <dt className="font-mono text-2xs text-muted">{tool.kind}</dt>
            <dd className="font-display text-[20px] font-semibold">{tool.name}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
