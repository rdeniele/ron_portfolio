import type { Metadata } from "next";
import { refContent } from "@/components/stage/content";
import type { StageId } from "@/components/stage/config";
import { about, contact, devProfile, experience, identity, services, siteConfig, skillGroups, type Work } from "@/lib/site";

/*
 * search and answer engine copy for the three handheld routes.
 *
 * the handheld itself is an interactive app, so every route also ships this
 * same content as server-rendered text (the "text version" panel), json-ld,
 * and /llms.txt. every claim here comes from lib/site.ts: projects, roles,
 * bullets. no invented numbers or clients.
 */

export type RouteSeo = {
  path: string;
  /** shown in the tab and on search results, before the site name */
  title: string;
  description: string;
  jobTitle: string;
  /** the one-line pitch at the top of the text version */
  headline: string;
  keywords: string[];
  /** what ron does with ai on this craft, each line backed by real work */
  ai: string[];
  /** what this craft offers, as schema.org services */
  services: { name: string; description: string }[];
  faq: { q: string; a: string }[];
};

const name = "Ron Deniele D. Paragoso";

const nameKeywords = [
  "ron deniele d. paragoso",
  "ron deniele paragoso",
  "ron paragoso",
  "rond paragoso",
  "ronddpixels",
];

const hireKeywords = [
  "remote developer philippines",
  "freelancer philippines",
  "hire remote",
  "open to full-time, contract and freelance work",
];

const svc = (match: RegExp) =>
  services.filter((s) => match.test(s.title)).map((s) => ({ name: s.title, description: s.description }));

