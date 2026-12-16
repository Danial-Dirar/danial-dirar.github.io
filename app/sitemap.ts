import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { projects } from "@/lib/data/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  // Pages built from data change whenever the site is rebuilt.
  const built = new Date();
  return [
    { url: url("/"), lastModified: built, changeFrequency: "monthly", priority: 1 },
    { url: url("/about"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/research"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: url("/projects"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/blog"), lastModified: built, changeFrequency: "weekly", priority: 0.8 },
    ...projects.map((p) => ({
      url: url(`/projects/${p.slug}`),
      lastModified: built,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...getAllPosts().map((post) => ({
      url: url(`/blog/${post.slug}`),
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
