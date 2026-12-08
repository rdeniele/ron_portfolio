"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GameController,
  NotePencil,
  Stack,
  Storefront,
  UserCircle,
  Wrench,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePanels } from "@/components/persona/PanelProvider";
import ThemeToggle from "@/components/persona/ThemeToggle";
import { useCountUp } from "@/components/persona/motion";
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

const platformLabel: Record<Platform, string> = { web: "web", mobile: "android", desktop: "desktop" };
import { products } from "@/lib/shop";
import { identity, services } from "@/lib/site";

const webWorks = personaWorks.web;

/** the six technologies that show up most across the web work */
const topStack = Object.entries(
  webWorks
    .flatMap((w) => w.technologies ?? [])
    .filter((t) => !["vercel", "netlify", "html", "css", "javascript"].includes(t))
    .reduce<Record<string, number>>((acc, t) => ({ ...acc, [t]: (acc[t] ?? 0) + 1 }), {}),
)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 6)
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

function Tile({
  panel,
  icon: Icon,
  children,
}: {
  panel: PanelId;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  const { openPanel, name } = usePanels();
  return (
    <button
      type="button"
      onClick={() => openPanel(panel)}
      className="press group flex min-h-24 min-w-0 flex-col justify-between gap-3 rounded-lg border border-line bg-surface p-4 text-left hover:border-line-strong"
    >
      <span className="flex w-full items-center justify-between text-muted">
        <span className="flex items-center gap-2 text-fine font-medium text-ink">
          <Icon size={18} aria-hidden="true" className="text-accent" />
          {name(panel)}
        </span>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
      <span className="block min-w-0">{children}</span>
    </button>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  const n = useCountUp(value);
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="block font-mono text-title font-medium tabular-nums text-ink" aria-label={String(value)}>
          {n}
        </span>
        <span className="mt-1 block text-micro leading-snug text-faint">{label}</span>
      </dd>
    </div>
  );
}

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function WebPersona() {
  const { openPanel } = usePanels();
  const [lead, ...rest] = webFeatured;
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

      <main className="grid flex-1 gap-3 p-3 md:min-h-0 md:grid-cols-12 md:grid-rows-[minmax(0,1fr)_auto] md:p-4 lg:gap-4 lg:p-6">
        {/* intro */}
        <section
          aria-labelledby="web-intro"
          style={rise(0)}
          className="rise flex flex-col justify-between gap-5 rounded-lg border border-line bg-surface p-5 md:col-span-5 md:min-h-0 lg:col-span-4 lg:p-7 [@media(max-height:760px)]:lg:p-5"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-line bg-sunk">
                <Image src={identity.portrait} alt="" fill sizes="44px" className="object-cover object-top" priority />
              </span>
              <span className="text-fine leading-tight">
                <span className="block font-semibold capitalize text-ink">{identity.name}</span>
                <span className="block text-muted">web & app developer</span>
              </span>
            </div>
            <h1
              id="web-intro"
              className="mt-5 text-[clamp(1.5rem,min(3vh,2.4vw)+0.75rem,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
            >
              I design and build websites, mobile apps, and Windows apps.
            </h1>
            <p className="mt-4 max-w-[42ch] text-body leading-relaxed text-muted">
              Sites and web apps for brands, plus Android and desktop apps like Tambay, Alphadron, and BetaCode.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 [@media(max-height:760px)]:mt-4">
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

          <dl className="grid grid-cols-3 gap-3 border-t border-line pt-4 [@media(max-height:760px)]:hidden">
            {(
              [
                [webWorks.length, "projects"],
                [counts.companies, "companies"],
                [336, "Tambay signups in 3 days"],
              ] as const
            ).map(([value, label]) => (
              <Stat key={label} value={value} label={label} />
            ))}
          </dl>
        </section>

        {/* selected work */}
        <section aria-labelledby="web-work" className="flex min-h-0 flex-col gap-3 md:col-span-7 lg:col-span-8">
          <div className="flex items-center justify-between gap-3">
            <h2 id="web-work" className="text-body font-semibold text-ink">
              Selected work
            </h2>
            <button
              type="button"
              onClick={() => openPanel("works")}
              className="press inline-flex min-h-10 items-center gap-2 rounded-md border border-line bg-surface px-3.5 text-fine text-ink hover:border-line-strong"
            >
              All {webWorks.length} projects
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <ul className="grid min-h-0 flex-1 grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
            {[lead, ...rest].map((work, i) => (
              <li key={work.title} style={rise(i + 1)} className={`rise ${i === 0 ? "col-span-2 md:row-span-2" : ""}`}>
                <button
                  type="button"
                  onClick={() => openPanel("works", { work: work.title })}
                  className="w-lift group relative flex h-full min-h-40 w-full flex-col overflow-hidden rounded-lg border border-line bg-surface text-left hover:border-line-strong"
                >
                  <span className="relative block min-h-0 flex-1 overflow-hidden bg-sunk">
                    <Image
                      src={work.image!}
                      alt=""
                      fill
                      sizes={i === 0 ? "(max-width: 768px) 92vw, 33vw" : "(max-width: 768px) 46vw, 17vw"}
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      priority={i === 0}
                    />
                    <span className="w-hint absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-sm bg-ink/85 px-2 py-1 font-mono text-micro text-paper backdrop-blur-sm">
                      view project
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
                    <span className="min-w-0">
                      <span className="block truncate text-fine font-semibold capitalize text-ink">{work.title}</span>
                      <span className="block truncate font-mono text-micro text-faint">
                        {[platformsOfWork(work).map((p) => platformLabel[p]).join(" + "), ...(work.technologies ?? []).slice(0, i === 0 ? 3 : 1)].join(", ")}
                      </span>
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-accent" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* everything else, one click away */}
        <section aria-label="more about ron" style={rise(6)} className="rise grid grid-cols-2 gap-3 md:col-span-12 md:grid-cols-5">
          <Tile panel="career" icon={Briefcase}>
            <span className="block truncate text-fine text-ink">{latestRole.title}</span>
            <span className="block truncate text-micro text-faint">
              {latestRole.company}, {counts.companies} companies in total
            </span>
          </Tile>
          <Tile panel="skills" icon={Stack}>
            <span className="flex gap-1 overflow-hidden">
              {topStack.slice(0, 4).map((t) => (
                <span key={t} className="shrink-0 rounded-sm border border-line px-1.5 py-0.5 font-mono text-micro text-muted">
                  {t}
                </span>
              ))}
            </span>
          </Tile>
          <Tile panel="services" icon={Wrench}>
            <span className="block truncate text-fine text-ink">Sites, apps, and APIs</span>
            <span className="block truncate text-micro text-faint">{services.length} services</span>
          </Tile>
          <Tile panel="blog" icon={NotePencil}>
            <span className="line-clamp-2 text-fine leading-snug text-ink">
              {latestPost.shortTitle ?? latestPost.title}
            </span>
          </Tile>
          <Tile panel="shop" icon={Storefront}>
            <span className="block truncate text-fine text-ink">{products[0].name}</span>
            <span className="block text-micro text-faint">{products[0].price}</span>
          </Tile>
        </section>
      </main>
    </div>
  );
}
