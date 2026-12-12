"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, SquaresFour, X } from "@phosphor-icons/react";
import { playersOf, thumbOf } from "@/components/persona/media";
import { platformsOfWork } from "@/lib/personas";
import type { Work } from "@/lib/site";
import type { StageId } from "./config";
import type { WorkSection } from "./content";

const imageSizes = "(max-width: 700px) 94vw, (max-width: 1000px) 45vw, (max-width: 1500px) 30vw, 440px";

const external = (href: string) => href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" };

function WorkImage({ src, title, sizes, blurred = false }: { src?: string; title: string; sizes: string; blurred?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <span className="work-image-type" aria-hidden="true">{title}</span>;

  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      unoptimized={src.startsWith("http")}
      onError={() => setFailed(true)}
      className={blurred ? "work-image-blurred" : undefined}
    />
  );
}

/** a site's scroll-through: plays only while on screen, holds the poster for reduced motion */
function CoverVideo({ src, poster }: { src: string; poster?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <video ref={video} className="work-cover-video" src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}

function Project({ item, id, onOpen }: { item: Work; id: StageId; onOpen: (item: Work, trigger: HTMLButtonElement) => void }) {
  const hasVideo = id === "video" && playersOf(item).length > 0;
  const info = id === "dev"
    ? platformsOfWork(item).join(" / ")
    : id === "art" && (item.images?.length ?? 0) > 1
      ? `${item.images?.length} pieces`
      : item.role;

  return (
    <article className="work-card">
      <button className="work-open" type="button" onClick={(event) => onOpen(item, event.currentTarget)} aria-haspopup="dialog">
        <span className="work-cover">
          {item.video
            ? <CoverVideo src={item.video} poster={thumbOf(item)} />
            : <WorkImage src={thumbOf(item)} title={item.title} sizes={imageSizes} blurred={item.blurImage} />}
          {hasVideo && <span className="work-play" aria-hidden="true"><Play size={22} weight="fill" /></span>}
        </span>
        <span className="work-card-heading">
          <span>
            <span className="work-card-title">{item.title}</span>
            {info && <span className="work-card-info">{info}</span>}
          </span>
          <span className="work-card-arrow"><ArrowUpRight size={20} weight="bold" aria-hidden="true" /></span>
        </span>
      </button>
      <p className="work-description">{item.description}</p>
    </article>
  );
}

/** opens a native modal on mount; stacked modals each lock and restore the page scroll */
function useModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return dialog;
}

function WorkDetail({ item, onClose }: { item: Work; onClose: () => void }) {
  const dialog = useModal();
  const [cut, setCut] = useState(0);
  const players = playersOf(item);
  const player = players[cut];
  const cover = thumbOf(item);
  const images = (item.images ?? []).filter((src) => src !== cover || player);
  const links = item.links ?? [];

  return (
    <dialog
      ref={dialog}
      className="work-detail"
      aria-labelledby="work-detail-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="work-detail-body">
        <header className="work-detail-header">
          <h2 id="work-detail-title">{item.title}</h2>
          <button type="button" onClick={onClose} className="work-card-arrow" aria-label="Close project" autoFocus>
            <X size={22} weight="bold" aria-hidden="true" />
          </button>
        </header>

        {player ? (
          <div className="work-detail-video">
            <iframe
              key={player.embed}
              className={player.vertical ? "is-vertical" : undefined}
              src={player.embed}
              title={`${item.title} - ${player.label}`}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            {players.length > 1 && (
              <div className="work-detail-links" aria-label="Video cuts">
                {players.map((entry, index) => (
                  <button key={entry.embed} type="button" aria-pressed={cut === index} onClick={() => setCut(index)}>{entry.label}</button>
                ))}
              </div>
            )}
          </div>
        ) : item.video ? (
          <div className="work-detail-cover">
            <video className="work-cover-video" src={item.video} poster={cover} muted loop playsInline controls autoPlay aria-label={`${item.title}, scroll-through of the live site`} />
          </div>
        ) : cover && (
          <div className="work-detail-cover">
            <WorkImage src={cover} title={item.title} sizes="(max-width: 900px) 90vw, 760px" blurred={item.blurImage} />
          </div>
        )}

        {item.role && <p className="stage-label">{item.role}</p>}
        <p>{item.description}</p>
        {item.technologies?.length ? <p className="work-detail-tech">{item.technologies.join(" / ")}</p> : null}
        <div className="work-detail-links">
          {item.liveUrl && !links.some(({ href }) => href === item.liveUrl) && (
            <a href={item.liveUrl} {...external(item.liveUrl)}>Visit site <ArrowUpRight size={15} aria-hidden="true" /></a>
          )}
          {links.map(({ label, href }) => (
            <a key={href} href={href} {...external(href)}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a>
          ))}
        </div>
        {images.map((src, index) => (
          <div className="work-detail-cover" key={src}>
            <Image src={src} alt={`${item.title}, image ${index + (cover && !player ? 2 : 1)}`} fill sizes="(max-width: 900px) 90vw, 760px" unoptimized={src.startsWith("http")} />
          </div>
        ))}
      </div>
    </dialog>
  );
}

