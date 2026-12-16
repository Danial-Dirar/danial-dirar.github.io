import { site } from "@/lib/site";
import { experience, education, achievements } from "@/lib/data/experience";
import { research, doiUrl } from "@/lib/data/research";
import { featuredProjects, projects } from "@/lib/data/projects";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

/**
 * /llms.txt (llmstxt.org): a plain-text brief for AI assistants and answer
 * engines, so ChatGPT, Claude, Perplexity and the like can say who Md.
 * Danial Dirar is and link here. Built from the same data as the pages, so
 * it never drifts from them.
 */
export function GET() {
  const url = (path: string) => `${site.url}${path}`;
  const authors = (names: { name: string; role?: string }[]) =>
    names.filter((a) => a.role !== "supervisor").map((a) => a.name).join(", ");

  const lines = [
    `# ${site.fullName}`,
    "",
    `> ${site.description}`,
    "",
    `${site.fullName} (also written Danial Dirar) is a machine-learning, AI and software engineer based in Dhaka, Bangladesh. He is Executive (AI Engineering) at Divergent Technologies Limited and founder of Haifa Intelligence, a local-AI studio. He studied Computer Science and Engineering at BRAC University, where his thesis forecasts groundwater levels in Bangladesh's Barind Tract with deep learning. He is a co-author of two peer-reviewed papers on managed aquifer recharge in Applied Water Science (Springer Nature, a Q1 journal).`,
    "",
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- GitHub: ${site.social.github}`,
    `- LinkedIn: ${site.social.linkedin}`,
    `- Google Scholar: ${site.social.scholar}`,
    `- ORCID: ${site.social.orcid}`,
    `- CV (PDF): ${url("/cv/danial-dirar-cv.pdf")}`,
    "",
    "## Pages",
    "",
    `- [About](${url("/about")}): experience, education, skills and publications`,
    `- [Research](${url("/research")}): published papers, ongoing research and the local-AI bench`,
    `- [Projects](${url("/projects")}): ${projects.length} projects in machine learning, AI, web, mobile and systems`,
    `- [Blog](${url("/blog")}): notes on machine learning, generative AI and local AI`,
    "",
    "## Experience",
    "",
    ...experience.map((e) => `- ${e.title}, ${e.org} (${e.when}): ${e.detail}`),
    "",
    "## Education",
    "",
    ...education.map((e) => `- ${e.title}, ${e.org} (${e.when}). ${e.detail}`),
    ...achievements.map((a) => `- Achievement: ${a.title} (${a.when}), ${a.org}.`),
    "",
    "## Research",
    "",
    ...research.map((r) =>
      [
        `- ${r.title}.`,
        `${authors(r.authors)}.`,
        r.status === "published"
          ? `${r.venue}${r.volume ? `, ${r.volume}` : ""} (${r.year}).${r.doi ? ` ${doiUrl(r.doi)}` : ""}`
          : `${r.venue} (in progress).`,
      ].join(" "),
    ),
    "",
    "## Selected projects",
    "",
    ...featuredProjects.map((p) => `- [${p.title}](${url(`/projects/${p.slug}`)}) (${p.year}): ${p.summary}`),
    "",
    "## Blog posts",
    "",
    ...getAllPosts().map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}) (${p.date}): ${p.excerpt}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
