import type { MetadataRoute } from "next";
import { indexedFiles } from "@/components/filePages";
import { siteUrl } from "@/content/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexedFiles.map((f) => ({ url: new URL(f.href, siteUrl).href }));
}
