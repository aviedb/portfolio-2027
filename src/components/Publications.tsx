import { Fragment } from "react";
import {
  myPublications,
  publications,
  work,
  type Publication,
} from "@/content/site";
import { publicationsJsonLd } from "@/lib/structured-data";
import { ActiveSectionProvider } from "./ActiveSection";
import { Editor } from "./Editor";
import { PaperActions } from "./PaperActions";
import { SectionIndex } from "./SectionIndex";
import { ArrowLink } from "./ui/ArrowLink";
import { JsonLd } from "./ui/JsonLd";
import { NewTabHint } from "./ui/NewTabHint";
import { Eyebrow, h2Class } from "./ui/SectionHeader";

type Entry = { paper: Publication; number: number; key: string };

/** Newest first; non-numeric years ("Forthcoming") go above all of them. */
function compareYears(a: string, b: string) {
  const na = Number(a);
  const nb = Number(b);
  if (Number.isNaN(na) !== Number.isNaN(nb)) return Number.isNaN(na) ? -1 : 1;
  return Number.isNaN(na) ? a.localeCompare(b) : nb - na;
}

/** "2024" → "year-2024", "Forthcoming" → "year-forthcoming". */
const yearId = (year: string) =>
  `year-${year.toLowerCase().replace(/\W+/g, "-")}`;

/**
 * Group by year (forthcoming, then newest first), keeping the site.ts order within a year.
 * Numbers count from the oldest entry, so adding a new one never renumbers the rest.
 */
function groupByYear(list: Publication[]) {
  const years = [...new Set(list.map((p) => p.year))].sort(compareYears);
  const ordered = years.flatMap((year) => list.filter((p) => p.year === year));
  const total = ordered.length;
  const entries: Entry[] = ordered.map((paper, i) => ({
    paper,
    number: total - i,
    key: `paper-${total - i}`,
  }));
  return years.map((year) => ({
    year,
    entries: entries.filter((e) => e.paper.year === year),
  }));
}

function Authors({ authors }: { authors: string }) {
  const names = authors.split(",").map((n) => n.trim());
  return (
    <>
      {names.map((name, i) => (
        <Fragment key={i}>
          {i > 0 && ", "}
          {name === myPublications.me ? (
            <span className="font-medium text-accent">{name}</span>
          ) : (
            name
          )}
        </Fragment>
      ))}
    </>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

// Grid: every vertical size here is a multiple of the 24px editor line.
function PaperEntry({ entry }: { entry: Entry }) {
  const { paper: p, number, key } = entry;
  const project = p.project ? work.find((w) => w.id === p.project) : undefined;
  const meta = [
    [p.venueShort, p.year].filter(Boolean).join(" "),
    p.type ?? "Conference paper",
    p.award,
  ].filter(Boolean);

  return (
    <li className="rule-t grid grid-cols-[40px_minmax(0,1fr)] gap-x-2 py-6 sm:grid-cols-[56px_minmax(0,1fr)]">
      <span aria-hidden="true" className="font-mono text-xs text-muted">
        [{number}]
      </span>
      <article
        aria-labelledby={`${key}-title`}
        className="flex min-w-0 flex-col"
      >
        <p className="font-mono text-xs text-muted">{meta.join(" · ")}</p>
        <h3
          id={`${key}-title`}
          lang={p.lang}
          className="font-display text-[20px] font-semibold"
        >
          {p.link ? (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline transition-colors hover:text-accent-hover"
            >
              {p.title}
              <NewTabHint />
            </a>
          ) : (
            p.title
          )}
        </h3>
        {p.authors && (
          <p className="text-sm text-soft">
            <Authors authors={p.authors} />
          </p>
        )}
        <p className="text-sm text-muted">
          <span lang={p.lang} className="italic">{p.venue}</span>
          {p.isbn && (
            <span className="font-mono text-xs"> · ISBN {p.isbn}</span>
          )}
        </p>

        {(p.abstract || p.link || project) && (
          <div className="mt-6">
            <PaperActions id={key} abstract={p.abstract} lang={p.lang}>
              {p.link && (
                <ArrowLink href={p.link} icon="arrow-up-right">
                  {hostOf(p.link)}
                </ArrowLink>
              )}
              {project && (
                <ArrowLink href={`/things-shipped#${project.id}`}>
                  {project.name}
                </ArrowLink>
              )}
            </PaperActions>
          </div>
        )}
      </article>
    </li>
  );
}

/** my.publications: every entry from `publications` in site.ts, grouped by year. */
export function Publications() {
  const groups = groupByYear(publications);
  const count = (n: number) =>
    `${n} ${n === 1 ? "publication" : "publications"}`;

  return (
    <ActiveSectionProvider ids={groups.map((g) => yearId(g.year))}>
      <Editor>
        <JsonLd data={publicationsJsonLd} />
        <div className="flex flex-col gap-12 pt-6 pb-12 sm:pt-[72px] sm:pb-24">
          <header className="flex flex-col gap-6">
            <div>
              <Eyebrow>{myPublications.eyebrow}</Eyebrow>
              <h1 className={h2Class}>{myPublications.title}</h1>
            </div>
            <p className="max-w-[560px] text-lg text-soft">
              {myPublications.intro}
            </p>
          </header>

          {groups.map(({ year, entries }) => (
            <section
              key={year}
              id={yearId(year)}
              aria-labelledby={`${yearId(year)}-title`}
            >
              <div className="flex items-end justify-between gap-x-6">
                <h2 id={`${yearId(year)}-title`} className={h2Class}>
                  {year}
                </h2>
                <span className="font-mono text-xs text-muted">
                  {count(entries.length)}
                </span>
              </div>
              <ol className="rule-b mt-6">
                {entries.map((entry) => (
                  <PaperEntry key={entry.key} entry={entry} />
                ))}
              </ol>
            </section>
          ))}
        </div>
      </Editor>
      <SectionIndex
        items={groups.map((g) => ({
          id: yearId(g.year),
          label: `${g.year} · ${count(g.entries.length)}`,
        }))}
      />
    </ActiveSectionProvider>
  );
}
