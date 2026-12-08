"use client";

import {
  ArrowRight,
  Briefcase,
  FilmSlate,
  NotePencil,
  Play,
  Storefront,
  Toolbox,
  UserCircle,
  Wrench,
  type Icon,
} from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePanels } from "@/components/persona/PanelProvider";
import { TitleCard, VideoPlayer, hiResThumb, platformsOf, playersOf, thumbOf, type Player } from "@/components/persona/media";
import { disciplines, personaWorks, type PanelId } from "@/lib/personas";
import { useReducedMotion } from "@/components/persona/motion";
import { identity } from "@/lib/site";

const reel = personaWorks.video;
const cuts = reel.reduce((n, w) => n + (w.links?.length ?? 0), 0);

const side: [PanelId, Icon][] = [
  ["about", UserCircle],
  ["skills", Toolbox],
  ["career", Briefcase],
  ["services", Wrench],
  ["blog", NotePencil],
  ["shop", Storefront],
];

type Playing = { player: Player; cuts: Player[] };

export default function VideoPersona() {
  const { openPanel, name } = usePanels();
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState<Playing | null>(null);
  const work = reel[at];
  const thumb = thumbOf(work);
  const players = playersOf(work);
  const n = work.links?.length ?? 0;
  /** the next few clips on the reel, shown beside the monitor */
  const upNext = [1, 2, 3, 4].map((k) => (at + k) % reel.length);
  const reduced = useReducedMotion();
  const step = (by: number) => setAt((i) => (i + by + reel.length) % reel.length);

  // editor keys: j and l (or the arrows) step through the reel, k plays
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
      const key = e.key.toLowerCase();
      if (key === "l" || key === "arrowright") step(1);
      else if (key === "j" || key === "arrowleft") step(-1);
      else if (key === "k") {
        const ps = playersOf(reel[at]);
        if (ps.length) setPlaying({ player: ps[0], cuts: ps });
      } else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at]);

  // the playhead slides to whichever clip is loaded in the monitor
  const track = useRef<HTMLOListElement>(null);
  const [head, setHead] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const clip = el.children[at] as HTMLElement | undefined;
      if (clip) setHead(clip.offsetLeft + clip.offsetWidth / 2);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [at]);

  return (
    <div className="v-grain relative flex min-h-dvh flex-col md:h-full md:min-h-0">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-6">
        <Link href="/video-editor" className="flex items-baseline gap-3">
          <span className="font-serif text-[1.75rem] leading-none tracking-wide text-ink">
            {identity.name.replace("deniele d. ", "")}
          </span>
          <span className="font-mono text-micro text-faint">video editor</span>
        </Link>
        <nav aria-label="disciplines">
          <ul className="flex gap-1">
            {disciplines.map((d) => (
              <li key={d.id}>
                <Link
                  href={d.path}
                  aria-current={d.id === "video-editor" ? "page" : undefined}
                  className={`press flex min-h-10 items-center rounded-sm px-3 font-mono text-label ${
                    d.id === "video-editor"
                      ? "bg-accent text-on-accent"
                      : "text-muted hover:bg-sunk hover:text-ink"
                  }`}
                >
                  {d.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="grid flex-1 gap-4 p-3 md:min-h-0 md:grid-cols-12 md:grid-rows-[minmax(0,1fr)_auto] md:p-5">
        {/* program monitor with the up next queue */}
        <section
          aria-label="program monitor"
          className="v-roll grid min-h-0 gap-2 md:col-span-8 lg:grid-cols-[minmax(0,1fr)_13rem]"
        >
          <div className="relative min-h-[26rem] w-full overflow-hidden rounded-md border border-line-strong bg-black md:min-h-0">
            {thumb ? (
              <Image
                key={thumb}
                src={hiResThumb(thumb)}
                alt=""
                fill
                priority={at === 0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`v-monitor-img object-cover ${work.blurImage ? "scale-105 blur-md" : ""}`}
              />
            ) : (
              <TitleCard key={work.title} title={work.title} className="v-monitor-img bg-surface" />
            )}
            <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-sm bg-black/60 px-2 py-1 font-mono text-[0.625rem] text-[#d9d6ce]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              clip {String(at + 1).padStart(2, "0")} of {reel.length}
            </span>
            {/* the reel rolls on its own; hovering the monitor holds the frame */}
            {!reduced && !playing && (
              <span
                key={at}
                aria-hidden="true"
                onAnimationEnd={() => step(1)}
                className="v-progress absolute inset-x-0 bottom-0 z-10 h-0.5 bg-accent"
              />
            )}
            <div key={work.title} className="v-caption absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 pt-10 md:p-5 md:pt-12">
              <p className="font-mono text-micro text-[#d9d6ce]">
                {n} {n === 1 ? "cut" : "cuts"}, {platformsOf(work)}
              </p>
              <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="font-serif text-[clamp(1.5rem,3vh+0.75rem,2.5rem)] leading-[0.95] tracking-wide text-[#f6f4ee]">
                    {work.title}
                  </h2>
                  <p className="mt-1 line-clamp-1 max-w-[60ch] text-fine text-[#d9d6ce]">{work.description}</p>
                </div>
                {players.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setPlaying({ player: players[0], cuts: players })}
                    className="press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm bg-accent px-5 text-fine font-semibold text-on-accent hover:brightness-110"
                  >
                    <Play size={16} weight="fill" aria-hidden="true" />
                    Play{players.length > 1 ? ` ${players.length} cuts` : ""}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* up next */}
          <div className="hidden min-h-0 flex-col gap-2 lg:flex">
            <p className="font-mono text-micro text-faint">up next</p>
            <ol className="grid min-h-0 flex-1 grid-rows-4 gap-2">
              {upNext.map((i, k) => {
                const w = reel[i];
                const t = thumbOf(w);
                return (
                  <li key={w.title} className="rise min-h-0" style={{ "--i": k } as React.CSSProperties}>
                    <button
                      type="button"
                      onClick={() => setAt(i)}
                      aria-label={`load ${w.title} in the monitor`}
                      className="press group relative block h-full w-full overflow-hidden rounded-sm border border-line text-left hover:border-accent"
                    >
                      {t ? (
                        <Image
                          src={t}
                          alt=""
                          fill
                          sizes="208px"
                          className={`object-cover opacity-70 transition-opacity duration-200 group-hover:opacity-100 ${w.blurImage ? "blur-sm" : ""}`}
                        />
                      ) : (
                        <span className="absolute inset-0 bg-accent-soft" />
                      )}
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-2 pt-5 pb-1.5">
                        <span className="block truncate font-serif text-[1rem] leading-none tracking-wide text-[#f6f4ee]">
                          {w.title}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* slate */}
        <section aria-labelledby="video-intro" className="flex min-h-0 flex-col gap-5 md:col-span-4">
          <div>
            <h1
              id="video-intro"
              className="font-serif text-[clamp(3rem,9vh+1rem,6.5rem)] leading-[0.86] tracking-wide text-ink"
            >
              Cut for <span className="text-accent">pace.</span>
            </h1>
            <p className="mt-3 max-w-[40ch] text-body leading-relaxed text-muted">
              Ads, app demos, short films, and TikTok edits, from raw footage to the final cut.
            </p>
            <button
              type="button"
              onClick={() => openPanel("contact")}
              className="press mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm border border-ink px-5 text-fine font-semibold text-ink hover:bg-ink hover:text-paper"
            >
              Get in touch
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line md:mt-auto">
            {side.map(([p, I]) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => openPanel(p)}
                  className="press flex min-h-12 w-full items-center gap-2.5 bg-surface px-3.5 text-left text-fine text-ink hover:bg-sunk"
                >
                  <I size={18} aria-hidden="true" className="text-accent" />
                  {name(p)}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* timeline */}
        <section aria-labelledby="timeline" className="min-w-0 rounded-md border border-line bg-surface md:col-span-12">
          <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
            <h2 id="timeline" className="flex items-center gap-2 font-mono text-micro text-muted">
              <FilmSlate size={16} aria-hidden="true" className="text-accent" />
              timeline: {reel.length} projects, {cuts} cuts
            </h2>
            <p className="ml-auto hidden font-mono text-micro text-faint lg:block" aria-hidden="true">
              <kbd className="rounded-sm border border-line px-1">j</kbd> <kbd className="rounded-sm border border-line px-1">l</kbd> scrub,{" "}
              <kbd className="rounded-sm border border-line px-1">k</kbd> play
            </p>
            <button
              type="button"
              onClick={() => openPanel("works")}
              className="press inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-sm px-2 font-mono text-micro whitespace-nowrap text-ink hover:bg-sunk"
            >
              open the reel
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="scroll-area relative overflow-x-auto p-2">
            <span
              aria-hidden="true"
              className="v-playhead pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-0.5 bg-accent"
              style={{ transform: `translateX(${head}px)` }}
            />
            <ol ref={track} className="flex min-w-[56rem] gap-1" aria-label="clips">
              {reel.map((w, i) => {
                const t = thumbOf(w);
                return (
                  <li key={w.title} style={{ flexGrow: Math.max(w.links?.length ?? 1, 1) }} className="min-w-[3.5rem] basis-0">
                    <button
                      type="button"
                      onClick={() => setAt(i)}
                      aria-pressed={i === at}
                      aria-label={`load ${w.title} in the monitor`}
                      className={`press relative flex h-14 w-full items-end overflow-hidden rounded-sm border text-left md:h-16 ${
                        i === at ? "border-accent" : "border-line hover:border-line-strong"
                      }`}
                    >
                      {t ? (
                        <Image
                          src={t}
                          alt=""
                          fill
                          sizes="160px"
                          className={`object-cover opacity-60 ${w.blurImage ? "blur-sm" : ""}`}
                        />
                      ) : (
                        <span className="absolute inset-0 bg-accent-soft" />
                      )}
                      <span className="relative z-[1] w-full truncate bg-gradient-to-t from-black/85 to-transparent px-1.5 pt-3 pb-1 font-mono text-[0.625rem] text-[#f6f4ee]">
                        {w.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </main>

      {playing && (
        <VideoPlayer player={playing.player} cuts={playing.cuts} onClose={() => setPlaying(null)} />
      )}
    </div>
  );
}
