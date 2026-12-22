import type { Metadata } from "next";
import { meta, seo } from "@/content/site";

/**
 * Title, description, canonical URL and link preview for one page.
 * Next.js replaces nested fields like `openGraph` instead of merging them, so each
 * page gets the full object, preview image included.
 */
export function pageMetadata(href: string, fallbackTitle: string = meta.title): Metadata {
  const page = seo[href];
  const title = page?.title ?? fallbackTitle;
  const description = page?.description ?? meta.description;
  // The homepage title already has the name in it, so it skips the "· Avied Bachmid" suffix.
  const isHome = href === "/";

  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: { canonical: href },
    openGraph: {
      type: isHome ? "profile" : "website",
      url: href,
      siteName: meta.title,
      locale: "en_US",
      title: isHome ? title : `${title} · ${meta.title}`,
      description,
      images: [meta.previewImage],
    },
    twitter: { card: "summary_large_image" },
  };
}
