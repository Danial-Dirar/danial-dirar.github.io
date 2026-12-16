import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Search and AI crawlers named outright, so no default or future policy
 * shuts out the bots that power ChatGPT search (OAI-SearchBot, Bing),
 * Claude (Claude-SearchBot, ClaudeBot), Perplexity and Google's AI answers.
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: "/admin" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
