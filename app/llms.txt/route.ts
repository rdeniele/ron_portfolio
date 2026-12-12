import { refContent } from "@/components/stage/content";
import { blogPosts } from "@/lib/blog";
import { career, routeSeo } from "@/lib/seo";
import { about, contact, devProfile, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt: the portfolio in plain markdown for ai assistants and answer engines */
export function GET() {
  const url = (path: string) => `${siteConfig.url}${path}`;
  const crafts = [
    { id: "dev" as const, label: "Development" },
    { id: "video" as const, label: "Video editing" },
    { id: "art" as const, label: "Art and design" },
  ];

  const lines = [
    "# Ron Deniele D. Paragoso",
    "",
    `> ${devProfile.pitch} Based in the Philippines, ${devProfile.availability}, working remotely.`,
    "",
    about.lede,
    "",
    ...about.sections.map((s) => `- ${s.label}: ${s.body}`),
    "",
    "## Portfolios",
    "",
    ...crafts.map(({ id, label }) => `- [${label}: ${routeSeo[id].title}](${url(routeSeo[id].path)}): ${routeSeo[id].description}`),
    `- [Writing](${url("/blog")}): posts on building Tambay, Wisker, the Daryl Fitness Gym system, and moving from computer science into web development and AI marketing.`,
    "",
    "## AI expertise",
    "",
    ...crafts.flatMap(({ id }) => routeSeo[id].ai.map((a) => `- ${a}`)),
    "",
    "## Stack",
    "",
    devProfile.stack.join(", "),
    "",
    ...crafts.flatMap(({ id, label }) => [
      `## Selected work: ${label}`,
      "",
      ...refContent[id].sections.flatMap((s) => s.items.map((w) => `- ${w.title}${w.liveUrl ? ` (${w.liveUrl})` : ""}: ${w.description}`)),
      "",
    ]),
    "## Experience",
    "",
    ...career.flatMap((job) => job.roles.map((r) => `- ${r.title}, ${job.company} (${job.location}), ${r.period}: ${r.bullets.join(" ")}`)),
    "",
    "## Questions",
    "",
    ...crafts.flatMap(({ id }) => routeSeo[id].faq.flatMap(({ q, a }) => [`### ${q}`, "", a, ""])),
    "## Blog posts",
    "",
    ...blogPosts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Contact",
    "",
    `- Email: ${contact.email}`,
    ...contact.socials.map((s) => `- ${s.label}: ${s.href}`),
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
