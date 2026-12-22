import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { ProfileSidebar } from "@/components/ProfileSidebar";
import { TopBar } from "@/components/TopBar";
import { meta } from "@/content/site";
import { siteUrl } from "@/content/url";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

// Defaults. Each page adds its own title, description and canonical URL (src/lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: meta.title, template: `%s · ${meta.title}` },
  description: meta.description,
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg font-sans text-text">
        <a
          href="#content"
          className="sr-only z-50 rounded-control bg-accent px-4 py-2 font-mono text-xs text-bg no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>

        {/* Editor shell shared by every "file": tab bar, explorer, status bar. */}
        <TopBar />

        {/* Mobile: profile → content → outline. Desktop: three columns.
            Each page renders two grid cells: its <main> and its outline (SectionIndex). */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)_200px]">
          <ProfileSidebar />
          {children}
        </div>

        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
