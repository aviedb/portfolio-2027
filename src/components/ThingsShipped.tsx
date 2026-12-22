import { thingsShipped, work, type Project } from "@/content/site";
import { projectsJsonLd } from "@/lib/structured-data";
import { ActiveSectionProvider } from "./ActiveSection";
import { Editor } from "./Editor";
import { ProjectMedia, projectLabel } from "./ProjectMedia";
import { SectionIndex } from "./SectionIndex";
import { chipOutlineClass } from "./ui/chip";
import { JsonLd } from "./ui/JsonLd";
import { NewTabHint } from "./ui/NewTabHint";
import { Eyebrow, h2Class } from "./ui/SectionHeader";

type Size = NonNullable<Project["bento"]>;

/*
 * Bento grid, sized by the main column (container queries), not the window:
 *   < 28rem: 1 column, every tile stacks with a 168px picture
 *   ≥ 28rem: 2 columns · ≥ 48rem: 3 columns, rows of 312px (13 editor lines)
 * Rows (312px) and gaps (24px) are multiples of the 24px line, so tiles stay on the grid.
 */
const tileSpan: Record<Size, string> = {
  small: "",
  wide: "@md:col-span-2",
  tall: "@md:row-span-2",
  large: "@md:col-span-2 @md:row-span-2 @3xl:col-span-3",
};

/** Lines of body text each tile size shows (clamped so the text block never overflows). */
const bodyClamp: Record<Size, string> = {
  small: "line-clamp-2",
  wide: "line-clamp-4",
  tall: "line-clamp-5",
  large: "line-clamp-3",
};

function BentoTile({ project: p, index }: { project: Project; index: number }) {
  const size = p.bento ?? "small";
  const wide = size === "wide";
  const big = size !== "small";
  const external = p.link?.href.startsWith("http");
  const titleId = `project-${p.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={`frame group flex h-full flex-col overflow-hidden rounded-card bg-panel ${
        p.link ? "hover:[--frame-color:var(--color-line-heavy)]" : ""
      } ${wide ? "@md:flex-row" : ""}`}
    >
      <ProjectMedia
        project={p}
        className={`h-[168px] shrink-0 @md:h-auto @md:min-h-0 ${wide ? "@md:w-1/2" : "@md:flex-1"}`}
      />

      {/* Text block: top-aligned and a whole number of lines tall. */}
      <div className={`flex shrink-0 flex-col px-[22px] py-6 ${wide ? "@md:w-1/2" : ""}`}>
        <div className="flex justify-between gap-4 font-mono text-xs text-muted">
          <span>{projectLabel(index, p)}</span>
          {p.status && <span className="truncate">{p.status}</span>}
        </div>
        <h2
          id={titleId}
          className={`font-display font-semibold ${
            size === "large" ? "text-[32px] leading-[48px] tracking-[-0.02em]" : "text-[22px]"
          }`}
        >
          {p.link ? (
            // The whole tile is clickable: this link's ::after covers the card.
            <a
              href={p.link.href}
              className="no-underline after:absolute after:inset-0 group-hover:text-accent-hover"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {p.name}
              {external && <NewTabHint />}
            </a>
          ) : (
            p.name
          )}
        </h2>
        <p className={`text-sm text-soft ${bodyClamp[size]}`}>
          {big ? (p.description ?? p.summary) : p.summary}
        </p>
        {big && p.stack && (
          <ul
            aria-label="Built with"
            className="mt-6 flex max-h-12 flex-wrap gap-x-1.5 overflow-hidden font-mono text-2xs text-muted"
          >
            {p.stack.map((tech) => (
              <li key={tech} className={chipOutlineClass}>
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** things.shipped: every project from `work` in site.ts, as a bento grid. */
export function ThingsShipped() {
  const outline = work.map((p, i) => ({
    id: p.id,
    label: `${String(i + 1).padStart(2, "0")} ${p.name}`,
  }));

  return (
    <ActiveSectionProvider ids={work.map((p) => p.id)}>
      <Editor>
        <JsonLd data={projectsJsonLd} />
        <section
          aria-labelledby="shipped-title"
          className="flex flex-col gap-6 pt-6 pb-12 sm:pt-[72px] sm:pb-24"
        >
          <div>
            <Eyebrow>{thingsShipped.eyebrow}</Eyebrow>
            <h1 id="shipped-title" className={h2Class}>
              {thingsShipped.title}
            </h1>
          </div>
          <p className="max-w-[560px] text-lg text-soft">{thingsShipped.intro}</p>

          <div className="@container">
            <ul className="grid grid-flow-dense grid-cols-1 gap-6 @md:auto-rows-[312px] @md:grid-cols-2 @3xl:grid-cols-3">
              {work.map((project, i) => (
                <li key={project.id} id={project.id} className={tileSpan[project.bento ?? "small"]}>
                  <BentoTile project={project} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Editor>
      <SectionIndex items={outline} />
    </ActiveSectionProvider>
  );
}
