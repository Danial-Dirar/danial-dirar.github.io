import type { Metadata } from "next";
import { site } from "@/lib/site";
import { founderPhoto } from "@/lib/data/founder";
import { doiUrl, type ResearchPaper } from "@/lib/data/research";
import type { Project } from "@/lib/data/projects";

/**
 * Search and answer-engine plumbing: canonical page metadata and schema.org
 * JSON-LD. Every page points back to one Person (`PERSON_ID`), so Google,
 * Bing and the AI search tools built on them see a single entity: the same
 * name, photo and profiles (GitHub, LinkedIn, Scholar, ORCID) everywhere.
 */

export const abs = (path: string) => new URL(path, site.url).toString();

export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

/** Names people may type: with and without the "Md." honorific. */
const ALT_NAMES = ["Danial Dirar", "Md Danial Dirar", "Mohammad Danial Dirar", "MD Danial Dirar"];

const KNOWS_ABOUT = [
  "Machine learning",
  "Deep learning",
  "Generative AI",
  "Local AI",
  "Large language models",
  "Retrieval-augmented generation",
  "ComfyUI",
  "Time-series forecasting",
  "Groundwater level prediction",
  "Managed aquifer recharge",
  "Hydrology",
  "Barind Tract",
  "Next.js",
  "Python",
  "PyTorch",
];

/** Canonical URL, Open Graph and Twitter card for one page, in one place. */
export function pageMeta({
  path,
  title,
  description,
  image,
  type = "website",
  publishedTime,
  absoluteTitle = false,
}: {
  path: string;
  title: string;
  /** Use the title as given, without the "— Md. Danial Dirar" suffix. */
  absoluteTitle?: boolean;
  description: string;
  image?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
}): Metadata {
  // A page's own picture, or the site card (app/opengraph-image.png): a page
  // that sets openGraph would otherwise drop the inherited one.
  const images = [
    image
      ? { url: abs(image) }
      : { url: abs("/opengraph-image.png"), width: 1200, height: 630, alt: `${site.fullName} — ${site.role}` },
  ];
  // Shared cards carry the name too, whatever the page.
  const fullTitle = absoluteTitle ? title : `${title} — ${site.fullName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.fullName,
      locale: "en_US",
      title: fullTitle,
      description,
      images,
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: [site.url] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.fullName,
    alternateName: ALT_NAMES,
    givenName: "Danial",
    familyName: "Dirar",
    url: site.url,
    image: abs(founderPhoto.src),
    description: site.description,
    jobTitle: "Executive (AI Engineering)",
    worksFor: [
      { "@type": "Organization", name: "Divergent Technologies Limited", url: "https://divergenttechbd.com" },
      { "@type": "Organization", name: "Haifa Intelligence" },
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "BRAC University", url: "https://www.bracu.ac.bd" },
      { "@type": "EducationalOrganization", name: "Govt. City College, Rajshahi" },
      { "@type": "EducationalOrganization", name: "Govt. Laboratory High School, Rajshahi" },
    ],
    knowsAbout: KNOWS_ABOUT,
    homeLocation: {
      "@type": "Place",
      name: "Dhaka, Bangladesh",
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    },
    nationality: { "@type": "Country", name: "Bangladesh" },
    email: `mailto:${site.email}`,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: site.social.orcid.split("/").pop(),
    },
    sameAs: [site.social.github, site.social.linkedin, site.social.scholar, site.social.orcid],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: `${site.fullName} — ${site.role}`,
    alternateName: site.name,
    description: site.description,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

/** /about: Google's ProfilePage markup, about the one Person. */
export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: abs("/about"),
    name: `About ${site.fullName}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

export function scholarlyArticleJsonLd(paper: ResearchPaper) {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    abstract: paper.abstract,
    datePublished: String(paper.year),
    author: paper.authors
      .filter((a) => a.role !== "supervisor")
      .map((a) => (a.self ? { "@id": PERSON_ID } : { "@type": "Person", name: a.name })),
    keywords: paper.topics.join(", "),
    ...(paper.doi
      ? {
          url: doiUrl(paper.doi),
          sameAs: doiUrl(paper.doi),
          identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi },
        }
      : {}),
    ...(paper.status === "published"
      ? {
          isPartOf: {
            "@type": "PublicationVolume",
            volumeNumber: paper.volume?.replace(/^Vol\.\s*/, ""),
            isPartOf: { "@type": "Periodical", name: paper.venue, publisher: paper.journal?.publisher },
          },
          publisher: { "@type": "Organization", name: paper.journal?.publisher ?? "Springer Nature" },
        }
      : { creativeWorkStatus: "In progress" }),
  };
}

export function blogPostingJsonLd(post: {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  cover?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: abs(`/blog/${post.slug}`),
    mainEntityOfPage: abs(`/blog/${post.slug}`),
    image: abs(post.cover ?? "/opengraph-image.png"),
    keywords: post.tags.join(", "),
    inLanguage: "en",
    author: { "@id": PERSON_ID, name: site.fullName, url: site.url },
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.summary,
    abstract: project.description,
    url: abs(`/projects/${project.slug}`),
    image: abs(project.image.src),
    dateCreated: project.year,
    keywords: [...project.tags, ...project.stack].join(", "),
    creator: { "@id": PERSON_ID, name: site.fullName },
    ...(project.repo ? { sameAs: project.repo } : {}),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

/** Structured data as a plain script tag, as the Next.js JSON-LD guide shows. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
