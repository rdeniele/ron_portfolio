import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/** open to search and answer engines alike; the portfolio is meant to be found */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
