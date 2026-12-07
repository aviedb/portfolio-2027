import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Editor } from "@/components/Editor";
import { SectionIndex } from "@/components/SectionIndex";
import { Publications } from "@/components/Publications";
import { ThingsShipped } from "@/components/ThingsShipped";
import { comingSoon, files } from "@/content/site";

/** Every file except the homepage gets its own static page, e.g. /things-shipped. */
const otherFiles = files.filter((f) => f.href !== "/");

// Static export: only the files listed in site.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return otherFiles.map((f) => ({ file: f.href.slice(1) }));
}

/** Files that have real content. Anything else listed in `files` shows "Coming soon". */
const filePages: Record<string, () => React.ReactNode> = {
  "/things-shipped": ThingsShipped,
  "/my-publications": Publications,
};

function findFile(slug: string) {
  return otherFiles.find((f) => f.href === `/${slug}`);
}

export async function generateMetadata(props: PageProps<"/[file]">): Promise<Metadata> {
  const file = findFile((await props.params).file);
  return { title: file?.name };
}

export default async function FilePage(props: PageProps<"/[file]">) {
  const file = findFile((await props.params).file);
  if (!file) notFound();

  const Content = filePages[file.href];
  if (Content) return <Content />;

  return (
    <>
      <Editor lines={1}>
        <h1 className="font-mono text-sm text-soft">
          {comingSoon.firstLine}
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-4 w-2 translate-y-[3px] bg-accent motion-safe:animate-blink"
          />
        </h1>
      </Editor>
      <SectionIndex items={[]} />
    </>
  );
}
