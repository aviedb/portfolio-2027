import type { Project } from "@/content/site";
import { ProjectArt } from "./ProjectArt";

/**
 * A project's picture: its screenshot if it has one, otherwise its illustration.
 * The caller sets the size via `className`; the media fills it.
 */
export function ProjectMedia({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  if (project.screenshot) {
    const contain = project.screenshot.fit === "contain";
    return (
      <div
        className={`relative overflow-hidden ${contain ? "bg-grid" : "bg-panel"} ${className}`}
      >
        {/* Plain <img>: the static export has no image optimisation server. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          loading="lazy"
          className={`absolute inset-0 size-full ${
            contain ? "object-contain" : "object-cover object-top"
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`flex overflow-hidden ${className}`}>
      <ProjectArt kind={project.art ?? "site"} project={project} />
    </div>
  );
}

/** "01 — macOS app" */
export function projectLabel(index: number, project: Project) {
  return `${String(index + 1).padStart(2, "0")} — ${project.kind}`;
}
