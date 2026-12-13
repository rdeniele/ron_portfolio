"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Article,
  Briefcase,
  X,
  CaretLeft,
  CaretRight,
  EnvelopeSimple,
  FilmStrip,
  FolderOpen,
  Handshake,
  Joystick,
  Question,
  Sparkle,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  PaintBrush,
  Storefront,
  Swap,
  Toolbox,
  UserCircle,
  type Icon,
} from "@phosphor-icons/react";
import { playersOf, thumbOf } from "@/components/persona/media";
import Assist, { type AssistControl, type AssistInfo } from "./Assist";
import Body3D from "./Body3D";
import Chat, { type ChatHandle } from "./Chat";
import Snake, { type SnakeHandle } from "./Snake";
import { carts, type CartData, type CartJob, type CartLink, type CartPage, type CartWork } from "./data";
import "./handheld.css";

/* ------------------------------------------------------------------ model */

type Button = "up" | "down" | "left" | "right" | "a" | "b" | "select" | "start";

type Row =
  | { kind: "header"; key: string; label: string }
  | { kind: "item"; key: string; label: string; sub?: string; open: () => void };

type Screen =
  | { type: "boot" }
  | { type: "menu" }
  | { type: "list"; title: string; rows: Row[] }
  | { type: "page"; title: string; page: CartPage; portrait?: string }
  | { type: "work"; list: CartWork[]; index: number }
  | { type: "job"; job: CartJob }
  | { type: "snake" }
  | { type: "chat" };

type MenuItem = { key: string; label: string; icon: Icon; open: () => Screen };

const keyMap: Record<string, Button> = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
  z: "a", Z: "a", Enter: "a", k: "a", K: "a",
  x: "b", X: "b", Backspace: "b", Escape: "b", j: "b", J: "b",
  Shift: "select",
};

const external = (href: string) => (/^(https?:|mailto:)/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

const go = (href: string) => {
  if (/^(https?:)/.test(href)) window.open(href, "_blank", "noopener,noreferrer");
  else window.location.href = href;
};

/* ---------------------------------------------------------------- screens */

function Boot({ cart, ready, prompt }: { cart: string; ready: boolean; prompt: string }) {
  return (
    <div className="hh-boot">
      <p className="hh-boot-mark" aria-hidden="true">rp<span>.</span></p>
      <p className="hh-boot-cart">{cart} cart</p>
      <p className={`hh-boot-start${ready ? " is-ready" : ""}`}>{prompt}</p>
    </div>
  );
}

function Menu({ items, at, dir, onPick, onStep }: { items: MenuItem[]; at: number; dir: number; onPick: (i: number) => void; onStep: (d: number) => void }) {
  const item = items[at];
  const Glyph = item.icon;
  return (
    <div className="hh-menu">
      <div className="hh-menu-stage">
        <button type="button" className="hh-menu-arrow" onClick={() => onStep(-1)} aria-label="Previous option"><CaretLeft weight="fill" /></button>
        <button type="button" key={item.key} className="hh-menu-card" data-dir={dir} onClick={() => onPick(at)} aria-label={`Open ${item.label}`}>
          <Glyph weight="fill" className="hh-menu-icon" aria-hidden="true" />
          <span className="hh-menu-label">{item.label}</span>
        </button>
        <button type="button" className="hh-menu-arrow" onClick={() => onStep(1)} aria-label="Next option"><CaretRight weight="fill" /></button>
      </div>
      <ol className="hh-menu-dots" aria-hidden="true">
        {items.map((m, i) => <li key={m.key} className={i === at ? "is-on" : undefined} />)}
      </ol>
    </div>
  );
}

function List({ rows, at, onPick }: { rows: Row[]; at: number; onPick: (i: number) => void }) {
  const box = useRef<HTMLOListElement>(null);
  useEffect(() => {
    box.current?.querySelector<HTMLElement>(`[data-row="${at}"]`)?.scrollIntoView({ block: "nearest" });
  }, [at]);
  return (
    <ol className="hh-list" ref={box}>
      {rows.map((row, i) =>
        row.kind === "header" ? (
          <li key={row.key} className="hh-list-header">{row.label}</li>
        ) : (
          <li key={row.key}>
            <button type="button" data-row={i} className={i === at ? "is-on" : undefined} aria-current={i === at ? "true" : undefined} onClick={() => onPick(i)}>
              <span className="hh-cursor" aria-hidden="true">{i === at ? "▶" : ""}</span>
              <span className="hh-list-text">
                <span className="hh-list-label">{row.label}</span>
                {row.sub && <span className="hh-list-sub">{row.sub}</span>}
              </span>
            </button>
          </li>
        ),
      )}
    </ol>
  );
}

function Page({ page, portrait }: { page: CartPage; portrait?: string }) {
  return (
    <div className="hh-page">
      {portrait && (
        <Shot src={portrait} alt="Ron Paragoso" className="hh-shot hh-portrait" />
      )}
      {page.map((block, i) => (
        <section key={i}>
          {block.heading && <h3>{block.heading}</h3>}
          {block.body && <p>{block.body}</p>}
          {block.list && <ul className="hh-tags">{block.list.map((t) => <li key={t}>{t}</li>)}</ul>}
        </section>
      ))}
    </div>
  );
}

/** one line per menu option, for the readable copy behind the device */
function menuBlurb(key: string, data: CartData): string {
  const works: Record<CartData["id"], string> = {
    dev: "products i built and client sites that are live right now.",
    video: "ads, films and short form cuts, ready to watch inside the screen.",
    art: "packaging, posters, campaigns and identity work, shown whole.",
  };
  const lines: Record<string, string> = {
    about: "who i am, where i started, and how i work.",
    works: works[data.id],
    experience: "the roles i held and what i shipped in each one.",
    skills: "the tools and stack i use every day.",
    services: "what you can hire me for.",
    shop: "a guide i wrote and the gym gear i use.",
    contact: "email and socials. say hi, i reply.",
    snake: "a quick round of snake. beat your best score.",
    ask: "chat with an ai that knows this portfolio. ask it anything about me.",
    carts: "swap to the dev, video or art cart.",
  };
  return lines[key] ?? "";
}

/** a picture at its own shape: art and video covers are never cropped on the screen */
function Shot({ src, alt, className, blurred }: { src: string; alt: string; className: string; blurred?: boolean }) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        width={0}
        height={0}
        sizes="(max-width: 900px) 100vw, 1100px"
        unoptimized={src.startsWith("http")}
        className={blurred ? "is-blurred" : undefined}
      />
    </div>
  );
}

