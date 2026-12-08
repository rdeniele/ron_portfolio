"use client";

import {
  ArrowDown,
  ArrowUp,
  Browser,
  CaretRight,
  ChatCircleDots,
  Coins,
  Notebook,
  Scroll,
  Sword,
  TreeStructure,
  UserFocus,
  type Icon,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePanels } from "@/components/persona/PanelProvider";
import { thumbOf } from "@/components/persona/media";
import { counts, disciplines, personaWorks, type PanelId } from "@/lib/personas";
import { identity } from "@/lib/site";

const games = personaWorks.game;

/** arrow keys walk the buttons inside a group, like a console menu */
function arrowNav(e: React.KeyboardEvent<HTMLElement>) {
  const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
  if (!keys.includes(e.key)) return;
  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("button"));
  const at = items.indexOf(document.activeElement as HTMLElement);
  if (at === -1) return;
  e.preventDefault();
  const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
  items[(at + step + items.length) % items.length].focus();
}

function MenuItem({ panel, icon: I, label }: { panel: PanelId; icon: Icon; label?: string }) {
  const { openPanel, name } = usePanels();
  return (
    <li>
      <button
        type="button"
        onClick={() => openPanel(panel)}
        className="group flex min-h-12 w-full items-center gap-3 px-3 text-left text-lead text-ink outline-none hover:bg-accent-soft focus-visible:bg-accent-soft"
      >
        <CaretRight
          size={16}
          weight="fill"
          aria-hidden="true"
          className="px-bob text-accent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        <I size={22} weight="duotone" aria-hidden="true" className="px-spin text-[var(--cyan)]" />
        {label ?? name(panel)}
      </button>
    </li>
  );
}

