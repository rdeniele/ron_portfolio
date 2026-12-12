"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  GameController,
  Info,
  MagnifyingGlassPlus,
  NotePencil,
  Stack,
  Storefront,
  UserCircle,
  Wrench,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePanels } from "@/components/persona/PanelProvider";
import ThemeToggle from "@/components/persona/ThemeToggle";
import { Lightbox, TitleCard, thumbOf } from "@/components/persona/media";
import { useReducedMotion } from "@/components/persona/motion";
import { postsByDate } from "@/components/persona/panels/BlogPanel";
import {
  counts,
  disciplines,
  latestRole,
  personaWorks,
  platformsOfWork,
  webFeatured,
  type PanelId,
  type Platform,
} from "@/lib/personas";
import { products } from "@/lib/shop";
import { devProfile, identity, services } from "@/lib/site";

const platformLabel: Record<Platform, string> = { web: "web", mobile: "android", desktop: "desktop" };

const webWorks = personaWorks.web;

/** the feed: featured work first, then every other project */
const feed = [...webFeatured, ...webWorks.filter((w) => !webFeatured.includes(w))];

/** the technologies that show up most across the web work */
const topStack = Object.entries(
  webWorks
    .flatMap((w) => w.technologies ?? [])
    .filter((t) => !["vercel", "netlify", "html", "css", "javascript"].includes(t))
    .reduce<Record<string, number>>((acc, t) => ({ ...acc, [t]: (acc[t] ?? 0) + 1 }), {}),
)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3)
  .map(([t]) => t);

