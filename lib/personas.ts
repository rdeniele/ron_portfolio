import { blogPosts } from "@/lib/blog";
import { products } from "@/lib/shop";
import { experience, works, type Work, type WorkCategory } from "@/lib/site";

/* ---------------------------------------------------------------------------
 * routes
 * The three discipline links are the ones already on shared resumes, so their
 * paths never change. The game persona lives one level under /web.
 * ------------------------------------------------------------------------- */

export type PersonaId = "web" | "game" | "video" | "art";

export type Discipline = {
  id: "web" | "video-editor" | "art";
  path: string;
  /** label in the discipline switcher */
  nav: string;
};

export const disciplines: Discipline[] = [
  { id: "web", path: "/web", nav: "dev" },
  { id: "video-editor", path: "/video-editor", nav: "video" },
  { id: "art", path: "/art", nav: "art" },
];

export const defaultPath = "/web";

export const personaMeta: Record<
  PersonaId,
  { path: string; discipline: Discipline["id"]; title: string; description: string }
> = {
  web: {
    path: "/web",
    discipline: "web",
    title: "full stack web & app developer",
    description:
      "ron deniele d. paragoso is a multidisciplinary, AI-native full stack developer who plans, architects, designs, and builds websites, web apps, android apps, and windows apps from idea to launch, with next.js, react, react native, typescript, laravel, django, .net, supabase, and postgresql.",
  },
  game: {
    path: "/web/game",
    discipline: "web",
    title: "game developer",
    description:
      "games by ron deniele d. paragoso: habal-habal simulator, a godot motorcycle-taxi sim set in bacolod city, a phaser auto-battle rpg prototype, and daily word games.",
  },
  video: {
    path: "/video-editor",
    discipline: "video-editor",
    title: "video editor",
    description:
      "video editing work by ron deniele d. paragoso: ads, app demos, ugc-style edits, short films, and podcast cuts.",
  },
  art: {
    path: "/art",
    discipline: "art",
    title: "graphic designer & digital artist",
    description:
      "graphics design and digital art by ron deniele d. paragoso: brand graphics, posters, carousels, and publication material.",
  },
};

/* ---------------------------------------------------------------------------
 * the work each persona shows
 * ------------------------------------------------------------------------- */

const byCategory = (category: WorkCategory) =>
  works.filter((w) => w.category === category);

const byTitles = (titles: string[]) =>
  titles
    .map((t) => works.find((w) => w.title === t && w.category === "web development & design"))
    .filter((w): w is Work => Boolean(w));

/** playable web work: the phaser rpg prototype and the daily word games */
export const gameTitles = [
  "emerald horizons",
  "5 letter words finder",
  "wordsprint",
  "wordarcade",
];

export const personaWorks: Record<PersonaId, Work[]> = {
  web: byCategory("web development & design"),
  game: [...byCategory("game development"), ...byTitles(gameTitles)],
  video: byCategory("video editing"),
  art: byCategory("digital art"),
};

/** the five web projects on the front of the web persona, biggest first */
export const webFeatured = byTitles([
  "tambay",
  "daryl fitness gym",
  "wisker",
  "betacode",
  "alphadron",
]);

/* ---------------------------------------------------------------------------
 * platforms - what each dev project runs on, for the projects filter
 * ------------------------------------------------------------------------- */

export type Platform = "web" | "mobile" | "desktop";

export const platformNames: Record<Platform, string> = {
  web: "web",
  mobile: "mobile",
  desktop: "desktop",
};

/** projects that are not (only) websites; everything else is web */
const platformOverrides: Record<string, Platform[]> = {
  tambay: ["web", "desktop", "mobile"],
  animedelta: ["mobile"],
  alphadron: ["mobile"],
  "otter lane": ["mobile"],
  "foxtrot mind": ["mobile"],
  echolite: ["mobile", "web"],
  betacode: ["desktop"],
};

export const platformsOfWork = (work: Work): Platform[] =>
  platformOverrides[work.title] ?? ["web"];

/** technologies across the game work, for the game persona's skill tree */
export const gameStack = Array.from(
  new Set(personaWorks.game.flatMap((w) => w.technologies ?? [])),
);

/* ---------------------------------------------------------------------------
 * panels - the detail views every persona can open
 * ------------------------------------------------------------------------- */

export type PanelId =
  | "about"
  | "works"
  | "career"
  | "skills"
  | "services"
  | "contact"
  | "blog"
  | "shop";

/** each persona names its panels in its own voice */
export const panelNames: Record<PersonaId, Record<PanelId, string>> = {
  web: {
    about: "about",
    works: "projects",
    career: "experience",
    skills: "skills",
    services: "services",
    contact: "contact",
    blog: "writing",
    shop: "shop",
  },
  game: {
    about: "player info",
    works: "level select",
    career: "quest log",
    skills: "skill tree",
    services: "commissions",
    contact: "send message",
    blog: "dev log",
    shop: "item shop",
  },
  video: {
    about: "about",
    works: "reel",
    career: "experience",
    skills: "toolkit",
    services: "services",
    contact: "contact",
    blog: "writing",
    shop: "shop",
  },
  art: {
    about: "about",
    works: "collection",
    career: "experience",
    skills: "practice",
    services: "commissions",
    contact: "contact",
    blog: "writing",
    shop: "shop",
  },
};

export const counts = {
  companies: experience.length,
  posts: blogPosts.length,
  products: products.length,
};

/** most recent role, flattened from the first company */
export const latestRole = {
  company: experience[0].company,
  ...experience[0].roles[0],
};