export const routeSeo: Record<StageId, RouteSeo> = {
  dev: {
    path: "/web",
    title: "full stack & ai developer for hire, web, mobile and desktop apps",
    description:
      "ron deniele d. paragoso is an ai-native full stack developer in the philippines who plans, designs, builds and ships web, android and windows apps with next.js, react, typescript, laravel and supabase.",
    jobTitle: devProfile.jobTitle,
    headline: devProfile.pitch,
    keywords: [
      ...nameKeywords,
      "full stack developer",
      "full stack web developer",
      "ai-native developer",
      "ai developer",
      "ai agent developer",
      "local llm app developer",
      "on-device ai android",
      "llm integration",
      "claude code",
      "codex",
      "software engineer",
      "software architect",
      "web and app developer",
      "mobile app developer",
      "react native developer",
      "expo developer",
      "windows app developer",
      "desktop app developer",
      "next.js developer",
      "react developer",
      "typescript developer",
      "node.js developer",
      "laravel developer",
      "php developer",
      "python developer",
      "django developer",
      ".net developer",
      "PERN stack developer",
      "supabase developer",
      "postgresql",
      "mysql",
      "tailwind css",
      "landing page developer",
      "saas front-end developer",
      "seo-friendly websites",
      ...hireKeywords,
      "hire full stack developer",
      "freelance full stack developer",
    ],
    ai: [
      "ai-native workflow: claude code and codex across the whole process, plan, architect, design, build, ship and manage.",
      "ai agents: betacode, an open-source, local-first ai coding agent that inspects a project, edits files, runs the tests, reads failures and fixes them, with every change shown as a diff and risky actions behind an approval.",
      "on-device llms: foxtrot mind, a private, offline ai companion for android that runs a qwen3 model on the phone through llama.rn, with streamed replies.",
      "ai products: wisker, a study platform that turns pdfs, slides and images into summaries, quizzes and flashcards.",
      "ai automation: landing pages wired to a cms, ai and a backend that keep publishing on their own, turning a list of topics into seo-tuned posts (gintex.ai).",
      "front-end for ai saas platforms with next.js and tailwind css, on a 3-person front-end team (outrank strategy).",
    ],
    services: svc(/web|apps|backend|maintenance/),
    faq: [
      {
        q: "Who is Ron Deniele D. Paragoso?",
        a: `${devProfile.pitch} He builds websites, web apps, Android apps and Windows apps, and works remotely from the Philippines.`,
      },
      {
        q: "What tech stack does Ron Paragoso use?",
        a: `${devProfile.stack.join(", ")}.`,
      },
      {
        q: "Does Ron Paragoso have AI development experience?",
        a: "Yes. He built Betacode, an open-source, local-first AI coding agent; Foxtrot Mind, an offline Android AI companion that runs a Qwen3 model on the phone; and Wisker, an AI study platform. He has also built AI-wired landing pages that publish SEO-tuned posts on their own, and front-ends for AI SaaS platforms. He works with Claude Code and Codex.",
      },
      {
        q: "What has Ron Paragoso built?",
        a: "Tambay, a community app for Filipino barkadas that runs on the web, Windows and Android and got 336 signups in its first three days; a membership system for Daryl Fitness Gym that replaced its paper sign-in sheet; Betacode; Wisker; and client sites for real estate, AI and health brands.",
      },
      {
        q: "Is Ron Paragoso available for hire?",
        a: `Yes, he is ${devProfile.availability}, working remotely.`,
      },
    ],
  },
  video: {
    path: "/video-editor",
    title: "video editor for hire, ads, ai video and short-form content",
    description:
      "ron deniele d. paragoso edits video ads, app demos, ai ugc ads, short films and tiktok and youtube shorts, using capcut, elevenlabs and higgsfield. open to remote work.",
    jobTitle: "Video Editor",
    headline: refContent.video.intro,
    keywords: [
      ...nameKeywords,
      "video editor",
      "freelance video editor",
      "ai video editor",
      "ai video production",
      "ai ugc ads",
      "ugc video editor",
      "short-form video editor",
      "tiktok editor",
      "youtube shorts editor",
      "reels editor",
      "video ads editor",
      "product demo video",
      "app demo video",
      "saas video ads",
      "real estate video ads",
      "podcast editor",
      "motion graphics",
      "word-by-word captions",
      "capcut",
      "elevenlabs",
      "higgsfield",
      "anime edits",
      ...hireKeywords,
      "hire video editor",
    ],
    ai: [
      "ai video production: higgsfield and claude for generated shots and design, elevenlabs for voice, capcut for the edit (gintex.ai).",
      "ai ugc ads for a sticker brand and a skincare ointment brand.",
      "ai characters: the glass skeleton explainer, starring an ai-generated glass-body character, cut with bold word-by-word captions.",
      "still here, a short animated film made for the higgsfield talent contest.",
      "a series of video ads for an ai saas company, made as its full-stack marketer.",
    ],
    services: svc(/video|marketing/),
    faq: [
      {
        q: "What kind of videos does Ron Paragoso edit?",
        a: "Video ads, app demo ads, AI UGC-style ads, short animated films, anime edits, TikTok and YouTube Shorts, and podcast episodes.",
      },
      {
        q: "What tools does Ron Paragoso use for video?",
        a: "CapCut for the edit, ElevenLabs for voice, and Higgsfield and Claude for generated shots and design.",
      },
      {
        q: "Does Ron Paragoso make AI videos?",
        a: "Yes. He made Still Here for the Higgsfield talent contest, the Glass Skeleton AI explainer, AI UGC ads for sticker and skincare brands, and ad series for AI companies like GeoRepute.ai.",
      },
      {
        q: "Is Ron Paragoso available for video editing work?",
        a: `Yes, he is ${devProfile.availability}, working remotely.`,
      },
    ],
  },
  art: {
    path: "/art",
    title: "graphic designer & digital artist for hire, branding and packaging",
    description:
      "ron deniele d. paragoso designs brand identities, can and packaging labels, posters, social campaigns and ai-generated characters, with a background in drawing and painting.",
    jobTitle: "Graphic Designer and Digital Artist",
    headline: refContent.art.intro,
    keywords: [
      ...nameKeywords,
      "graphic designer",
      "freelance graphic designer",
      "digital artist",
      "brand identity designer",
      "logo design",
      "packaging design",
      "can label design",
      "beverage packaging design",
      "poster design",
      "social media graphics",
      "carousel design",
      "launch campaign graphics",
      "ai image generation",
      "ai character design",
      "illustration",
      "figma",
      ...hireKeywords,
      "hire graphic designer",
    ],
    ai: [
      "ai image generation: the glass skeleton character, a translucent glass body with the full skeleton visible, made for a short-form explainer series.",
      "brand campaigns for ai companies: georepute.ai banners and posts, and a copyup.ai carousel.",
      "design to code: figma, figma-to-code and claude to move from a design to a finished page (holistic seo digital).",
    ],
    services: svc(/art|marketing/),
    faq: [
      {
        q: "What design work does Ron Paragoso do?",
        a: "Brand identity and logos, can and packaging labels like the Vi+Cola flavor line and Pulse Cola, posters, social media carousels and launch posts, and AI-generated characters.",
      },
      {
        q: "Does Ron Paragoso use AI for design?",
        a: "Yes, for AI image generation such as the Glass Skeleton character, alongside hand design. He started with drawing and painting and brought both into his digital work.",
      },
      {
        q: "Is Ron Paragoso available for design work?",
        a: `Yes, he is ${devProfile.availability}, working remotely.`,
      },
    ],
  },
};

