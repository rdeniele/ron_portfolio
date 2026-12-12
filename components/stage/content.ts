import { personaWorks } from "@/lib/personas";
import { experience, type Work } from "@/lib/site";
import type { StageId } from "./config";

export type WorkSection = {
  id: string;
  title: string;
  items: Work[];
};

type RefContent = {
  role: string;
  intro: string;
  worksTitle: string;
  sections: WorkSection[];
  /** everything outside the showcase, opened from a button under it */
  other: Work[];
};

/** "jun 2024 - aug 2024" pieces, oldest start and newest end of a company */
const span = (periods: string[]) => {
  const starts = periods.map((p) => p.split(" - ")[0]);
  const ends = periods.map((p) => p.split(" - ")[1] ?? "");
  const year = (s: string) => Number(s.slice(-4)) * 12 + ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].indexOf(s.slice(0, 3));
  starts.sort((a, b) => year(a) - year(b));
  ends.sort((a, b) => year(b) - year(a));
  return { from: starts[0], to: ends[0], key: year(starts[0]) };
};

/** the timeline: five companies, oldest first, like the reference */
export const resume = experience
  .map((e) => {
    const s = span(e.roles.map((r) => r.period));
    return {
      key: s.key,
      period: `${s.from} - ${s.to}`,
      place: `${e.company} · ${e.location}`,
      role: e.roles.map((r) => r.title).filter((t, i, a) => a.indexOf(t) === i).join(" / "),
      points: e.roles[0].bullets.slice(0, 2),
    };
  })
  .sort((a, b) => a.key - b.key)
  .map((e) => ({ period: e.period, place: e.place, role: e.role, points: e.points }));

const section = (id: string, title: string, items: Work[]): WorkSection => ({ id, title, items });

/**
 * the curated cut. each persona names its showcase by title, strongest first;
 * every work not named here drops into "other works", which opens in a modal.
 * a new work therefore starts in other works until it earns a showcase spot.
 */
const pick = (pool: Work[], titles: string[]) =>
  titles
    .map((t) => pool.find((w) => w.title === t))
    .filter((w): w is Work => Boolean(w));

const curate = (pool: Work[], groups: [id: string, title: string, titles: string[]][]) => {
  const sections = groups.map(([id, title, titles]) => section(id, title, pick(pool, titles))).filter((g) => g.items.length > 0);
  const shown = new Set(sections.flatMap((g) => g.items));
  return { sections, other: pool.filter((w) => !shown.has(w)) };
};

/* ---------------------------------------------------------------- dev */

const dev = curate(personaWorks.web, [
  ["products", "Products & Apps", [
    "tambay",
    "betacode",
    "daryl fitness gym",
    "alphadron",
    "wisker",
    "animedelta",
    "echolite",
    "otter lane",
  ]],
  ["sites", "Client Sites", [
    "camelback road",
    "vi+cola store",
    "georepute ai",
    "simplabots",
    "glooblet",
  ]],
]);

/* -------------------------------------------------------------- video */

const video = curate(personaWorks.video, [
  ["films", "Films & Creators", [
    "still here - higgsfield talent contest",
    "glass skeleton - ai explainer",
    "aniwhatda - anime shorts",
    "airi chwan - tiktok edits",
    "ronddpixels - my tiktok",
  ]],
  ["ads", "Ad Campaigns", [
    "georepute ai video ads",
    "ai saas company",
    "paint brand",
  ]],
]);

/* ---------------------------------------------------------------- art */

const art = curate(personaWorks.art, [
  ["drinks", "Beverage Brands", [
    "vi+cola flavor line",
    "vi+cola logo",
    "vi+cola glow poster",
    "vi+cola recovery poster",
    "vi+cola strength poster",
    "vi+cola new year poster",
    "pulse cola can label",
  ]],
  ["campaigns", "Campaigns & Social", [
    "tambay feature posts",
    "copyup ai carousel",
    "georepute pre-marketing review",
    "georepute banner",
    "glass skeleton character - ai image generation",
  ]],
  ["identity", "Brand Identity", [
    "hayde park hotel",
    "vireonest",
    "legality",
  ]],
]);

export const refContent: Record<StageId, RefContent> = {
  dev: {
    role: "Full-stack developer",
    intro: "I design and build web, mobile, and desktop apps, from the first plan to the finished product.",
    worksTitle: "Development",
    ...dev,
  },
  video: {
    role: "Video editor",
    intro: "I edit ads, product demos, short films, and podcasts, from raw footage to final cut.",
    worksTitle: "Edits & Films",
    ...video,
  },
  art: {
    role: "Graphic designer & digital artist",
    intro: "I make brand graphics, posters, and illustrations. I started with drawing and painting and brought both into my digital work.",
    worksTitle: "Art & Design",
    ...art,
  },
};