export default function GamePersona() {
  const { openPanel } = usePanels();
  const [boss, ...levels] = games;

  return (
    <div className="px-scan relative flex min-h-dvh flex-col md:h-full md:min-h-0">
      <div className="px-sky" aria-hidden="true" />

      {/* HUD */}
      <header className="relative flex flex-wrap items-center justify-between gap-3 border-b-4 border-line bg-paper/80 px-4 py-3 md:px-6">
        <Link href="/web/game" className="flex items-center gap-3">
          <span className="font-serif text-[0.75rem] text-accent">1UP</span>
          <span className="text-lead capitalize text-ink">{identity.name}</span>
        </Link>
        <nav aria-label="disciplines" className="order-3 w-full md:order-none md:w-auto">
          <ul className="flex gap-2">
            {disciplines.map((d) => (
              <li key={d.id}>
                <Link
                  href={d.path}
                  aria-current={d.id === "web" ? "page" : undefined}
                  className="px-btn inline-flex min-h-10 items-center px-3"
                  data-primary={d.id === "web" || undefined}
                >
                  {d.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/web" className="px-btn inline-flex min-h-10 items-center gap-2 px-3">
          <Browser size={16} weight="bold" aria-hidden="true" />
          web dev
        </Link>
      </header>

      <main className="relative grid flex-1 gap-5 p-4 md:min-h-0 md:grid-cols-[minmax(15rem,1fr)_minmax(0,2.3fr)] md:p-6 lg:grid-cols-[minmax(15rem,1fr)_minmax(0,2.3fr)_minmax(15rem,1fr)] lg:gap-6">
        {/* player card */}
        <section aria-labelledby="player" style={{ "--i": 0 } as React.CSSProperties} className="px-pop px-box flex flex-col gap-4 p-4 md:row-span-2 lg:row-span-1">
          <h1 id="player" className="font-serif text-[0.75rem] leading-relaxed text-accent">
            player 1
          </h1>
          <div className="flex items-center gap-4">
            {/* a 16px source blown up 5x, so the photo reads as a sprite */}
            <div className="relative h-[5.5rem] w-[5.5rem] shrink-0 overflow-hidden border-4 border-line-strong bg-sunk">
              <Image
                src={identity.portrait}
                alt="pixel portrait of ron"
                width={16}
                height={16}
                quality={90}
                className="pixelated h-4 w-4 origin-top-left scale-[5] object-cover object-top"
                priority
              />
            </div>
            <div className="min-w-0">
              <p className="text-title leading-tight text-ink">Ron</p>
              <p className="text-body text-muted">Game dev, web dev</p>
            </div>
          </div>
          <p className="text-body leading-relaxed text-muted">
            Grew up grinding MMORPGs and strategy games. Now I make them: a Godot motorcycle-taxi sim, a Phaser auto-battler, and daily word puzzles.
          </p>
          <dl className="grid grid-cols-3 gap-2 border-y-4 border-line py-3">
            {[
              ["games", games.length],
              ["guilds", counts.companies],
              ["builds", personaWorks.web.length],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-fine text-faint">{k}</dt>
                <dd className="mt-1 font-serif text-[0.875rem] text-accent tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto grid gap-3" onKeyDown={arrowNav} role="group" aria-label="player menu">
            {(
              [
                ["about", UserFocus],
                ["career", Scroll],
                ["skills", TreeStructure],
              ] as const
            ).map(([p, I]) => (
              <PlayerButton key={p} panel={p} icon={I} />
            ))}
          </div>
        </section>

        {/* level select */}
        <section aria-labelledby="levels" className="flex min-h-0 flex-col gap-3">
          <h2 id="levels" className="flex items-center gap-2 font-serif text-[0.875rem] leading-relaxed text-ink">
            <span className="px-blink text-accent" aria-hidden="true">
              <CaretRight size={14} weight="fill" />
            </span>
            select a level
          </h2>
          <ul
            onKeyDown={arrowNav}
            className="grid min-h-0 flex-1 gap-4 sm:grid-cols-2 sm:grid-rows-3"
          >
            {[boss, ...levels].map((work, i) => {
              const thumb = thumbOf(work);
              return (
                <li
                  key={work.title}
                  style={{ "--i": i + 1 } as React.CSSProperties}
                  className={`px-pop ${i === 0 ? "sm:row-span-2" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => openPanel("works", { work: work.title })}
                    className="px-btn px-lift group flex h-full min-h-32 w-full flex-col p-0 text-left"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <span className="relative block min-h-0 w-full flex-1 overflow-hidden border-b-4 border-line-strong bg-paper">
                      {thumb && (
                        <Image
                          src={thumb}
                          alt=""
                          fill
                          sizes={i === 0 ? "(max-width: 768px) 92vw, 30vw" : "(max-width: 768px) 92vw, 18vw"}
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      )}
                      <span className="absolute top-2 left-2 bg-paper px-2 py-1 font-serif text-[0.5625rem] text-accent">
                        {i === 0 ? "boss stage" : `stage 1-${i}`}
                      </span>
                      <span
                        aria-hidden="true"
                        className="px-start absolute right-2 bottom-2 bg-accent px-2 py-1 font-serif text-[0.5625rem] text-on-accent"
                      >
                        press start
                      </span>
                    </span>
                    <span className="flex items-center justify-between gap-2 px-3 py-2">
                      <span className="min-w-0">
                        <span className="block truncate text-lead capitalize text-ink">{work.title}</span>
                        <span className="block truncate text-fine text-muted">
                          {(work.technologies ?? []).filter((t) => !["html", "css", "vercel"].includes(t)).slice(0, 3).join(", ") || "browser game"}
                        </span>
                      </span>
                      <Sword size={20} weight="duotone" aria-hidden="true" className="shrink-0 text-[var(--pink)]" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* command menu */}
        <section aria-labelledby="menu" style={{ "--i": 6 } as React.CSSProperties} className="px-pop px-box flex flex-col p-4 md:col-start-2 lg:col-start-auto">
          <h2 id="menu" className="font-serif text-[0.75rem] leading-relaxed text-accent">
            menu
          </h2>
          <ul className="mt-3 grid gap-1" onKeyDown={arrowNav}>
            <MenuItem panel="works" icon={Sword} label="all levels" />
            <MenuItem panel="blog" icon={Notebook} />
            <MenuItem panel="shop" icon={Coins} />
            <MenuItem panel="services" icon={Scroll} />
          </ul>
          <button
            type="button"
            onClick={() => openPanel("contact")}
            data-primary
            className="px-btn mt-5 flex min-h-14 items-center justify-center gap-3 lg:mt-auto"
          >
            <ChatCircleDots size={18} weight="fill" aria-hidden="true" />
            send message
          </button>
        </section>
      </main>

      <footer className="relative hidden items-center justify-center gap-6 border-t-4 border-line bg-paper/80 py-2 text-fine text-faint md:flex">
        <span className="flex items-center gap-1.5">
          <ArrowUp size={14} weight="bold" aria-hidden="true" />
          <ArrowDown size={14} weight="bold" aria-hidden="true" />
          move
        </span>
        <span>enter: select</span>
        <span>esc: back</span>
      </footer>
    </div>
  );
}

function PlayerButton({ panel, icon: I }: { panel: PanelId; icon: Icon }) {
  const { openPanel, name } = usePanels();
  return (
    <button
      type="button"
      onClick={() => openPanel(panel)}
      className="px-btn flex min-h-12 items-center gap-3 px-3 text-left"
    >
      <I size={18} weight="bold" aria-hidden="true" />
      {name(panel)}
    </button>
  );
}
