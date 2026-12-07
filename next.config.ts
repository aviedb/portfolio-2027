import type { NextConfig } from "next";
import { cv } from "./src/content/cv";

const nextConfig: NextConfig = {
  // Every page is prerendered at build time (static HTML). The only server code is
  // the contact form's Route Handler (src/app/api/contact/route.ts), which keeps the
  // Telegram bot token off the client. Deploy on Vercel (or any Node host).
  //
  // `cacheComponents` / `partialPrefetching` stay off: nothing here needs them.
  images: { unoptimized: true },

  async redirects() {
    // papers.published was renamed to my.publications; keep old links working.
    return [{ source: "/papers-published", destination: "/my-publications", permanent: true }];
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