/* ------------------------------------------------------------- metadata */

export function routeMetadata(id: StageId): Metadata {
  const seo = routeSeo[id];
  const url = `${siteConfig.url}${seo.path}`;
  const full = `${seo.title} - ${siteConfig.name}`;
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: seo.path },
    openGraph: {
      type: "profile",
      url,
      title: full,
      description: seo.description,
      images: [{ url: siteConfig.ogImage, width: 760, height: 760, alt: name }],
    },
    twitter: { card: "summary_large_image", title: full, description: seo.description, images: [siteConfig.ogImage] },
  };
}

/* -------------------------------------------------------------- json-ld */

const worksOf = (id: StageId): Work[] => refContent[id].sections.flatMap((s) => s.items);

export function routeJsonLd(id: StageId) {
  const seo = routeSeo[id];
  const url = `${siteConfig.url}${seo.path}`;
  const personId = `${siteConfig.url}/#person`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name,
    alternateName: [siteConfig.alternateName, "Ron Paragoso"],
    url,
    image: `${siteConfig.url}${identity.portrait}`,
    email: `mailto:${contact.email}`,
    jobTitle: seo.jobTitle,
    description: `${seo.headline} ${about.lede}`,
    address: { "@type": "PostalAddress", addressCountry: "PH" },
    sameAs: siteConfig.sameAs,
    knowsAbout: Array.from(new Set([
      ...(id === "dev" ? devProfile.stack : []),
      ...skillGroups.flatMap((g) => g.skills),
      "AI-native development",
      "AI agents",
      "local LLMs",
      "AI video production",
      "AI image generation",
    ])),
    hasOccupation: {
      "@type": "Occupation",
      name: seo.jobTitle,
      occupationLocation: { "@type": "Country", name: "Philippines" },
      skills: (id === "dev" ? devProfile.stack : skillGroups.flatMap((g) => g.skills)).join(", "),
    },
    makesOffer: seo.services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.description, provider: { "@id": personId } },
    })),
  };

  const items = worksOf(id);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: `${seo.title} - ${siteConfig.name}`,
        description: seo.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: { "@id": personId },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      person,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: seo.jobTitle, item: url },
        ],
      },
      {
        "@type": "ItemList",
        name: `Selected work by ${name}`,
        numberOfItems: items.length,
        itemListElement: items.map((w, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: w.title,
            description: w.description,
            ...(w.liveUrl ? { url: w.liveUrl } : {}),
            ...(w.image ? { image: w.image.startsWith("http") ? w.image : `${siteConfig.url}${encodeURI(w.image)}` } : {}),
            creator: { "@id": personId },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: seo.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
}

/** experience, newest first, as the text version and llms.txt list it */
export const career = experience.map((e) => ({
  company: e.company,
  location: e.location,
  roles: e.roles.map((r) => ({ title: r.title, period: r.period, bullets: r.bullets })),
}));
