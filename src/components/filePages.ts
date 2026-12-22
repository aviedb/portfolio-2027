import { files } from "@/content/site";
import { Publications } from "./Publications";
import { ThingsShipped } from "./ThingsShipped";

/** Files that have real content. Anything else listed in `files` shows "Coming soon". */
export const filePages: Record<string, () => React.ReactNode> = {
  "/things-shipped": ThingsShipped,
  "/my-publications": Publications,
};

/** Pages search engines should list: the homepage and every file with real content. */
export const indexedFiles = files.filter((f) => f.href === "/" || f.href in filePages);