export function DisciplineNav({ active, className = "" }: { active: string; className?: string }) {
  return (
    <nav aria-label="disciplines" className={className}>
      <ul className="flex items-center gap-1 rounded-md border border-line bg-surface p-1">
        {disciplines.map((d) => (
          <li key={d.id}>
            <Link
              href={d.path}
              aria-current={d.id === active ? "page" : undefined}
              className={`press flex min-h-9 items-center rounded-sm px-3.5 text-fine ${
                d.id === active ? "bg-ink text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {d.nav}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** one row of the profile's link list */
function ProfileLink({
  panel,
  icon: Icon,
  hint,
}: {
  panel: PanelId;
  icon: React.ElementType;
  hint: string;
}) {
  const { openPanel, name } = usePanels();
  return (
    <li>
      <button
        type="button"
        onClick={() => openPanel(panel)}
        className="press group flex min-h-12 w-full items-center gap-3 rounded-md px-2 text-left hover:bg-sunk [@media(max-height:1000px)]:md:min-h-11"
      >
        <Icon size={18} aria-hidden="true" className="shrink-0 text-accent" />
        <span className="shrink-0 text-fine font-medium text-ink">{name(panel)}</span>
        <span className="min-w-0 flex-1 truncate text-right text-micro text-faint [@media(max-height:1000px)]:md:sr-only">{hint}</span>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="ml-auto shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </button>
    </li>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** every project as a full height post: scroll, swipe, or arrow through them */
function ProjectFeed() {
  const { openPanel } = usePanels();
  const reduced = useReducedMotion();
  const list = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [screenshot, setScreenshot] = useState<{ src: string; alt: string; blurred?: boolean } | null>(null);
  const screenshotTrigger = useRef<HTMLButtonElement>(null);
  const closeScreenshot = useCallback(() => {
    setScreenshot(null);
    screenshotTrigger.current?.focus({ preventScroll: true });
  }, []);

  // the post that fills most of the feed is the current one
  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = useCallback(
    (i: number) => {
      const root = list.current;
      const target = root?.children[Math.max(0, Math.min(feed.length - 1, i))] as HTMLElement | undefined;
      if (root && target) root.scrollTo({ top: target.offsetTop, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  const arrow =
    "press grid h-10 w-10 place-items-center rounded-md border border-line bg-surface text-ink hover:border-line-strong disabled:pointer-events-none disabled:opacity-40";

  return (
    <section aria-labelledby="web-work" className="flex h-[82svh] min-h-0 flex-col gap-3 md:col-span-6 md:h-auto lg:col-span-7 2xl:col-span-8">
      <div className="flex items-center justify-between gap-3">
        <h2 id="web-work" className="flex items-baseline gap-3 text-body font-semibold text-ink">
          Projects
          <span className="font-mono text-micro font-normal tabular-nums text-faint" aria-live="polite">
            {pad(at + 1)} / {feed.length}
          </span>
        </h2>
        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-micro text-faint lg:block">scroll for more</span>
          <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="previous project" className={arrow}>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(at + 1)}
            disabled={at === feed.length - 1}
            aria-label="next project"
            className={arrow}
          >
            <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={list}
        tabIndex={0}
        aria-label={`all ${feed.length} projects, use the arrow keys to move between them`}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          const step = { ArrowDown: 1, PageDown: 1, j: 1, ArrowUp: -1, PageUp: -1, k: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          go(at + step);
        }}
        className="relative min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {feed.map((work, i) => {
          const thumb = thumbOf(work);
          const platforms = platformsOfWork(work).map((p) => platformLabel[p]).join(" + ");
          return (
            <li key={work.title} data-i={i} className="h-full snap-start snap-always pb-3 last:pb-0">
              <article className="relative h-full overflow-hidden rounded-lg border border-line bg-sunk">
                {thumb ? (
                  <Image
                    src={thumb}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 94vw, 62vw"
                    className={`object-cover object-top ${work.blurImage ? "scale-105 blur-md" : ""}`}
                    priority={i === 0}
                  />
                ) : (
                  <TitleCard title={work.title} />
                )}

                {/* a scrim so the caption reads over any screenshot */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black/95 via-black/75 to-transparent"
                />

                {thumb && (
                  <button
                    type="button"
                    aria-label={`view ${work.title} screenshot`}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      screenshotTrigger.current = event.currentTarget;
                      setScreenshot({ src: thumb, alt: `${work.title} screenshot`, blurred: work.blurImage });
                    }}
                    className="group absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                  >
                    <span aria-hidden="true" className="absolute right-4 bottom-4 flex w-12 flex-col items-center gap-1 sm:right-6 sm:bottom-6">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-on-accent transition-colors group-hover:bg-accent-ink">
                        <MagnifyingGlassPlus size={22} />
                      </span>
                      <span className="text-micro text-white/80">screenshot</span>
                    </span>
                  </button>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end gap-4 p-4 text-white sm:p-6">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-micro uppercase tracking-wide text-white/70">{platforms}</p>
                    <h3 className="mt-1 text-[clamp(1.25rem,1rem+1.2vw,2rem)] font-semibold capitalize leading-tight tracking-[-0.02em]">
                      {work.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-[60ch] text-fine leading-relaxed text-white/80">
                      {work.description}
                    </p>
                    {work.technologies && (
                      <ul aria-label="built with" className="mt-3 flex flex-wrap gap-1.5">
                        {work.technologies.slice(0, 5).map((t) => (
                          <li
                            key={t}
                            className="rounded-sm border border-white/25 bg-black/30 px-1.5 py-0.5 font-mono text-micro text-white/85"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* the action rail */}
                  <div className={`flex shrink-0 flex-col items-center gap-3 ${thumb ? "pb-[4.75rem]" : ""}`}>
                    <button
                      type="button"
                      onClick={() => openPanel("works", { work: work.title })}
                      aria-label={`${work.title} details`}
                      className="press group pointer-events-auto relative z-20 flex flex-col items-center gap-1"
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-white/25">
                        <Info size={22} aria-hidden="true" />
                      </span>
                      <span className="text-micro text-white/80">details</span>
                    </button>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      {screenshot && <Lightbox {...screenshot} onClose={closeScreenshot} />}
    </section>
  );
}

export default function WebPersona() {
  const { openPanel } = usePanels();
  const latestPost = postsByDate[0];

  return (
    <div className="flex min-h-dvh flex-col md:h-full md:min-h-0">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-6 lg:px-8">
        <Link href="/web" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-accent font-mono text-label font-semibold text-on-accent">
            rdp
          </span>
          <span className="hidden text-fine font-semibold capitalize sm:block">{identity.name}</span>
        </Link>
        <DisciplineNav active="web" className="order-3 w-full md:order-none md:w-auto" />
        <div className="flex items-center gap-2">
          <Link
            href="/web/game"
            className="press inline-flex min-h-10 items-center gap-2 rounded-md border border-line px-3 text-fine text-muted hover:border-line-strong hover:text-ink"
          >
            <GameController size={18} aria-hidden="true" />
            game dev
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="grid flex-1 gap-3 p-3 md:min-h-0 md:grid-cols-12 md:p-4 lg:gap-4 lg:p-6">
        {/* profile: who i am, then everything else one click away */}
        <section
          aria-labelledby="web-intro"
          className="rise scroll-area flex flex-col gap-5 [@media(max-height:1000px)]:md:gap-3 rounded-lg border border-line bg-surface p-5 md:col-span-6 md:min-h-0 lg:col-span-5 2xl:col-span-4 lg:p-7 [@media(max-height:800px)]:lg:p-5"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-line bg-sunk">
                <Image src={identity.portrait} alt="" fill sizes="44px" className="object-cover object-top" priority />
              </span>
              <span className="text-fine leading-tight">
                <span className="block font-semibold capitalize text-ink">{identity.name}</span>
                <span className="block text-muted">{devProfile.role}</span>
                <span className="mt-1 flex items-center gap-1.5 text-micro text-faint">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {devProfile.availability}
                </span>
              </span>
            </div>
            
            <h1
              id="web-intro"
              className="mt-5 [@media(max-height:1000px)]:md:mt-3 text-[1.75rem] lg:text-[clamp(1.6rem,min(3.3vh,2.3vw)+0.8rem,3.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink"
            >
              I plan, design, and build websites, mobile apps, and Windows apps, from idea to launch.
            </h1>
            <p className="mt-3 max-w-[48ch] text-fine leading-relaxed text-muted">{devProfile.pitch}</p>

            <ol aria-label="how i work" className="mt-4 [@media(max-height:1000px)]:md:sr-only flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-micro text-faint">
              {devProfile.process.map((step, i) => (
                <li key={step} className="flex items-center gap-1.5">
                  {i > 0 && <ArrowRight size={10} aria-hidden="true" />}
                  <span className="text-ink">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-4">
              <h2 className="font-mono text-micro uppercase tracking-wide text-faint [@media(max-height:1000px)]:md:sr-only">stack</h2>
              <ul aria-label="tech stack" className="mt-2 [@media(max-height:1000px)]:md:mt-0 flex flex-wrap gap-1.5 [@media(max-height:1000px)]:md:gap-1">
                {devProfile.stack.map((t) => (
                  <li key={t} className="rounded-sm border border-line bg-sunk px-1.5 py-0.5 font-mono text-micro text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 [@media(max-height:1000px)]:md:mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openPanel("contact")}
                className="press inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-5 text-fine font-semibold text-on-accent hover:bg-accent-ink"
              >
                Get in touch
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => openPanel("about")}
                className="press inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-5 text-fine font-medium text-ink hover:border-line-strong"
              >
                <UserCircle size={18} aria-hidden="true" />
                About me
              </button>
            </div>
          </div>

          <nav aria-label="more about ron" className="mt-auto border-t border-line pt-3 [@media(max-height:1000px)]:md:pt-2">
            <ul className="-mx-2 flex flex-col [@media(max-height:1000px)]:md:grid [@media(max-height:1000px)]:md:grid-cols-2 [@media(max-height:1000px)]:md:gap-x-2">
              <ProfileLink
                panel="career"
                icon={Briefcase}
                hint={`${latestRole.company}, ${counts.companies} companies`}
              />
              <ProfileLink panel="skills" icon={Stack} hint={topStack.join(", ")} />
              <ProfileLink panel="services" icon={Wrench} hint={`${services.length} services`} />
              <ProfileLink panel="blog" icon={NotePencil} hint={latestPost.shortTitle ?? latestPost.title} />
              <ProfileLink panel="shop" icon={Storefront} hint={`${products[0].name}, ${products[0].price}`} />
            </ul>
          </nav>
        </section>

        <ProjectFeed />
      </main>
    </div>
  );
}
