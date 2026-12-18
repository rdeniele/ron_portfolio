import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/web"), changeFrequency: "weekly", priority: 1 },
    { url: url("/video-editor"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/art"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/web/game"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/shop"), changeFrequency: "weekly", priority: 0.7 },
    ...blogPosts.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: url("/llms.txt"), changeFrequency: "weekly", priority: 0.3 },
  ];
}