function OtherWorks({ items, id, onOpen, onClose }: { items: Work[]; id: StageId; onOpen: (item: Work, trigger: HTMLButtonElement) => void; onClose: () => void }) {
  const dialog = useModal();

  return (
    <dialog
      ref={dialog}
      className="work-detail work-more"
      aria-labelledby="work-more-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="work-detail-body">
        <header className="work-detail-header">
          <div>
            <p className="stage-label">{items.length} projects</p>
            <h2 id="work-more-title">Other works</h2>
          </div>
          <button type="button" onClick={onClose} className="work-card-arrow" aria-label="Close other works" autoFocus>
            <X size={22} weight="bold" aria-hidden="true" />
          </button>
        </header>
        <div className="work-grid">
          {items.map((item) => <Project key={item.title} item={item} id={id} onOpen={onOpen} />)}
        </div>
      </div>
    </dialog>
  );
}

export default function Works({ id, title, sections, other }: { id: StageId; title: string; sections: WorkSection[]; other: Work[] }) {
  const [active, setActive] = useState<Work | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreTrigger = useRef<HTMLButtonElement>(null);
  const closeMore = () => {
    setMoreOpen(false);
    requestAnimationFrame(() => moreTrigger.current?.focus({ preventScroll: true }));
  };
  const trigger = useRef<HTMLButtonElement>(null);
  const openWork = (work: Work, button: HTMLButtonElement) => {
    trigger.current = button;
    setActive(work);
  };
  const closeWork = () => {
    setActive(null);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  };

  return (
    <section className="stage-works" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="stage-frame">
        <header className="work-heading">
          <p className="stage-label">Portfolio</p>
          <h2 id="work-title">{title}<span>.</span></h2>
          <nav className="work-index" aria-label="Project categories">
            {sections.map(({ id, title }) => <a href={`#work-${id}`} key={id}>{title}</a>)}
          </nav>
        </header>
        {sections.map((section) => (
          <section className="work-group" key={section.id} id={`work-${section.id}`} tabIndex={-1} aria-labelledby={`category-${section.id}`}>
            <header className="work-group-header">
              <h3 id={`category-${section.id}`}>{section.title}</h3>
              <span className="stage-label">{section.items.length} projects</span>
            </header>
            <div className="work-grid">
              {section.items.map((item) => <Project key={item.title} item={item} id={id} onOpen={openWork} />)}
            </div>
          </section>
        ))}
        {other.length > 0 && (
          <div className="work-more-row">
            <button ref={moreTrigger} className="stage-button" type="button" onClick={() => setMoreOpen(true)} aria-haspopup="dialog">
              <SquaresFour size={19} weight="bold" aria-hidden="true" /> Show other works <span className="work-more-count">{other.length}</span>
            </button>
          </div>
        )}
      </div>
      {moreOpen && <OtherWorks items={other} id={id} onOpen={openWork} onClose={closeMore} />}
      {active && <WorkDetail key={active.title} item={active} onClose={closeWork} />}
    </section>
  );
}
