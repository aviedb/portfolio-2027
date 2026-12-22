import type { NextConfig } from "next";
import { execSync } from "node:child_process";
import { cv } from "./src/content/cv";
import { siteUrl } from "./src/content/url";

// Footer's "Last updated": the latest commit's date (in the committer's timezone),
// read once at build time. Falls back to the build date if git isn't available.
function lastUpdated(): string {
  try {
    return execSync('git log -1 --format=%cd --date=format:%Y/%m/%d', { encoding: "utf8" }).trim();
  } catch {
    return new Date().toISOString().slice(0, 10).replaceAll("-", "/");
  }
}

const nextConfig: NextConfig = {
  // Every page is prerendered at build time (static HTML). The only server code is
  // the contact form's Route Handler (src/app/api/contact/route.ts), which keeps the
  // Telegram bot token off the client. Deploy on Vercel (or any Node host).
  //
  // `cacheComponents` / `partialPrefetching` stay off: nothing here needs them.
  images: { unoptimized: true },

  env: { LAST_UPDATED: lastUpdated() },

  async redirects() {
    return [
      // One address for the whole site: www → no www, so search engines don't see two copies.
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${new URL(siteUrl).host}` }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
      // papers.published was renamed to my.publications; keep old links working.
      { source: "/papers-published", destination: "/my-publications", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        // Download the CV instead of opening it in the browser's PDF viewer
        // (the link's `download` attribute alone isn't honoured everywhere, e.g. iOS Safari).
        source: cv.href,
        headers: [{ key: "Content-Disposition", value: `attachment; filename="${cv.fileName}"` }],
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
