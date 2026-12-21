import { certificates } from "./certificates";
import type { Metadata } from "next";
import type { StageId } from "@/components/stage/config";
import { contact, devProfile, experience, services, siteConfig, type Work } from "@/lib/site";
import { collection } from "@/components/portfolio/collection";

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
  "remote work Philippines",
  "freelancer philippines",
  "hire remote",
  "open to full-time, contract and freelance work",
];

const svc = (match: RegExp) =>
  services.filter((s) => match.test(s.title)).map((s) => ({ name: s.title, description: s.description }));

export const routeSeo: Record<StageId, RouteSeo> = {
  dev: {
    path: "/dev",
    title: "Full-Stack & AI Developer | Next.js, React and Node.js",
    description: "Hire Ron Paragoso for remote full-stack development. Ron has built 15+ responsive sites, Next.js SaaS interfaces and AI tools.",
    jobTitle: "Full-Stack Developer & AI Engineer",

    headline: "Ron Paragoso is a full-stack developer in the Philippines. He builds Next.js websites, SaaS dashboards, AI tools and cross-platform apps for remote teams.",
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
      "Wisker is an interactive learning app for children. Parents and teachers are the intended subscribers, with one seat per child.",
      "ai automation: landing pages wired to a cms, ai and a backend that keep publishing on their own, turning a list of topics into seo-tuned posts (gintex.ai).",
      "front-end for ai saas platforms with next.js and tailwind css, on a 3-person front-end team (outrank strategy).",
    ],
    services: svc(/web|apps|backend|maintenance/),
    faq: [
      {
        q: "Can Ron turn Figma designs into a responsive Next.js site?",
        a: "Yes. At Outrank Strategy, Ron built reusable React interfaces for AI SaaS products with Next.js and Tailwind CSS. He worked with a six-person development team to test the UI and connect it to the backend.",
      },
      {
        q: "What backend technologies does Ron use?",
        a: "Ron works with PostgreSQL, Express, React and Node.js (the PERN stack). He also works with PHP and Laravel, Python and Django, .NET, Supabase and MySQL.",
      },
      {
        q: "Can Ron build real estate websites and track conversions?",
        a: "Yes. For The Rise Collective, Ron built responsive sites from Figma and Canva designs. He set up Google Analytics and Google Tag Manager dashboards that cut manual reporting time by 50%.",
      },
      {
        q: "Can Ron automate content publishing for a marketing team?",
        a: "At Gintex AI, Ron connected a content management system to an AI workflow that turns a list of topics into posts and publishes them automatically.",
      },
      {
        q: "Can he build apps for web, Android and Windows?",
        a: "Yes. Ron built Tambay for all three platforms from one codebase. It supports voice rooms, screen sharing and a shared music queue, and attracted 336 signups in its first three days.",
      },
      {
        q: "Does Ron work with website builders and online stores?",
        a: "Ron works with Wix, Webflow, WordPress and Shopify. His custom e-commerce work includes the Vitcola storefront with an interactive product display and shopping cart.",
      },
      {
        q: "How does Wisker help children learn through play?",
        a: "Children practice counting by filling a fruit bowl and explore fractions by breaking a chocolate bar into equal parts. Ron is building Wisker for families and classrooms, with a planned subscription of one seat per child.",
      },
      {
        q: "Does Ron Paragoso have AI development experience?",
        a: "Ron built the original version of Wisker to turn study materials into quizzes and flashcards, BetaCode to help developers edit and test local code, and Foxtrot Mind to run an AI companion offline on Android.",
      },
      {
        q: "Is Ron Paragoso available for hire?",
        a: `Yes. Ron is ${devProfile.availability} remotely. Email ${contact.email} with your project scope, timeline and budget.`,
      },
    ],
  },
  video: {
    path: "/video-editor",
    title: "Video Editor for SaaS Ads, Reels & App Demos",
    description: "Ron Paragoso is a remote video editor in the Philippines. Watch SaaS ads, Wisker app demos, AI explainers and short-form edits for TikTok and YouTube.",
    jobTitle: "Video Editor",
    headline: "Ron Paragoso is a video editor based in the Philippines. He writes scripts and edits social ads, product demos and short films for remote clients.",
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
        q: "Can Ron script and edit a video ad for a SaaS product?",
        a: "Yes. Ron wrote and edited three GeoRepute AI ads explaining how businesses appear in search and AI answers. He also designed the website and social graphics for the campaign.",
      },
      {
        q: "Where can I see a product demo or app walkthrough?",
        a: "The video gallery includes two demos of Wisker’s original AI study tools. The GeoRepute series shows how Ron condenses a software pitch into a short ad.",
      },
      {
        q: "Does Ron edit vertical videos for TikTok, Reels and YouTube Shorts?",
        a: "Yes. See the Airi Chwan TikTok edits for short-form storytelling and the Glass Skeleton explainer for timed captions and AI-generated visuals.",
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
        a: `Yes. Ron is ${devProfile.availability} remotely. Email ${contact.email} with your project scope, timeline and budget.`,
      },
    ],
  },
  art: {
    path: "/art",
    title: "Graphic Designer | Branding, Packaging & Social Media",
    description: "Explore Ron Paragoso’s graphic design portfolio from the Philippines. See the Vitcola brand kit and packaging, a CopyUp AI carousel and Tambay launch posts.",
    jobTitle: "Graphic Designer and Digital Artist",
    headline: "Ron Paragoso is a graphic designer and digital artist in the Philippines. He designs brand identities, beverage packaging and social campaigns.",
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
      "brand campaigns for ai companies: a six-slide carousel for CopyUp AI.",
      "design to code: figma, figma-to-code and claude to move from a design to a finished page (holistic seo digital).",
    ],
    services: svc(/art|marketing/),
    faq: [
      {
        q: "What design work does Ron Paragoso do?",
        a: "Ron designs logos, posters, social media carousels and launch campaigns. His work includes the Vitcola wordmark and a series of feature posts for Tambay.",
      },
      {
        q: "Can Ron design a drink brand from logo to launch?",
        a: "The Vitcola brand kit brings the logo, palette, typography, can design, merchandise and business cards together in one project.",
      },
      {
        q: "Does Ron design social posts for tech companies?",
        a: "Yes. Ron designed a CopyUp AI carousel and feature posts for Tambay. He works with Figma and Canva.",
      },
      {
        q: "Can Ron turn a brand design into a working website?",
        a: "Yes. The Vitcola design work continues into an interactive storefront in his development portfolio. Ron also builds landing pages from Figma and Canva layouts.",
      },
      {
        q: "Does Ron Paragoso use AI for design?",
        a: "Yes. Ron uses AI image generation alongside hand drawing. He started with drawing and painting and brought both into his digital work.",
      },
      {
        q: "Is Ron Paragoso available for design work?",
        a: `Yes. Ron is ${devProfile.availability} remotely. Email ${contact.email} with your project scope, timeline and budget.`,
      },
    ],
  },
};

