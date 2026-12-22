import { Fragment } from "react";
import Link from "next/link";
import { publications, whatIDo, work, type WhatIDoRow } from "@/content/site";
import { ArrowLink } from "./ui/ArrowLink";
import { EyebrowHeading } from "./ui/SectionHeader";

/** Live counts for the files a row links to, so they never go stale. */
const fileCounts: Record<string, string> = {
  "/things-shipped": `${work.length} projects`,
  "/my-publications": `${publications.length} ${publications.length === 1 ? "publication" : "publications"}`,
};

function Examples({ row }: { row: WhatIDoRow }) {
  const projects = (row.projects ?? [])
    .map((id) => work.find((p) => p.id === id))
    .filter((p) => p !== undefined);
  const items: React.ReactNode[] = [
    ...projects.map((p) => (
      <Link
        key={p.id}
        href={`/things-shipped#${p.id}`}
        className="text-soft hover:text-accent-hover"
      >
        {p.name}
      </Link>
    )),
    ...(row.examples ?? []).map((text) => <span key={text}>{text}</span>),
  ];
  if (items.length === 0) return null;

  return (
    <div className="mt-6">
      {row.examplesLabel && (
        <p className="font-mono text-xs text-muted">{`// ${row.examplesLabel}`}</p>
      )}
      <p className="text-sm text-soft">
        {items.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <span aria-hidden="true" className="text-dim">
                {" · "}
              </span>
            )}
            {item}
          </Fragment>
        ))}
      </p>
    </div>
  );
}

// Grid: every vertical size here is a multiple of the 24px editor line.
// Rows, not cards: a big verb, one specific sentence, real examples, and a way in.
export function WhatIDo() {
  return (
    <section
      id="teaching"
      aria-labelledby="teaching-title"
      className="rule-b flex flex-col gap-6 py-12 sm:py-[72px]"
    >
      <EyebrowHeading id="teaching-title">{whatIDo.eyebrow}</EyebrowHeading>

      <div className="rule-b flex flex-col">
        {whatIDo.rows.map((row) => (
          <article
            key={row.verb}
            aria-labelledby={`do-${row.verb.toLowerCase()}`}
            className="rule-t grid gap-x-6 py-6 sm:grid-cols-[200px_minmax(0,1fr)]"
          >
            <h3
              id={`do-${row.verb.toLowerCase()}`}
              className="font-display text-[40px] leading-[48px] font-semibold tracking-[-0.02em]"
            >
              {row.verb}
            </h3>
            <div className="flex min-w-0 max-w-[64ch] flex-col">
              <p className="text-soft">{row.text}</p>
              <Examples row={row} />
              {row.file && (
                <p className="mt-6 flex flex-wrap items-center gap-x-3">
                  <ArrowLink href={row.file.href}>{row.file.label}</ArrowLink>
                  {fileCounts[row.file.href] && (
                    <span className="font-mono text-xs text-muted">
                      {fileCounts[row.file.href]}
                    </span>
                  )}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
