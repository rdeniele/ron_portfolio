import { refContent } from "@/components/stage/content";
import type { StageId } from "@/components/stage/config";
import { platformsOfWork } from "@/lib/personas";
import { routeSeo } from "@/lib/seo";
import { affiliates, products } from "@/lib/shop";
import { about, contact, devProfile, experience, identity, services, skillGroups, type Work } from "@/lib/site";

/** one project as the handheld shows it; plain data so it crosses to the client */
export type CartWork = Work & { info?: string; logo?: boolean };

/** art pieces that are marks on a plain ground: shown whole on a white card */
const logoTitles = ["haulivo", "legality", "thoughts", "vireonest", "hayde park hotel"];

export type CartSection = { id: string; title: string; items: CartWork[] };

export type CartPage = { heading?: string; body?: string; list?: string[] }[];

export type CartJob = { company: string; location: string; roles: { title: string; period: string; bullets: string[] }[] };

export type CartLink = { label: string; href: string; sub?: string };

export type CartData = {
  id: StageId;
  /** the cartridge name on the label and in the boot screen */
  cart: string;
  role: string;
  /** the full job title for the page heading, from lib/seo */
  jobTitle: string;
  worksLabel: string;
  portrait: string;
  about: CartPage;
  sections: CartSection[];
  other: CartWork[];
  jobs: CartJob[];
  skillsLabel: string;
  skills: CartPage;
  services: CartPage;
  contact: CartLink[];
  shop: { guides: CartLink[]; gear: CartLink[] };
};

export const carts: { id: StageId; path: string; cart: string }[] = [
  { id: "dev", path: "/dev", cart: "dev" },
  { id: "video", path: "/video-editor", cart: "video" },
  { id: "art", path: "/art", cart: "art" },
];

const infoOf = (id: StageId, work: Work) =>
  id === "dev"
    ? platformsOfWork(work).join(" / ")
    : id === "art" && (work.images?.length ?? 0) > 1
      ? `${work.images?.length} pieces`
      : work.role;

const tag = (id: StageId) => (work: Work): CartWork => ({
  ...work,
  info: infoOf(id, work),
  ...(id === "art" && logoTitles.includes(work.title) ? { logo: true } : {}),
});

const worksLabel: Record<StageId, string> = { dev: "works", video: "reel", art: "gallery" };

const skillsFor: Record<StageId, { label: string; page: CartPage }> = {
  dev: {
    label: "stack",
    page: [
      { heading: "stack", list: devProfile.stack },
      { heading: "process", list: devProfile.process },
      { heading: "also", list: skillGroups[0].skills },
    ],
  },
  video: {
    label: "skills",
    page: [
      { heading: "video", list: skillGroups[3].skills.filter((s) => /video|motion|ai/.test(s)) },
      { heading: "content", list: skillGroups[1].skills },
    ],
  },
  art: {
    label: "skills",
    page: [
      { heading: "design", list: skillGroups[3].skills.filter((s) => !/video|motion/.test(s)) },
      { heading: "content", list: skillGroups[1].skills.slice(0, 4) },
    ],
  },
};

const serviceTitles: Record<StageId, RegExp> = {
  dev: /web|apps|backend|maintenance/,
  video: /video|marketing/,
  art: /art|marketing/,
};

export function cartData(id: StageId): CartData {
  const content = refContent[id];
  const intro: CartPage = [
    { heading: content.role, body: content.intro },
    ...(id === "dev" ? [{ body: devProfile.pitch }, { heading: "status", body: devProfile.availability }] : []),
    { body: about.lede },
    ...about.sections.map(({ label, body }) => ({ heading: label, body })),
  ];

  return {
    id,
    cart: carts.find((c) => c.id === id)!.cart,
    role: content.role,
    jobTitle: routeSeo[id].jobTitle,
    worksLabel: worksLabel[id],
    portrait: identity.portrait,
    about: intro,
    sections: content.sections.map((s) => ({ ...s, items: s.items.map(tag(id)) })),
    other: content.other.map(tag(id)),
    jobs: experience.map((e) => ({
      company: e.company,
      location: e.location,
      roles: e.roles.map(({ title, period, bullets }) => ({ title, period, bullets })),
    })),
    skillsLabel: skillsFor[id].label,
    skills: skillsFor[id].page,
    services: services
      .filter((s) => serviceTitles[id].test(s.title))
      .map(({ title, description }) => ({ heading: title, body: description })),
    contact: [
      { label: "email", href: `mailto:${contact.email}`, sub: contact.email },
      ...contact.socials.map(({ label, href }) => ({ label, href, sub: href.replace(/^https?:\/\/(www\.)?/, "") })),
      { label: "writing", href: "/blog", sub: "the blog" },
      ...(id === "dev" ? [{ label: "game dev", href: "/web/game", sub: "playable work" }] : []),
    ],
    shop: {
      guides: products.map((p) => ({ label: p.name, href: p.href, sub: `${p.price} on gumroad` })),
      gear: affiliates.map((a) => ({ label: a.name, href: a.href, sub: `${a.store}, affiliate link` })),
    },
  };
}
