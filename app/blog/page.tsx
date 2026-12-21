import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/portfolio/Shell";
import s from "@/components/portfolio/portfolio.module.css";
import { siteConfig } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "blog",
  description:
    "articles on building learning apps like wisker, tools for studying smarter, and my journey across web development, ai, and marketing, written by ron deniele d. paragoso.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/blog`,
    title: `blog | ${siteConfig.name}`,
    description:
      "articles on building learning apps like wisker, tools for studying smarter, and my journey across web development, ai, and marketing.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 760,
        height: 760,
        alt: siteConfig.name,
      },
    ],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "home", item: siteConfig.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "blog",
      item: `${siteConfig.url}/blog`,
    },
  ],
};

export default function BlogsPage() {
  return <Shell current="blog">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    <section className={s.gallery}>
      <h1>Blog</h1>
      <ul className={s.grid}>
        {[...blogPosts].sort((a, b) => b.date.localeCompare(a.date)).map(post =>
          <li className={s.card} key={post.slug}>
            <Link className={s.post} href={`/blog/${post.slug}`}>
              <span className={s.thumb}>
                <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width:650px) 90vw, (max-width:900px) 45vw, 30vw" />
              </span>
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
              })}</time>
              <h2>{post.shortTitle ?? post.title}</h2>
              <p>{post.description}</p>
            </Link>
          </li>)}
      </ul>
    </section>
  </Shell>;
}
