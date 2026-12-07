import { statSync } from "node:fs";
import path from "node:path";
import { profile } from "@/content/site";
import { Tias } from "./tias/Tias";
import { Icon } from "./ui/Icon";

/** "74 KB", read from public/ at build time so it stays right when the CV is replaced. */
function fileSize(publicPath: string) {
  try {
    const bytes = statSync(path.join(process.cwd(), "public", publicPath)).size;
    return bytes < 1024 * 1024
      ? `${Math.round(bytes / 1024)} KB`
      : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  } catch {
    return null;
  }
}

const cvSize = fileSize(profile.cv.href);

export function ProfileSidebar() {
  return (
    <aside
      aria-label="Profile"
      // Desktop: pinned between the fixed header and footer. Tias keeps her spot at the
      // bottom; the profile above her scrolls on its own if the window is too short.
      className="border-b border-line lg:sticky lg:top-(--header-h) lg:flex lg:h-panel lg:flex-col lg:self-start lg:border-r lg:border-b-0"
    >
      <div className="flex flex-col gap-7 px-5 py-8 sm:px-7 lg:scrollbar-thin lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain">
        <div className="flex items-center gap-3.5">
          {profile.photo ? (
            // Zoomed in around the face (scale + origin) so the photo reads as a headshot.
            <div className="size-14 shrink-0 overflow-hidden rounded-panel border border-line-strong bg-panel">
              {/* Plain <img>: the static export has no image optimisation server. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={56}
                height={56}
                className="size-full origin-[50%_36%] scale-[1.7] object-cover"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="bg-stripes flex size-14 shrink-0 items-center justify-center rounded-panel border border-line-strong font-display text-xl font-bold text-accent"
            >
              {profile.initials}
            </div>
          )}
          <div>
            <p className="font-display text-[18px] leading-[1.2] font-semibold">{profile.name}</p>
            <p className="mt-0.5 font-mono text-xs text-muted leading-4">{profile.role}</p>
          </div>
        </div>

        <ul className="flex flex-col gap-3 font-mono text-xs text-soft">
          {profile.facts.map((fact) => (
            <li key={fact.text} className="flex items-center gap-2.5 leading-4">
              <Icon name={fact.icon} className="shrink-0 text-muted" />
              {fact.href ? (
                <a href={fact.href} target="_blank" rel="noopener noreferrer">
                  {fact.text}
                </a>
              ) : (
                fact.text
              )}
            </li>
          ))}
        </ul>

        {/* CV as a file entry. next.config.ts serves it as an attachment, so it downloads
            instead of opening in the browser's PDF viewer. */}
        <a
          href={profile.cv.href}
          download={profile.cv.fileName}
          aria-label={`${profile.cv.label} (PDF${cvSize ? `, ${cvSize}` : ""})`}
          className="group frame flex items-center gap-3 rounded-control bg-raised px-3 py-2.5 no-underline transition-colors hover:bg-chip hover:[--frame-color:var(--color-line-heavy)]"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-chip bg-accent/15 text-accent">
            <Icon name="file" size={16} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-mono text-xs leading-5 text-text">
              {profile.cv.label}
            </span>
            <span className="font-mono text-2xs leading-4 text-muted">
              {["PDF", cvSize].filter(Boolean).join(" · ")}
            </span>
          </span>
          <Icon
            name="download"
            size={16}
            strokeWidth={2}
            className="shrink-0 text-muted transition group-hover:translate-y-0.5 group-hover:text-accent motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          />
        </a>
      </div>

      {/* Desktop: pinned under the profile. Mobile: docked in the bottom-right corner. */}
      <Tias />
    </aside>
  );
}
