import {
  about,
  meta,
  myPublications,
  profile,
  publications,
  seo,
  thingsShipped,
  toolbox,
  work,
  type Project,
  type Publication,
} from "@/content/site";
import { siteUrl } from "@/content/url";

/* schema.org descriptions of each page, built from the same content the pages show. */

const context = "https://schema.org";
const abs = (path: string) => new URL(path, siteUrl).href;

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Short reference to the person described in full on the homepage. */
const personRef = { "@type": "Person", "@id": personId, name: profile.name, url: abs("/") };

const website = { "@type": "WebSite", "@id": websiteId, name: meta.title, url: abs("/") };

const person = {
  ...personRef,
  alternateName: ["Muhammad Avied Bachmid", myPublications.me],
  description: seo["/"].description,
  image: abs(about.portrait.src),
  jobTitle: ["Software Engineer", "Lecturer"],
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Muhammadiyah Kendari",
    alternateName: "UM Kendari",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Brawijaya" },
  address: { "@type": "PostalAddress", addressLocality: "Kendari", addressCountry: "ID" },
  knowsLanguage: ["en", "id"],
  knowsAbout: toolbox.tools.map((t) => t.name),
  sameAs: profile.facts.flatMap((f) => ("href" in f && f.href?.startsWith("http") ? [f.href] : [])),
};

export const homeJsonLd = {
  "@context": context,
  "@graph": [
    website,
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: abs("/"),
      name: seo["/"].title,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    person,
  ],
};

function collectionPage(href: string, name: string, items: object[]) {
  return {
    "@context": context,
    "@type": "CollectionPage",
    url: abs(href),
    name,
    description: seo[href].description,
    isPartOf: website,
    author: personRef,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
  };
}

function projectItem(p: Project) {
  return {
    "@type": /app|platform/i.test(p.kind) ? "SoftwareApplication" : "CreativeWork",
    "@id": abs(`/things-shipped#${p.id}`),
    name: p.name,
    description: p.description ?? p.summary,
    url: p.link?.href,
    image: p.screenshot && abs(p.screenshot.src),
    contributor: personRef,
  };
}

export const projectsJsonLd = collectionPage(
  "/things-shipped",
  thingsShipped.title,
  work.map(projectItem),
);

function publicationItem(p: Publication) {
  const venueType =
    p.type === "Book chapter" ? "Book" : p.type === "Journal article" ? "Periodical" : "CreativeWork";
  return {
    "@type": p.type === "Book chapter" ? "Chapter" : "ScholarlyArticle",
    name: p.title,
    author: p.authors
      ?.split(",")
      .map((n) => n.trim())
      .map((name) => (name === myPublications.me ? personRef : { "@type": "Person", name })),
    datePublished: /^\d{4}$/.test(p.year) ? p.year : undefined,
    isPartOf: { "@type": venueType, name: p.venue, isbn: p.isbn },
    inLanguage: p.lang ?? "en",
    abstract: p.abstract,
    award: p.award,
    url: p.link,
  };
}

export const publicationsJsonLd = collectionPage(
  "/my-publications",
  myPublications.title,
  publications.map(publicationItem),
);
