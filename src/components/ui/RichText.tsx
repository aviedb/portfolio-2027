import { Fragment } from "react";
import type { Rich, Tone } from "@/content/site";

const toneClass: Record<Tone, string> = {
  dim: "text-dim",
  accent: "text-accent",
  mark: "bg-accent/18 px-1 py-px text-text",
};

/** Renders a `Rich` segment array from src/content/site.ts. */
export function RichText({ value }: { value: Rich }) {
  return (
    <>
      {value.map((segment, i) => {
        if (typeof segment === "string") return <Fragment key={i}>{segment}</Fragment>;
        if ("br" in segment) return <br key={i} />;
        return (
          <span key={i} className={toneClass[segment.tone]}>
            {segment.text}
          </span>
        );
      })}
    </>
  );
}
