import { selectedWork, work, type Project } from "@/content/site";
import { ProjectMedia, projectLabel } from "./ProjectMedia";
import { ArrowLink } from "./ui/ArrowLink";
import { chipOutlineClass } from "./ui/chip";
import { RichText } from "./ui/RichText";
import { SectionHeader } from "./ui/SectionHeader";

// Which projects appear here is set per project in site.ts (`home: "featured" | "mentioned"`).
const featured = work.filter((p) => p.home === "featured");
const mentioned = work.filter((p) => p.home === "mentioned");

// Grid: every vertical size here is a multiple of the 24px editor line.
function FeaturedProject({ project: p, index }: { project: Project; index: number }) {
  const titleId = `project-${p.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="frame flex flex-wrap overflow-hidden rounded-card bg-panel"
    >
      <ProjectMedia project={p} className="min-h-[336px] min-w-0 flex-[1_1_420px]" />

      <div className="flex min-w-0 flex-[1_1_280px] flex-col justify-between gap-6 px-6 py-6 sm:px-8">
        <div className="flex flex-col">
          <div className="flex justify-between gap-4 font-mono text-xs text-muted">
            <span>{projectLabel(index, p)}</span>
            {p.status && <span>{p.status}</span>}
          </div>
          <h3
            id={titleId}
            className="font-display text-[44px] leading-[48px] font-bold tracking-[-0.02em]"
          >
            {p.name}
          </h3>
          <p className="text-soft">{p.description ?? p.summary}</p>
          {p.footnote && (
            <p className="mt-6 font-mono text-xs text-muted">
              <RichText value={p.footnote} />
            </p>
          )}
        </div>
        {(p.stack || p.link) && (
          <div className="flex flex-col">
            {p.stack && (
              <ul
                aria-label="Built with"
                className="flex flex-wrap gap-x-1.5 font-mono text-2xs text-muted"
              >
                {p.stack.map((tech) => (
                  <li key={tech} className={chipOutlineClass}>
                    {tech}
                  </li>
                ))}
              </ul>
            )}
            {p.link && (
              <ArrowLink href={p.link.href} icon="arrow-up-right">
                {p.link.label}
              </ArrowLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function MentionedProject({ project: p, index }: { project: Project; index: number }) {
  return (
    <article className="frame flex h-full flex-col overflow-hidden rounded-card bg-panel">
      <ProjectMedia project={p} className="h-[168px] shrink-0" />
      <div className="flex flex-col px-[22px] py-6">
        <span className="font-mono text-xs text-muted">{projectLabel(index, p)}</span>
        <h3 className="font-display text-[22px] font-semibold">{p.name}</h3>
        <p className="text-sm text-soft">{p.summary}</p>
      </div>
    </article>
  );
}

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="flex flex-col gap-6 py-12 sm:py-[72px]"
    >
      <SectionHeader
        id="work-title"
        eyebrow={selectedWork.eyebrow}
        title={selectedWork.title}
        link={selectedWork.allLink}
      />

      {featured.map((project, i) => (
        <FeaturedProject key={project.id} project={project} index={i} />
      ))}

      {mentioned.length > 0 && (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
          {mentioned.map((project, i) => (
            <li key={project.id}>
              <MentionedProject project={project} index={featured.length + i} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
