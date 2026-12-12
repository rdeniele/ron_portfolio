import type { Metadata } from "next";
import PersonaRoot from "@/components/persona/PersonaRoot";
import WebPersona from "@/components/persona/web/WebPersona";
import { webFonts } from "@/lib/fonts";
import { personaMeta, personaWorks } from "@/lib/personas";
import { devProfile, identity, services, siteConfig } from "@/lib/site";

const meta = personaMeta.web;
const pageUrl = `${siteConfig.url}${meta.path}`;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: [
    "full stack developer",
    "full stack web developer",
    "AI-native developer",
    "multidisciplinary developer",
    "software engineer",
    "software architect",
    "web and app developer",
    "mobile app developer",
    "react native developer",
    "windows app developer",
    "next.js developer",
    "react developer",
    "typescript developer",
    "laravel developer",
    "php developer",
    "python developer",
    "django developer",
    ".net developer",
    "node.js developer",
    "PERN stack developer",
    "supabase developer",
    "postgresql",
    "mysql",
    "tailwind css",
    "claude code",
    "codex",
    "remote developer philippines",
    "hire full stack developer",
    "freelance full stack developer",
    ...siteConfig.keywords.slice(0, 5),
  ],
  alternates: { canonical: meta.path },
  openGraph: {
    url: pageUrl,
    title: `${meta.title} - ${siteConfig.name}`,
    description: meta.description,
  },
  twitter: {
    title: `${meta.title} - ${siteConfig.name}`,
    description: meta.description,
  },
};

const person = {
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: "Ron Deniele D. Paragoso",
  alternateName: siteConfig.alternateName,
  url: pageUrl,
  image: `${siteConfig.url}${identity.portrait}`,
  jobTitle: devProfile.jobTitle,
  description: devProfile.pitch,
  sameAs: siteConfig.sameAs,
  knowsAbout: [
    ...devProfile.stack,
    "full stack development",
    "software architecture",
    "web design",
    "mobile app development",
    "desktop app development",
    "AI-native development",
    "product planning",
    "project management",
    "video editing",
    "digital marketing",
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: devProfile.jobTitle,
    skills: devProfile.stack.join(", "),
  },
};

/** answers mirror what the page says, so answer engines quote the page as it is */
const faq = [
  {
    q: "Who is Ron Deniele D. Paragoso?",
    a: `${devProfile.pitch} He builds websites, web apps, Android apps, and Windows apps.`,
  },
  {
    q: "What tech stack does Ron Deniele Paragoso use?",
    a: `${devProfile.stack.join(", ")}.`,
  },
  {
    q: "Is Ron Deniele Paragoso available for hire?",
    a: `Yes, he is ${devProfile.availability}. Services include ${services
      .slice(1, 6)
      .map((s) => s.title)
      .join(", ")}. He works remote.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: `${meta.title} - ${siteConfig.name}`,
      description: meta.description,
      mainEntity: { "@id": person["@id"] },
    },
    person,
    {
      "@type": "ItemList",
      name: "Projects by Ron Deniele D. Paragoso",
      numberOfItems: personaWorks.web.length,
      itemListElement: personaWorks.web.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: w.title,
          description: w.description,
          ...(w.liveUrl ? { url: w.liveUrl } : {}),
          creator: { "@id": person["@id"] },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <PersonaRoot persona="web" fonts={webFonts}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <WebPersona />
    </PersonaRoot>
  );
}