function WorkView({ work, linkAt, playing, reduced }: { work: CartWork; linkAt: number; playing: number | null; reduced: boolean }) {
  const cover = thumbOf(work);
  const shotClass = `hh-shot${work.logo ? " is-logo" : ""}`;
  const gallery = (work.images ?? []).filter((src) => src !== cover);
  const links = workLinks(work);
  const players = playersOf(work);
  const player = playing === null ? null : players.find((p) => p.label === links[playing]?.label);
  const actions = useRef<HTMLUListElement>(null);

  useEffect(() => {
    actions.current?.querySelector<HTMLElement>(".is-on")?.scrollIntoView({ block: "nearest" });
  }, [linkAt]);

  return (
    <div className="hh-page">
      {player ? (
        <div className={`hh-player${player.vertical ? " is-vertical" : ""}`}>
          <iframe
            key={player.embed}
            src={player.embed}
            title={`${work.title}, ${player.label}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : work.video ? (
        <div className={shotClass}>
          <video key={work.video} src={work.video} poster={cover} muted loop playsInline autoPlay={!reduced} aria-label={`${work.title}, scroll-through of the live site`} />
        </div>
      ) : cover ? (
        <Shot src={cover} alt="" className={shotClass} blurred={work.blurImage} />
      ) : (
        <div className="hh-shot is-empty"><span className="hh-shot-type">{work.title}</span></div>
      )}
      <h3 className="hh-work-title">{work.title}</h3>
      {work.info && <p className="hh-meta">{work.info}</p>}
      {links.length > 0 && (
        <ul className="hh-actions" ref={actions}>
          {links.map((l, i) => {
            const plays = players.some((p) => p.label === l.label);
            return (
              <li key={l.href}>
                <a href={l.href} {...external(l.href)} className={i === linkAt ? "is-on" : undefined}>
                  <span className="hh-cursor" aria-hidden="true">{i === linkAt ? "\u25B6" : ""}</span>
                  {l.label}
                  {plays && <span className="hh-action-tag">{playing === i ? "playing" : "a to play"}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      )}
      <p>{work.description}</p>
      {work.technologies?.length ? <ul className="hh-tags">{work.technologies.map((t) => <li key={t}>{t}</li>)}</ul> : null}
      {gallery.map((src, i) => <Shot key={src} src={src} alt={`${work.title}, piece ${i + 2}`} className={shotClass} />)}
    </div>
  );
}

function JobView({ job }: { job: CartJob }) {
  return (
    <div className="hh-page">
      <h3 className="hh-work-title">{job.company}</h3>
      <p className="hh-meta">{job.location}</p>
      {job.roles.map((r) => (
        <section key={r.title + r.period}>
          <h3>{r.title}</h3>
          <p className="hh-meta">{r.period}</p>
          <ul className="hh-bullets">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </section>
      ))}
    </div>
  );
}

const workLinks = (work: CartWork): CartLink[] => {
  const links = work.links ?? [];
  return [
    ...(work.liveUrl && !links.some((l) => l.href === work.liveUrl) ? [{ label: "visit site", href: work.liveUrl }] : []),
    ...links,
  ];
};

/** up to three pictures of a project, for the side panel */
const picturesOf = (work: CartWork) => {
  const all = [thumbOf(work), ...(work.images ?? [])].filter((x): x is string => !!x);
  return [...new Set(all)].slice(0, 3);
};

/* ---------------------------------------------------------------- handheld */

/** the same query that shows the side panels in handheld.css */
const WIDE = "(min-width: 1024px) and (min-height: 600px)";
const subscribeWide = (notify: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
};

export default function Handheld({ data, children }: { data: CartData; children?: ReactNode }) {
  const router = useRouter();
  const [stack, setStack] = useState<Screen[]>([{ type: "boot" }]);
  /** cursor per stack depth, so going back lands where you left */
  const [cursors, setCursors] = useState<number[]>([0]);
  const [menuDir, setMenuDir] = useState(0);
  const [bootReady, setBootReady] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [zoomStyle, setZoomStyle] = useState<CSSProperties>({});
  const [pressed, setPressed] = useState<Button | null>(null);
  const [reduced, setReduced] = useState(false);
  const device = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const snake = useRef<SnakeHandle>(null);
  const chat = useRef<ChatHandle>(null);
  /** wide screens chat in the side panel; smaller ones get ai assist in the menu */
  const wide = useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);
  /** which watch link is playing inside the screen, on a project view */
  const [playing, setPlaying] = useState<number | null>(null);
  /** the server-rendered text version, for reading, search and screen readers */
  const [docOpen, setDocOpen] = useState(false);
  /** the tour: scrolling the page walks through the portfolio; any other button hands over the controls */
  const [touring, setTouring] = useState(true);
  const [step, setStep] = useState(0);
  const touringRef = useRef(true);
  const stepRef = useRef(-1);
  /** the how to use card on phones and tablets, shown once */
  const [guide, setGuide] = useState(false);
  const docOpenRef = useRef(false);
  const docButton = useRef<HTMLButtonElement>(null);
  const docClose = useRef<HTMLButtonElement>(null);

  const screen = stack[stack.length - 1];
  const cursor = cursors[cursors.length - 1] ?? 0;

  const push = useCallback((next: Screen, at = 0) => {
    setStack((s) => [...s, next]);
    setCursors((c) => [...c, at]);
  }, []);
  const pop = useCallback(() => {
    setPlaying(null);
    setStack((s) => (s.length > 2 ? s.slice(0, -1) : s));
    setCursors((c) => (c.length > 2 ? c.slice(0, -1) : c));
  }, []);
  const setCursor = useCallback((at: number) => setCursors((c) => [...c.slice(0, -1), at]), []);

  /* ---- what each menu option opens */

  const workRows = useCallback((list: CartWork[], all: CartWork[]): Row[] =>
    list.map((w) => ({
      kind: "item" as const,
      key: w.title,
      label: w.title,
      sub: w.info,
      open: () => push({ type: "work", list: all, index: all.indexOf(w) }),
    })), [push]);

  const allWorks = [...data.sections.flatMap((sec) => sec.items), ...data.other];

  const otherList = useCallback((): Screen => ({
    type: "list",
    title: "other works",
    rows: workRows(data.other, data.other),
  }), [data.other, workRows]);

  const allMenu: MenuItem[] = [
    { key: "about", label: "about me", icon: UserCircle, open: () => ({ type: "page", title: "about me", page: data.about, portrait: data.portrait }) },
    {
      key: "works",
      label: data.worksLabel,
      icon: data.id === "dev" ? FolderOpen : data.id === "video" ? FilmStrip : PaintBrush,
      open: () => {
        const showcase = data.sections.flatMap((s) => s.items);
        const rows: Row[] = data.sections.flatMap((s) => [
          { kind: "header" as const, key: `h-${s.id}`, label: s.title },
          ...workRows(s.items, showcase),
        ]);
        if (data.other.length) {
          rows.push({ kind: "header", key: "h-more", label: "more" });
          rows.push({ kind: "item", key: "other", label: `other works (${data.other.length})`, open: () => push(otherList()) });
        }
        return { type: "list", title: data.worksLabel, rows };
      },
    },
    {
      key: "experience",
      label: "experience",
      icon: Briefcase,
      open: () => ({
        type: "list",
        title: "experience",
        rows: data.jobs.map((job) => ({
          kind: "item" as const,
          key: job.company,
          label: job.company,
          sub: job.roles[0].period,
          open: () => push({ type: "job", job }),
        })),
      }),
    },
    { key: "skills", label: data.skillsLabel, icon: Toolbox, open: () => ({ type: "page", title: data.skillsLabel, page: data.skills }) },
    { key: "services", label: "services", icon: Handshake, open: () => ({ type: "page", title: "services", page: data.services }) },
    {
      key: "shop",
      label: "shop",
      icon: Storefront,
      open: () => ({
        type: "list",
        title: "shop",
        rows: [
          { kind: "header" as const, key: "h-guides", label: "guides" },
          ...data.shop.guides.map((l) => ({ kind: "item" as const, key: l.href, label: l.label, sub: l.sub, open: () => go(l.href) })),
          { kind: "header" as const, key: "h-gear", label: "gym gear, affiliate links" },
          ...data.shop.gear.map((l) => ({ kind: "item" as const, key: l.href, label: l.label, sub: l.sub, open: () => go(l.href) })),
        ],
      }),
    },
    {
      key: "contact",
      label: "contact",
      icon: EnvelopeSimple,
      open: () => ({
        type: "list",
        title: "contact",
        rows: data.contact.map((l) => ({ kind: "item" as const, key: l.href, label: l.label, sub: l.sub, open: () => go(l.href) })),
      }),
    },
    { key: "ask", label: "ai assist", icon: Sparkle, open: () => ({ type: "chat" }) },
    { key: "snake", label: "play snake", icon: Joystick, open: () => ({ type: "snake" }) },
    {
      key: "carts",
      label: "switch cart",
      icon: Swap,
      open: () => ({
        type: "list",
        title: "switch cart",
        rows: carts.map((c) => ({
          kind: "item" as const,
          key: c.id,
          label: `${c.cart} cart`,
          sub: c.id === data.id ? "playing now" : c.path,
          open: () => (c.id === data.id ? pop() : router.push(c.path)),
        })),
      }),
    },
  ];
  const menu = allMenu.filter((m) => m.key !== "ask" || !wide);
  // the menu shrinks when the screen gets wide enough for the side panels
  const menuCursor = Math.min(cursor, menu.length - 1);

  /* ---- the tour: one stop per part of the portfolio, in reading order */
  type TourStop = { key: string; label: string; weight: number; menuKey: string; screen: Screen };
  const showcase = data.sections.flatMap((sec) => sec.items);
  const openOf = (key: string) => allMenu.find((m) => m.key === key)!.open();
  const tour: TourStop[] = [
    { key: "intro", label: "welcome", weight: 0.6, menuKey: "", screen: { type: "boot" } },
    { key: "about", label: "about me", weight: 1.6, menuKey: "about", screen: openOf("about") },
    ...showcase.map((w, index): TourStop => ({ key: `work-${index}`, label: w.title, weight: 1, menuKey: "works", screen: { type: "work", list: showcase, index } })),
    ...data.jobs.map((job): TourStop => ({ key: `job-${job.company}`, label: job.company, weight: 1, menuKey: "experience", screen: { type: "job", job } })),
    { key: "skills", label: data.skillsLabel, weight: 1.3, menuKey: "skills", screen: openOf("skills") },
    { key: "services", label: "services", weight: 1.3, menuKey: "services", screen: openOf("services") },
    { key: "contact", label: "contact", weight: 0.8, menuKey: "contact", screen: openOf("contact") },
  ];
  const tourWeight = tour.reduce((a, t) => a + t.weight, 0);
  const tourStart = (i: number) => tour.slice(0, i).reduce((a, t) => a + t.weight, 0);
  /** each part of the portfolio is a cartridge; works and jobs share theirs */
  const sectionLabel = (stop: TourStop) =>
    stop.menuKey === "" ? "welcome" : allMenu.find((m) => m.key === stop.menuKey)?.label ?? stop.label;
  /** where each new section starts, in tour units: the cartridge swaps there */
  const swaps = tour.flatMap((stop, i) => (i > 0 && stop.menuKey !== tour[i - 1].menuKey ? [tourStart(i)] : []));

  /* ---- first selectable row of a list, for initial cursor */
  const firstItem = (rows: Row[]) => Math.max(0, rows.findIndex((r) => r.kind === "item"));

  const openScreen = useCallback((next: Screen) => {
    push(next, next.type === "list" ? firstItem(next.rows) : 0);
  }, [push]);

  /** put a tour stop on the screen, with the menu behind it so B still goes somewhere */
  const showStop = (i: number) => {
    const stop = tour[i];
    setPlaying(null);
    if (stop.screen.type === "boot") {
      setStack([{ type: "boot" }]);
      setCursors([0]);
      return;
    }
    const at = Math.max(0, menu.findIndex((m) => m.key === stop.menuKey));
    setStack([{ type: "boot" }, { type: "menu" }, stop.screen]);
    setCursors([0, at, stop.screen.type === "list" ? firstItem(stop.screen.rows) : 0]);
  };

  /** scroll the page to a tour stop */
  const goStop = (i: number) => {
    const n = Math.max(0, Math.min(tour.length - 1, i));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const top = (tourStart(n) / tourWeight) * max + (n ? 2 : 0);
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  const backToTour = () => {
    touringRef.current = true;
    setTouring(true);
    showStop(step);
  };

  const scrollBody = (dir: number) => {
    const el = body.current;
    if (el) el.scrollBy({ top: dir * el.clientHeight * 0.45, behavior: reduced ? "auto" : "smooth" });
  };

  const nextCart = () => {
    const i = carts.findIndex((c) => c.id === data.id);
    router.push(carts[(i + 1) % carts.length].path);
  };

  /* ---- the one input handler every key, button and tap goes through */
  const press = (button: Button) => {
    setPressed(button);
    window.setTimeout(() => setPressed((p) => (p === button ? null : p)), 130);

    // on the tour, up and down move between stops; any other button hands over the controls
    if (touringRef.current) {
      if (button === "up" || button === "down") return goStop(step + (button === "down" ? 1 : -1));
      touringRef.current = false;
      setTouring(false);
      device.current?.style.setProperty("--cart-up", "0");
      device.current?.style.setProperty("--cart-side", "0");
    }

    if (button === "select") return nextCart();

    switch (screen.type) {
      case "boot":
        if (button === "a" || button === "start") {
          setStack([{ type: "boot" }, { type: "menu" }]);
          setCursors([0, 0]);
        }
        return;
      case "menu":
        if (button === "left" || button === "up") { setMenuDir(-1); setCursor((menuCursor - 1 + menu.length) % menu.length); }
        if (button === "right" || button === "down") { setMenuDir(1); setCursor((menuCursor + 1) % menu.length); }
        if (button === "a" || button === "start") openScreen(menu[menuCursor].open());
        return;
      case "list": {
        const rows = screen.rows;
        const step = (d: number) => {
          let i = cursor;
          for (let n = 0; n < rows.length; n++) {
            i = (i + d + rows.length) % rows.length;
            if (rows[i].kind === "item") return setCursor(i);
          }
        };
        if (button === "up") step(-1);
        if (button === "down") step(1);
        if (button === "a" || button === "start") { const row = rows[cursor]; if (row?.kind === "item") row.open(); }
        if (button === "b" || button === "left") pop();
        return;
      }
      case "work": {
        const work = screen.list[screen.index];
        const links = workLinks(work);
        const players = playersOf(work);
        const el = body.current;
        // up and down pick a link first; past the last link they scroll
        if (button === "down") {
          if (cursor < links.length - 1) setCursor(cursor + 1);
          else scrollBody(1);
        }
        if (button === "up") {
          if (el && el.scrollTop > 8 && cursor === links.length - 1) scrollBody(-1);
          else if (cursor > 0) setCursor(cursor - 1);
          else scrollBody(-1);
        }
        if (button === "left" || button === "right") {
          const d = button === "left" ? -1 : 1;
          const index = (screen.index + d + screen.list.length) % screen.list.length;
          setStack((s) => [...s.slice(0, -1), { ...screen, index }]);
          setCursor(0);
          setPlaying(null);
          el?.scrollTo({ top: 0 });
        }
        if ((button === "a" || button === "start") && links[cursor]) {
          if (players.some((p) => p.label === links[cursor].label)) {
            setPlaying(cursor);
            el?.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          } else go(links[cursor].href);
        }
        if (button === "b") {
          if (playing !== null) setPlaying(null);
          else pop();
        }
        return;
      }
      case "chat":
        if (button === "b") pop();
        else chat.current?.press(button);
        return;
      case "snake":
        if (button === "b") pop();
        else if (button === "start") snake.current?.press("a");
        else snake.current?.press(button);
        return;
      default:
        if (button === "up") scrollBody(-1);
        if (button === "down") scrollBody(1);
        if (button === "b" || button === "left") pop();
    }
  };
  const pressRef = useRef(press);
  useLayoutEffect(() => { pressRef.current = press; });

  /* ---- keyboard */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // typing in the chat box is typing, not pressing buttons
      if ((e.target as HTMLElement | null)?.closest?.("input, textarea, [contenteditable], dialog[open]")) return;
      if (docOpenRef.current) {
        if (e.key === "Escape") { e.preventDefault(); setDocOpen(false); }
        return; // the text version scrolls and tabs like a normal page
      }
      if (e.key === " ") {
        e.preventDefault();
        setZoomed((z) => !z);
        return;
      }
      if (e.key === "Escape" && document.body.dataset.hhZoom === "on") {
        e.preventDefault();
        setZoomed(false);
        return;
      }
      const button = keyMap[e.key];
      if (!button) return;
      e.preventDefault();
      if (e.repeat && (button === "a" || button === "b" || button === "select")) return;
      pressRef.current(button);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---- the tour follows the page scroll */
  const tourRef = useRef({ tour, tourWeight, showStop, swaps });
  useLayoutEffect(() => { tourRef.current = { tour, tourWeight, showStop, swaps }; });
  useEffect(() => {
    let frame = 0;
    const sync = () => {
      frame = 0;
      const { tour: stops, tourWeight: total, showStop: show, swaps: cuts } = tourRef.current;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = max > 0 ? (window.scrollY / max) * total : 0;
      let i = 0, start = 0;
      while (i < stops.length - 1 && t >= start + stops[i].weight) { start += stops[i].weight; i++; }
      if (i !== stepRef.current) {
        stepRef.current = i;
        setStep(i);
        touringRef.current = true;
        setTouring(true);
        show(i);
      }
      // near the end of a section the cartridge lifts out and slides away; the next one slides in and drops
      const stage = device.current;
      if (stage) {
        const near = cuts.reduce((m, c) => Math.min(m, Math.abs(t - c)), Infinity);
        const out = touringRef.current ? Math.max(0, 1 - near / 0.42) : 0;
        stage.style.setProperty("--cart-up", Math.min(1, out / 0.55).toFixed(3));
        stage.style.setProperty("--cart-side", Math.max(0, (out - 0.55) / 0.45).toFixed(3));
      }
      // within a stop, the page scroll reads down the screen
      const el = body.current;
      if (touringRef.current && el) {
        const p = Math.min(1, Math.max(0, ((t - start) / stops[i].weight - 0.12) / 0.76));
        el.scrollTop = p * (el.scrollHeight - el.clientHeight);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(sync); };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ---- the how to use card, once per visitor, on screens without the side panels */
  useEffect(() => {
    const t = window.setTimeout(() => {
      try { if (!localStorage.getItem("hh-guide")) setGuide(true); } catch { setGuide(true); }
    }, 900);
    return () => window.clearTimeout(t);
  }, []);
  const closeGuide = () => {
    setGuide(false);
    try { localStorage.setItem("hh-guide", "seen"); } catch {}
  };

  /* ---- boot timing and reduced motion */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const t = window.setTimeout(() => setBootReady(true), mq.matches ? 0 : 1300);
    return () => { mq.removeEventListener("change", sync); window.clearTimeout(t); };
  }, []);

  /* ---- zoom: scale the whole device so its screen fills the viewport */
  const measureZoom = useCallback(() => {
    const d = device.current, s = screenRef.current;
    if (!d || !s) return;
    // offsets are layout values, unaffected by the current transform
    let x = 0, y = 0, el: HTMLElement | null = s;
    while (el && el !== d) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
    const w = s.offsetWidth, h = s.offsetHeight;
    const scale = Math.min((window.innerWidth * 0.96) / w, (window.innerHeight * 0.86) / h);
    const cx = x + w / 2, cy = y + h / 2;
    const dRect = { left: d.offsetLeft, top: d.offsetTop };
    const dx = window.innerWidth / 2 - (dRect.left + cx);
    const dy = window.innerHeight / 2 - (dRect.top + cy) - window.innerHeight * 0.03;
    setZoomStyle({ transformOrigin: `${cx}px ${cy}px`, transform: `translate(${dx}px, ${dy}px) scale(${scale})` });
  }, []);

  useEffect(() => {
    document.body.dataset.hhZoom = zoomed ? "on" : "off";
    if (!zoomed) return;
    measureZoom();
    window.addEventListener("resize", measureZoom);
    return () => window.removeEventListener("resize", measureZoom);
  }, [zoomed, measureZoom]);

  useEffect(() => () => { delete document.body.dataset.hhZoom; }, []);

  useEffect(() => {
    docOpenRef.current = docOpen;
    if (docOpen) docClose.current?.focus();
  }, [docOpen]);
  const closeDoc = () => { setDocOpen(false); requestAnimationFrame(() => docButton.current?.focus()); };

  /* ---- what the screen header and footer say */
  const title =
    screen.type === "boot" ? "" :
    screen.type === "menu" ? `${data.cart} cart` :
    screen.type === "work" ? `${screen.index + 1} / ${screen.list.length}` :
    screen.type === "job" ? "experience" :
    screen.type === "snake" ? "snake" :
    screen.type === "chat" ? "ai assist" :
    screen.title;

  const hint =
    touring ? (screen.type === "boot" ? "" : step < tour.length - 1 ? "\u25BC scroll for more   A play" : "the end   A play") :
    screen.type === "boot" ? "" :
    screen.type === "menu" ? "◀ ▶ choose   A open" :
    screen.type === "list" ? "▲ ▼ move   A open   B back" :
    screen.type === "snake" ? "◀▲▼▶ steer   A start   B quit" :
    screen.type === "chat" ? "▲ ▼ pick   A ask   B back" :

    screen.type === "work" ? `\u25C0\u25B6 next  \u25B2\u25BC pick  A ${playersOf(screen.list[screen.index]).some((p) => p.label === workLinks(screen.list[screen.index])[cursor]?.label) ? "play" : "open"}  B back` :
    "▲ ▼ scroll   B back";

  // the readable copy behind the device, on wide screens
  const worksIcon = data.id === "dev" ? FolderOpen : data.id === "video" ? FilmStrip : PaintBrush;
  const rawAssist: AssistInfo = (() => {
    const select: AssistControl = { caps: ["select"], keys: "shift", does: "switch cart" };
    const zoom: AssistControl = { caps: ["space"], does: "zoom into the screen" };
    const back: AssistControl = { caps: ["B"], keys: "x or esc", does: "back" };
    const turn: AssistControl = { caps: ["drag"], does: "turn the handheld around" };
    const base = [select, zoom, turn];
    const iconFor = (t: string) => menu.find((m) => m.label === t)?.icon ?? (t === "other works" ? worksIcon : Swap);
    switch (screen.type) {
      case "boot":
        return {
          kicker: `${data.cart} cart`, title: "press start", icon: worksIcon,
          body: `${data.role}. turn it on to look around: about me, ${data.worksLabel}, experience, and more.`,
          controls: [{ caps: ["start"], keys: "enter", does: "turn it on" }, ...base],
        };
      case "menu": {
        const item = menu[menuCursor];
        return {
          kicker: `menu, ${menuCursor + 1} of ${menu.length}`, title: item.label, icon: item.icon,
          body: menuBlurb(item.key, data),
          controls: [{ caps: ["◀", "▶"], keys: "arrow keys", does: "choose" }, { caps: ["A"], keys: "z or enter", does: `open ${item.label}` }, ...base],
        };
      }
      case "list": {
        const row = screen.rows[cursor];
        const label = row?.kind === "item" ? row.label : screen.title;
        const work = allWorks.find((w) => w.title === label);
        return {
          kicker: screen.title, title: label, icon: iconFor(screen.title),
          meta: row?.kind === "item" ? row.sub : undefined,
          body: work?.description,
          pictures: work ? picturesOf(work) : undefined,
          links: work ? workLinks(work) : screen.title === "contact" ? data.contact : undefined,
          controls: [{ caps: ["▲", "▼"], keys: "arrow keys", does: "move" }, { caps: ["A"], keys: "z or enter", does: "open" }, back, ...base],
        };
      }
      case "work": {
        const work = screen.list[screen.index];
        const links = workLinks(work);
        const live = playing !== null ? links[playing]?.label : undefined;
        return {
          kicker: `${screen.index + 1} of ${screen.list.length}${live ? `, playing ${live}` : ""}`,
          title: work.title, icon: worksIcon, meta: work.info, body: work.description,
          pictures: picturesOf(work), links,
          controls: [
            { caps: ["◀", "▶"], does: "next project" },
            ...(links.length ? [{ caps: ["▲", "▼"], does: "pick a link, then scroll" }] : [{ caps: ["▲", "▼"], does: "scroll" }]),
            ...(links.length ? [{ caps: ["A"], keys: "z or enter", does: links[cursor] ? `${playersOf(work).some((p) => p.label === links[cursor].label) ? "play" : "open"} ${links[cursor].label}` : "open" }] : []),
            back, ...base,
          ],
        };
      }
      case "page": {
        const first = screen.page.find((b) => b.body) ?? screen.page[0];
        return {
          kicker: screen.title, title: screen.page[0]?.heading ?? screen.title, icon: iconFor(screen.title),
          body: first?.body ?? first?.list?.slice(0, 6).join(", "),
          pictures: screen.portrait ? [screen.portrait] : undefined,
          more: screen.page.filter((b) => b !== first).slice(0, 4).map((b) => [b.heading, b.body ?? b.list?.join(", ")].filter(Boolean).join(": ")),
          controls: [{ caps: ["▲", "▼"], keys: "arrow keys", does: "scroll" }, back, ...base],
        };
      }
      case "job": {
        const role = screen.job.roles[0];
        return {
          kicker: "experience", title: screen.job.company, icon: Briefcase,
          meta: `${role.title}, ${role.period}`, body: role.bullets[0],
          more: [...role.bullets.slice(1), ...screen.job.roles.slice(1).map((r) => `before that: ${r.title}, ${r.period}`)],
          controls: [{ caps: ["▲", "▼"], keys: "arrow keys", does: "scroll" }, back, ...base],
        };
      }
      case "chat":
        return {
          kicker: "ai assist", title: "ask about ron", icon: Sparkle,
          body: "ask anything about ron's work, skills or availability. it only knows what this portfolio says.",
          controls: [{ caps: ["\u25B2", "\u25BC"], does: "pick a question or scroll" }, { caps: ["A"], keys: "z or enter", does: "ask or start typing" }, { caps: ["B"], does: "back" }, { caps: ["space"], does: "zoom into the screen" }],
        };
      case "snake":
        return {
          kicker: "mini game", title: "snake", icon: Joystick,
          body: "eat, grow, and stay off the walls and your own tail. your best score stays on this device.",
          controls: [{ caps: ["◀", "▲", "▼", "▶"], keys: "arrows or wasd", does: "steer" }, { caps: ["A"], keys: "z or enter", does: "start" }, { ...back, does: "quit" }, zoom],
        };
    }
  })();

  const tourControls: AssistControl[] = [
    { caps: ["scroll"], keys: "wheel, trackpad or swipe", does: "read the next part" },
    { caps: ["\u25B2", "\u25BC"], keys: "arrow keys", does: "previous or next part" },
    { caps: ["A", "B"], keys: "z, x or click", does: "play the handheld yourself" },
    { caps: ["space"], does: "zoom into the screen" },
  ];
  const assist: AssistInfo = touring
    ? {
        ...rawAssist,
        kicker: `part ${step + 1} of ${tour.length}`,
        ...(screen.type === "boot"
          ? { title: "welcome", meta: data.jobTitle, pictures: [data.portrait], body: `${data.role}. scroll down to read my portfolio one part at a time: about me, ${data.worksLabel}, experience, skills, services and contact. or press a button to play the handheld yourself.` }
          : {}),
        controls: tourControls,
      }
    : { ...rawAssist, controls: [...rawAssist.controls.filter((c) => c.caps[0] !== "drag"), { caps: ["scroll"], does: "back to the tour" }] };

  const announce =
    screen.type === "menu" ? `${menu[menuCursor].label}` :
    screen.type === "work" ? screen.list[screen.index].title :
    screen.type === "list" ? `${screen.title}` :
    screen.type === "page" ? screen.title :
    screen.type === "job" ? screen.job.company : "";

  let view: ReactNode;
  switch (screen.type) {
    case "boot": view = <Boot cart={data.cart} ready={bootReady} prompt={touring ? "scroll to start" : "press start"} />; break;
    case "menu": view = <Menu items={menu} at={menuCursor} dir={menuDir} onStep={(d) => press(d < 0 ? "left" : "right")} onPick={(i) => { setCursor(i); openScreen(menu[i].open()); }} />; break;
    case "list": view = <List rows={screen.rows} at={cursor} onPick={(i) => { const row = screen.rows[i]; setCursor(i); if (row.kind === "item") row.open(); }} />; break;
    case "page": view = <Page page={screen.page} portrait={screen.portrait} />; break;
    case "work": view = <WorkView work={screen.list[screen.index]} linkAt={cursor} playing={playing} reduced={reduced} />; break;
    case "job": view = <JobView job={screen.job} />; break;
    case "snake": view = <Snake ref={snake} />; break;
    case "chat": view = <Chat ref={chat} />; break;

  }

  const pad = (b: Button, label: string, className: string, children?: ReactNode) => (
    <button type="button" className={`${className}${pressed === b ? " is-pressed" : ""}`} aria-label={label} onClick={() => press(b)}>
      {children}
    </button>
  );

  return (
    <>
    <div className="hh-room" data-cart={data.id} data-zoomed={zoomed ? "on" : "off"} data-tour={touring ? "on" : "off"}>
      <h1 className="hh-sr">Ron Deniele D. Paragoso, {data.jobTitle}</h1>

      {children && (
        <button type="button" ref={docButton} className="hh-zoom hh-doc-toggle" onClick={() => setDocOpen(true)} aria-expanded={docOpen} aria-controls="hh-doc">
          <Article size={20} weight="bold" aria-hidden="true" /> text version
        </button>
      )}

      <button type="button" className="hh-zoom" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed}>
        {zoomed ? <MagnifyingGlassMinus size={20} weight="bold" aria-hidden="true" /> : <MagnifyingGlassPlus size={20} weight="bold" aria-hidden="true" />}
        {zoomed ? "zoom out" : "zoom in"}
      </button>

      <Assist info={assist} cart={`${data.cart} cart`} touring={touring} />

      <Body3D stageRef={device} zoomed={zoomed} zoomStyle={zoomStyle} reduced={reduced} cart={data.cart} label={touring ? sectionLabel(tour[step]) : data.worksLabel}>
      <div className="hh-device">
        <div className="hh-top" aria-hidden="true">
          <span className="hh-top-label">◀ off ● on ▶</span>
        </div>

        <div className="hh-bezel">
          <p className="hh-bezel-label" aria-hidden="true"><span />pocket portfolio<span /></p>
          <div className="hh-bezel-row">
            <div className="hh-led" aria-hidden="true"><span className="hh-led-dot" /><span>power</span></div>
            <div className="hh-screen" ref={screenRef} role="region" aria-label="Screen" aria-roledescription="handheld screen">
              <div className="hh-screen-inner">
                {title && <header className="hh-screen-head"><span>{title}</span><span>{screen.type === "menu" ? `${menuCursor + 1}/${menu.length}` : data.cart}</span></header>}
                <div className="hh-screen-body" ref={body} key={stack.length + screen.type}>{view}</div>
                {hint && <footer className="hh-screen-foot">{hint}</footer>}
              </div>
              <p className="hh-sr" aria-live="polite">{announce}</p>
            </div>
          </div>
        </div>

        <p className="hh-brand"><span>Ron Paragoso</span> <em>{data.cart}</em></p>

        <div className="hh-controls">
          <div className="hh-dpad" role="group" aria-label="Direction pad">
            {pad("up", "Up", "hh-dpad-up")}
            {pad("left", "Left", "hh-dpad-left")}
            <span className="hh-dpad-mid" aria-hidden="true" />
            {pad("right", "Right", "hh-dpad-right")}
            {pad("down", "Down", "hh-dpad-down")}
          </div>
          <div className="hh-ab" role="group" aria-label="Action buttons">
            <div className="hh-ab-key">{pad("b", "B, back", "hh-round")}<span aria-hidden="true">b</span></div>
            <div className="hh-ab-key">{pad("a", "A, open", "hh-round")}<span aria-hidden="true">a</span></div>
          </div>
        </div>

        <div className="hh-meta-keys">
          <div className="hh-pill-key">{pad("select", "Select, switch cart", "hh-pill")}<span aria-hidden="true">select</span></div>
          <div className="hh-pill-key">{pad("start", "Start", "hh-pill")}<span aria-hidden="true">start</span></div>
        </div>

        <div className="hh-speaker" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <span key={i} />)}</div>
        <span className="hh-sheen" aria-hidden="true" />
      </div>
      </Body3D>

      {zoomed && (
        <div className="hh-zoombar" role="group" aria-label="Screen controls">
          <button type="button" onClick={() => press("b")}>b</button>
          <button type="button" onClick={() => press("left")} aria-label="Left"><CaretLeft weight="fill" aria-hidden="true" /></button>
          <button type="button" onClick={() => press("up")} aria-label="Up"><CaretLeft weight="fill" className="is-up" aria-hidden="true" /></button>
          <button type="button" onClick={() => press("down")} aria-label="Down"><CaretLeft weight="fill" className="is-down" aria-hidden="true" /></button>
          <button type="button" onClick={() => press("right")} aria-label="Right"><CaretRight weight="fill" aria-hidden="true" /></button>
          <button type="button" onClick={() => press("a")}>a</button>
        </div>
      )}

      {children && (
        <div id="hh-doc" className="hh-docwrap" data-open={docOpen ? "on" : "off"} inert={!docOpen} role="dialog" aria-modal="true" aria-label="Text version">
          <div className="hh-docbar">
            <button type="button" ref={docClose} className="hh-zoom" onClick={closeDoc}>
              <X size={20} weight="bold" aria-hidden="true" /> back to the handheld
            </button>
          </div>
          {children}
        </div>
      )}

      <div className="hh-tour" role="group" aria-label="Portfolio tour">
        {touring ? (
          <p className="hh-tour-now" aria-live="polite">
            <span className="hh-tour-count">{step + 1}/{tour.length}</span>
            <span className="hh-tour-label">{tour[step].label}</span>
            <span className="hh-tour-hint" aria-hidden="true">{step < tour.length - 1 ? "scroll \u25BC" : "the end"}</span>
          </p>
        ) : (
          <p className="hh-tour-now">
            <span className="hh-tour-count">play</span>
            <button type="button" className="hh-tour-back" onClick={backToTour}>back to the tour</button>
          </p>
        )}
        <span className="hh-tour-meter" aria-hidden="true"><i style={{ transform: `scaleX(${(step + 1) / tour.length})` }} /></span>
        <button type="button" className="hh-tour-help" onClick={() => setGuide(true)} aria-label="How to use this site"><Question size={18} weight="bold" aria-hidden="true" /></button>
      </div>

      {guide && (
        <section className="hh-guide" role="dialog" aria-label="How to use this site">
          <header className="hh-assist-bar"><span>how to use</span><span>{"\u2726"}</span></header>
          <ul className="hh-guide-list">
            <li><b>scroll</b><span>swipe or scroll down to read my portfolio, one part at a time</span></li>
            <li><b>buttons</b><span>tap them to play the handheld yourself. scroll again to go back to the tour</span></li>
            <li><b>text</b><span>text version at the top shows everything on one page</span></li>
            <li><b>ai</b><span>ai assist in the menu answers questions about me</span></li>
            <li className="is-keys"><b>keys</b><span>arrows move, z is A, x is B, space zooms</span></li>
          </ul>
          <button type="button" className="hh-guide-ok" onClick={closeGuide}>got it</button>
        </section>
      )}
    </div>
    <div className="hh-track" aria-hidden="true" style={{ height: `calc(${tourWeight.toFixed(2)} * 85vh + 100vh)` }} />
    </>
  );
}
