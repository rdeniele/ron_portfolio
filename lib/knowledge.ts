import { certificates } from "./certificates";
import { chapters, toolNames } from "@/components/portfolio/collection";
import type { StageId } from "@/components/stage/config";
import { blogPosts } from "@/lib/blog";
import { career, routeSeo, homeSeo, portfolioWorks } from "@/lib/seo";
import { about, contact, devProfile, services, siteConfig, skillGroups } from "@/lib/site";

/**
 * the whole portfolio as plain markdown: served at /llms.txt for answer
 * engines, and given to the "ask about me" chat as its only knowledge.
 */
export function portfolioMarkdown(): string {
  const url = (path: string) => `${siteConfig.url}${path}`;
  const crafts = [
    { id: "dev" as const, label: "Development" },
    { id: "video" as const, label: "Video editing" },
    { id: "art" as const, label: "Art and design" },
  ];

  const lines = [
    "# Ron Deniele D. Paragoso",
    "",
    `> ${homeSeo.headline} Ron is ${devProfile.availability} remotely.`,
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
    ...skillGroups.map((g) => `- ${g.group}: ${g.skills.join(", ")}`),
    "",
    "## Services",
    "",
    ...services.map((sv) => `- ${sv.title}: ${sv.description}`),
    "",
    ...crafts.flatMap(({ id, label }) => [
      `## Selected work: ${label}`,
      "",
      ...portfolioWorks[id].map(w => `- ${w.title}${w.liveUrl ? ` (${w.liveUrl})` : ""}: ${w.description}`),
      "",
    ]),
    "## Experience",
    "",
    ...career.flatMap((job) => job.roles.map((r) => `- ${r.title}, ${job.company} (${job.location}), ${r.period}: ${r.bullets.join(" ")}`)),
    "",
    "## Questions",
    "",
    ...[homeSeo, routeSeo.video, routeSeo.art].flatMap(page => page.faq.flatMap(({ q, a }) => [`### ${q}`, "", a, ""])),
    "## Blog posts",
    "",
    ...blogPosts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.description}`),
    "",
    "## Certificates",
    ...Array.from(new Set(Object.values(certificates).flat())).map(c => `- [${c.title}](${url("/certificates/" + c.file)}) · ${c.issuer}, ${c.date}`),
    "## Contact",
    "",
    `- Email: ${contact.email}`,
    ...contact.socials.map((s) => `- ${s.label}: ${s.href}`),
    "",
  ];

  return lines.join("\n");
}

/** Restrict each specialist assistant to that portfolio's work and shared contact facts. */
export function specialistProfile(id: StageId) {
  const page = routeSeo[id];
  const chapter = chapters[id === "dev" ? "web" : id === "video" ? "video-editor" : "art"];
  return [
    page.headline, page.description,
    `Ron is ${devProfile.availability} remotely. Contact: ${contact.email}`,
    siteConfig.url + page.path,
    ...chapter.skills.map(([group, tools]) => group + ": " + tools.map(t => toolNames[t]).join(", ")),
    ...certificates[id].map(c => [c.title, c.issuer, c.date, siteConfig.url + "/certificates/" + c.file].join(" ")),
    ...page.ai.filter(line => !line.startsWith("design to code:")),
    ...portfolioWorks[id].map(w => [w.title, w.description, w.liveUrl, w.links?.[0]?.href].filter(Boolean).join(" ")),
    ...page.faq.filter(item => !item.q.includes("working website")).map(({q, a}) => q + " " + a),
    ...(id === "dev" ? career.flatMap(job => job.roles.map(role =>
      job.company + " " + role.period + " " + role.bullets.filter(b => /web|app|backend|front-end|landing page|system/i.test(b)).join(" "))) : []),
  ].join("\n");
}
