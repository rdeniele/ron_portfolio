"use client";

import { ArrowUpRight, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { portalTarget } from "@/components/persona/PanelModal";
import type { Work } from "@/lib/site";

export type Player = {
  title: string;
  label: string;
  href: string;
  embed: string;
  platform: string;
  vertical: boolean;
};

/**
 * Turns a share link into an embeddable player so a visitor can watch every
 * edit without leaving the portfolio. Null for links no player is known for.
 */
export function playerFor(href: string): Omit<Player, "title" | "label"> | null {
  const drive = href.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (drive)
    return {
      href,
      embed: `https://drive.google.com/file/d/${drive[1]}/preview`,
      platform: "google drive",
      vertical: false,
    };
  const tiktok = href.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/);
  if (tiktok)
    return {
      href,
      embed: `https://www.tiktok.com/player/v1/${tiktok[1]}?autoplay=1&rel=0`,
      platform: "tiktok",
      vertical: true,
    };
  const youtube = href.match(
    /youtube\.com\/(?:shorts\/|watch\?v=)([\w-]{11})|youtu\.be\/([\w-]{11})/,
  );
  if (youtube)
    return {
      href,
      embed: `https://www.youtube.com/embed/${youtube[1] ?? youtube[2]}?autoplay=1&rel=0`,
      platform: "youtube",
      vertical: href.includes("/shorts/"),
    };
  return null;
}

/** the first playable link of a work, ready to hand to <VideoPlayer> */
export function firstPlayer(work: Work): Player | null {
  for (const link of work.links ?? []) {
    const p = playerFor(link.href);
    if (p) return { ...p, title: work.title, label: link.label };
  }
  return null;
}

/** every playable cut of a work, in the order it lists them */
export function playersOf(work: Work): Player[] {
  return (work.links ?? []).flatMap((link) => {
    const p = playerFor(link.href);
    return p ? [{ ...p, title: work.title, label: link.label }] : [];
  });
}

export function platformsOf(work: Work) {
  return Array.from(
    new Set((work.links ?? []).map((l) => playerFor(l.href)?.platform ?? "link")),
  ).join(", ");
}

export const thumbOf = (work: Work) => work.image ?? work.images?.[0];

/** youtube's default thumbnail is 480px wide; big frames ask for the 1280px one */
export const hiResThumb = (src: string) =>
  src.replace(/(i\.ytimg\.com\/vi\/[^/]+)\/hqdefault\.jpg$/, "$1/maxresdefault.jpg");

/** a typographic card for work with no image - type, not a fake screenshot */
export function TitleCard({ title, className = "" }: { title: string; className?: string }) {
  return (
    <div className={`absolute inset-0 grid place-items-center bg-accent-soft p-3 ${className}`}>
      <span className="text-center font-serif text-lead leading-none text-accent-ink">{title}</span>
    </div>
  );
}

/** keeps Tab inside an overlay that sits outside the modal's own trap */
function useTrap(ref: React.RefObject<HTMLDivElement | null>, onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !ref.current) return;
      e.stopPropagation();
      const items = Array.from(
        ref.current.querySelectorAll<HTMLElement>("a, button, iframe"),
      ).filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // capture phase, so the modal underneath never sees this Escape
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [ref, onClose]);
}

const overlayButton =
  "pm-btn press grid h-11 w-11 place-items-center rounded-md border border-line bg-surface text-muted hover:border-accent hover:text-ink";

export function VideoPlayer({
  player: initial,
  cuts = [],
  onClose,
}: {
  player: Player;
  /** other cuts of the same project, switchable inside the player */
  cuts?: Player[];
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState(initial);
  useTrap(ref, onClose);
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${player.title}, ${player.label}`}
      onClick={onClose}
      className="modal-backdrop-in fixed inset-0 z-[200] flex flex-col items-center justify-center gap-3 bg-[var(--backdrop)] p-3 backdrop-blur-md sm:p-8"
    >
      <div className="flex w-full max-w-4xl items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
        <p className="min-w-0 truncate font-serif text-title text-ink">
          {player.title}
          <span className="label ml-3 text-faint">{player.label}</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <a
            href={player.href}
            target="_blank"
            rel="noopener noreferrer"
            className="pm-btn press inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-3 text-fine text-ink hover:border-accent"
          >
            <span className="hidden sm:inline">open on {player.platform}</span>
            <span className="sm:hidden">open</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button type="button" autoFocus onClick={onClose} aria-label="close video" className={overlayButton}>
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`modal-panel-in overflow-hidden rounded-md border border-line-strong bg-black ${
          player.vertical
            ? `aspect-[9/16] ${cuts.length > 1 ? "h-[min(68dvh,calc((100vw-1.5rem)*16/9))]" : "h-[min(80dvh,calc((100vw-1.5rem)*16/9))]"}`
            : `aspect-video w-full max-w-4xl ${cuts.length > 1 ? "max-h-[68dvh]" : "max-h-[80dvh]"}`
        }`}
      >
        <iframe
          key={player.embed}
          src={player.embed}
          title={`${player.title}, ${player.label}`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      {cuts.length > 1 && (
        <ul
          aria-label="cuts"
          onClick={(e) => e.stopPropagation()}
          className="flex w-full max-w-4xl flex-wrap justify-center gap-2"
        >
          {cuts.map((c) => (
            <li key={c.embed}>
              <button
                type="button"
                onClick={() => setPlayer(c)}
                aria-pressed={c.embed === player.embed}
                className={`press inline-flex min-h-11 items-center rounded-sm border px-3 text-fine ${
                  c.embed === player.embed
                    ? "border-accent bg-accent text-on-accent"
                    : "border-line bg-surface text-ink hover:border-accent"
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>,
    portalTarget(),
  );
}

export function Lightbox({
  src,
  alt,
  blurred,
  onClose,
}: {
  src: string;
  alt: string;
  blurred?: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTrap(ref, onClose);
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="modal-backdrop-in fixed inset-0 z-[200] flex items-center justify-center bg-[var(--backdrop)] p-3 backdrop-blur-md sm:p-10"
    >
      <button
        type="button"
        autoFocus
        onClick={onClose}
        aria-label="close image"
        className={`absolute top-4 right-4 ${overlayButton}`}
      >
        <X size={18} weight="bold" aria-hidden="true" />
      </button>
      <div className="modal-panel-in relative max-h-full w-full max-w-5xl overflow-hidden rounded-md border border-line-strong bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onClick={(e) => e.stopPropagation()}
          className={`max-h-[86dvh] w-full object-contain ${blurred ? "blur-lg" : ""}`}
        />
      </div>
    </div>,
    portalTarget(),
  );
}