/* ------------------------------------------------------------- metadata */

export function routeMetadata(id: StageId): Metadata {
  const seo = routeSeo[id];
  const url = `${siteConfig.url}${seo.path}`;
  const full = `${seo.title} | Ron Paragoso`;
  return {
    title: { absolute: full },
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

export const homeSeo = {
  path: routeSeo.dev.path,
  title: siteConfig.title,
  description: siteConfig.description,
  headline: "Ron Deniele D. Paragoso is a full-stack developer and AI engineer based in the Philippines. He builds websites, cross-platform apps and AI tools for remote teams.",
  faq: [
    ...routeSeo.dev.faq.slice(0, -1),
    {
      q: "What remote roles is Ron available for?",
      a: `Ron is ${devProfile.availability}. His main focus is full-stack development, including front-end work for SaaS teams, backend APIs, AI chatbots and workflow automation.`,
    },
    {
      q: "Which industries has Ron worked in?",
      a: "Ron has built 15+ responsive websites across real estate, AI SaaS and marketing. His remote work includes The Rise Collective, Outrank Strategy, Holistic SEO Digital and Gintex AI.",
    },
    {
      q: "Which projects should I look at first?",
      a: "Start with Tambay for a cross-platform app, Wisker for interactive children’s lessons and Camel House for an interactive real estate site. For creative work, look at the GeoRepute video ads and Vitcola brand kit.",
    },
    {
      q: "Can Ron handle both development and launch content?",
      a: "Yes. Ron built Tambay and designed the posts introducing its features. For GeoRepute AI, he designed the website and social graphics and scripted and edited the ads.",
    },
    {
      q: "What is Ron’s educational background?",
      a: "Ron graduated from the University of St. La Salle in 2025 with a Bachelor of Science in Computer Science.",
    },
    {
      q: "How do I contact Ron about a job or project?",
      a: `Email ${contact.email} with the role or project scope, timing and budget. For remote roles, include any required working hours and time zone.`,
    },
  ],
};

export const portfolioWorks: Record<StageId, Work[]> = {
  dev: collection.web,
  video: collection["video-editor"],
  art: collection.art,
};

export function routeJsonLd(id: StageId | "home") {
  const seo = id === "home" ? homeSeo : routeSeo[id];
  const url = `${siteConfig.url}${seo.path}`;
  const personId = `${siteConfig.url}/#person`;
  const person = {
    "@type": "Person",
    "@id": personId,
    name,
    alternateName: [siteConfig.alternateName, "Ron Paragoso", "Ron Deniele Paragoso"],
    url: siteConfig.url + homeSeo.path,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    email: contact.email,
    jobTitle: routeSeo.dev.jobTitle,
    description: homeSeo.headline,
    address: { "@type": "PostalAddress", addressCountry: "PH" },
    sameAs: siteConfig.sameAs,
    hasCredential: certificates[id === "home" ? "dev" : id].map(c => ({
      "@type": "EducationalOccupationalCredential", name: c.title, credentialCategory: "verification" in c ? "Course completion badge" : "Certificate of completion",
      ...("verification" in c && { sameAs: c.verification }),
      url: siteConfig.url + "/certificates/" + c.file,
    })),
    knowsAbout: [...devProfile.stack, "AI automation", "Video editing", "Graphic design"],
    hasOccupation: Object.values(routeSeo).map(role => ({
      "@type": "Occupation", name: role.jobTitle,
      occupationLocation: { "@type": "Country", name: "Philippines" },
    })),
  };
  const items = portfolioWorks[id === "home" ? "dev" : id];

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
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: { "@id": personId },
        ...(id !== "home" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
        hasPart: { "@id": `${url}#faq` },
      },
      person,
      ...(id === "home" ? [] : [
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: siteConfig.name, item: siteConfig.url + homeSeo.path },
            { "@type": "ListItem", position: 2, name: routeSeo[id].jobTitle, item: url },
          ],
        },
      ]),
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
              image: (w.images ?? (w.image ? [w.image] : [])).map(src => new URL(src, siteConfig.url).href),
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
