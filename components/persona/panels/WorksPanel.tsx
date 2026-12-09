"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Browser,
  MagnifyingGlassPlus,
  Play,
} from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import LivePreview from "@/components/persona/LivePreview";
import {
  Lightbox,
  TitleCard,
  VideoPlayer,
  platformsOf,
  playerFor,
  thumbOf,
  type Player,
} from "@/components/persona/media";
import {
  personaWorks,
  platformNames,
  platformsOfWork,
  type PersonaId,
  type Platform,
} from "@/lib/personas";
import type { Work } from "@/lib/site";

const chip =
  "pm-btn press inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-fine";

export default function WorksPanel({
  persona,
  initial,
}: {
  persona: PersonaId;
  initial?: string;
}) {
  const all = personaWorks[persona];
  /** dev projects can be narrowed to what they run on */
  const [filter, setFilter] = useState<Platform | "all">("all");
  const items = filter === "all" ? all : all.filter((w) => platformsOfWork(w).includes(filter));
  const tabs =
    persona === "web"
      ? (["all", "web", "mobile", "desktop"] as const).map((id) => ({
          id,
          label: id === "all" ? "all" : platformNames[id],
          count: id === "all" ? all.length : all.filter((w) => platformsOfWork(w).includes(id)).length,
        }))
      : [];
  const [selected, setSelected] = useState<Work | null>(
    () => items.find((w) => w.title === initial) ?? null,
  );
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; blurred: boolean } | null>(null);
  const [preview, setPreview] = useState<Work | null>(null);
  const [playing, setPlaying] = useState<Player | null>(null);

  // Escape peels back the project detail before the modal closes
  useEffect(() => {
    if (!selected || lightbox || preview || playing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      setSelected(null);
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [selected, lightbox, preview, playing]);

  const overlays = (
    <>
      {playing && <VideoPlayer player={playing} onClose={() => setPlaying(null)} />}
      {lightbox && <Lightbox {...lightbox} onClose={() => setLightbox(null)} />}
      {preview?.liveUrl && (
        <LivePreview
          key={preview.liveUrl}
          title={preview.title}
          url={preview.liveUrl}
          description={preview.description}
          onClose={() => setPreview(null)}
        />
      )}
    </>
  );

  /* video: a reel list, every link plays in place */
  if (persona === "video") {
    return (
      <div className="px-5 py-2 sm:px-6">
        <ul aria-label="video projects">
          {items.map((work, i) => {
            const thumb = thumbOf(work);
            return (
              <li
                key={work.title}
                className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-line py-5 last:border-b-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
              >
                <div className="relative aspect-video overflow-hidden rounded-sm border border-line bg-sunk">
                  {thumb ? (
                    <Image
                      src={thumb}
                      alt=""
                      fill
                      sizes="144px"
                      className={`object-cover ${work.blurImage ? "scale-105 blur-sm" : ""}`}
                    />
                  ) : (
                    <TitleCard title={work.title} />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-title leading-none text-ink">{work.title}</h3>
                  <p className="label mt-1.5 text-faint">
                    {work.links?.length ?? 0} {work.links?.length === 1 ? "video" : "videos"}, {platformsOf(work)}
                  </p>
                  <p className="mt-2 max-w-[62ch] text-fine leading-relaxed text-muted">{work.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {work.links?.map((link, j) => {
                      const p = playerFor(link.href);
                      return p ? (
                        <button
                          key={link.href}
                          type="button"
                          data-autofocus={(i === 0 && j === 0) || undefined}
                          onClick={() => setPlaying({ ...p, title: work.title, label: link.label })}
                          aria-label={`${work.title}: play ${link.label}`}
                          className={`${chip} border-line text-ink hover:border-accent hover:bg-accent-soft`}
                        >
                          <Play size={14} weight="fill" className="text-accent" aria-hidden="true" />
                          {link.label.replace(/^watch\s*/, "") || "play"}
                        </button>
                      ) : (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${chip} border-line text-ink hover:border-accent`}
                        >
                          {link.label}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {overlays}
      </div>
    );
  }

  const at = selected ? items.indexOf(selected) : -1;
  const go = (d: number) => {
    const next = items[at + d];
    if (next) setSelected(next);
  };

  return (
    <div className="flex h-full flex-col">
      {selected ? (
        <div
          className="scroll-area flex min-h-0 flex-1 flex-col gap-4 px-5 py-5 sm:px-6"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <div className="relative min-h-[12rem] flex-1 overflow-hidden rounded-md border border-line bg-sunk">
            {selected.images ? (
              <div
                className={`grid h-full gap-px bg-line ${
                  selected.images.length > 6
                    ? "scroll-area grid-cols-3 content-start sm:grid-cols-4"
                    : selected.images.length === 4
                      ? "grid-cols-2 grid-rows-2"
                      : selected.images.length > 2
                        ? "grid-cols-3 grid-rows-2"
                      : "grid-cols-2"
                }`}
              >
                {selected.images.map((src, k) => (
                  <button
                    type="button"
                    key={src}
                    data-autofocus={k === 0 || undefined}
                    onClick={() => setLightbox({ src, alt: selected.title, blurred: false })}
                    aria-label={`view ${selected.title} image ${k + 1} full size`}
                    className={`relative cursor-zoom-in bg-sunk ${selected.images!.length > 6 ? "aspect-square" : ""}`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 50vw, 360px"
                      className={selected.images!.length > 2 ? "object-contain" : "object-cover object-top"}
                    />
                  </button>
                ))}
              </div>
            ) : selected.image ? (
              <button
                type="button"
                data-autofocus
                onClick={() =>
                  selected.liveUrl
                    ? setPreview(selected)
                    : setLightbox({ src: selected.image!, alt: selected.title, blurred: Boolean(selected.blurImage) })
                }
                aria-label={selected.liveUrl ? `open the live ${selected.title} site` : `view ${selected.title} full size`}
                className="group absolute inset-0"
              >
                <Image
                  src={selected.image}
                  alt={`${selected.title} screenshot`}
                  fill
                  sizes="(max-width: 768px) 92vw, 900px"
                  className={`object-cover object-top transition-transform duration-500 group-hover:scale-[1.015] ${
                    selected.blurImage ? "scale-105 blur-md" : ""
                  } ${persona === "game" ? "pixelated" : ""}`}
                />
              </button>
            ) : (
              <TitleCard title={selected.title} />
            )}
          </div>

          <div className="shrink-0">
            <h3 className="font-serif text-title leading-tight text-ink">{selected.title}</h3>
            <p className="mt-2 max-w-[68ch] text-fine leading-relaxed text-muted">{selected.description}</p>
            {selected.technologies && (
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="built with">
                {selected.technologies.map((t) => (
                  <li key={t} className="label rounded-sm border border-line px-2 py-1 text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {selected.liveUrl && (
                <button
                  type="button"
                  onClick={() => setPreview(selected)}
                  className={`${chip} border-accent bg-accent font-semibold text-on-accent`}
                >
                  <Browser size={16} aria-hidden="true" />
                  live preview
                </button>
              )}
              {selected.image && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({ src: selected.image!, alt: selected.title, blurred: Boolean(selected.blurImage) })
                  }
                  className={`${chip} border-line text-ink hover:border-line-strong`}
                >
                  <MagnifyingGlassPlus size={16} aria-hidden="true" />
                  screenshot
                </button>
              )}
              {selected.links
                ?.filter((l) => l.href !== selected.liveUrl)
                .map((link) => {
                  const internal = link.href.startsWith("/") && !link.href.endsWith(".apk");
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className={`${chip} border-line text-ink hover:border-accent`}
                    >
                      {link.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        <>
        {tabs.length > 0 && (
          <div role="group" aria-label="filter projects by platform" className="flex shrink-0 flex-wrap gap-2 px-5 pt-4 sm:px-6">
            {tabs.map((t, k) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={filter === t.id}
                data-autofocus={k === 0 || undefined}
                onClick={() => setFilter(t.id)}
                className={`${chip} capitalize ${
                  filter === t.id
                    ? "border-accent bg-accent-soft text-ink"
                    : "border-line text-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                {t.label}
                <span className="label text-faint">{t.count}</span>
              </button>
            ))}
          </div>
        )}
        <ul className="scroll-area grid min-h-0 flex-1 auto-rows-max grid-cols-2 content-start gap-3 px-5 py-5 sm:grid-cols-3 sm:px-6">
          {items.map((work, i) => {
            const thumb = thumbOf(work);
            return (
              <li key={work.title}>
                <button
                  type="button"
                  onClick={() => setSelected(work)}
                  data-autofocus={(i === 0 && tabs.length === 0) || undefined}
                  className="group flex w-full flex-col overflow-hidden rounded-md border border-line bg-sunk text-left transition-colors duration-150 hover:border-line-strong"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 45vw, 300px"
                        className={`object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
                          work.blurImage ? "scale-105 blur-md" : ""
                        }`}
                      />
                    ) : (
                      <TitleCard title={work.title} />
                    )}
                  </div>
                  <span className="block border-t border-line px-3 py-2.5">
                    <span className="block truncate text-fine font-semibold text-ink">{work.title}</span>
                    <span className="label block truncate text-faint">
                      {persona === "web"
                        ? platformsOfWork(work).map((p) => platformNames[p]).join(" + ") + (work.liveUrl ? ", live" : "")
                        : work.liveUrl
                          ? "live site"
                          : work.images
                            ? `${work.images.length} images`
                            : "design"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        </>
      )}

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-5 py-3 sm:px-6">
        {selected ? (
          <>
            <button type="button" onClick={() => setSelected(null)} className={`${chip} border-line text-ink hover:border-line-strong`}>
              <ArrowLeft size={16} aria-hidden="true" />
              all {items.length}
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={at <= 0}
                aria-label="previous project"
                className={`${chip} border-line px-0 w-11 justify-center text-ink disabled:opacity-30`}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={at >= items.length - 1}
                aria-label="next project"
                className={`${chip} border-line px-0 w-11 justify-center text-ink disabled:opacity-30`}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          <p className="label text-faint">{items.length} {items.length === 1 ? "project" : "projects"}</p>
        )}
      </div>
      {overlays}
    </div>
  );
}
