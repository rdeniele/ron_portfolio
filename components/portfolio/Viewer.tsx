"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Work } from "@/lib/site";
import s from "./portfolio.module.css";

const stillOnly = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Play previews only while on screen and hold the poster for reduced motion.
function Clip({ src, poster }: { src: string; poster?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el || stillOnly()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    }, { threshold: .35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}

export default function Viewer({ work }: { work: Work }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const images = work.images ?? (!work.video && work.image ? [work.image] : []);
  const poster = work.image ?? images[0];
  const imageIndex = index - (work.video ? 1 : 0);
  const count = images.length + (work.video ? 1 : 0);
  const step = (by: number) => setIndex(i => (i + by + count) % count);
  const title = work.title;
  const label = work.imageLabels?.[imageIndex];
  const gameplay = work.category === "game development";
  return (
    <>
      <button className={s.thumb} data-screenshot={label && work.category === "web development & design" ? title.toLowerCase() : undefined} aria-label={`View ${title}`}
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
          if (!stillOnly()) clip.current?.play().catch(() => {});
        }}>
        {work.mobilePreview && work.image ? (
          <span className={s.screenPair}>
            <Image src={work.image} alt="" width={1366} height={768} sizes="(max-width: 760px) 70vw, 36vw" />
            <Image src={work.mobilePreview} alt="" width={390} height={844} sizes="(max-width: 760px) 18vw, 11vw" />
          </span>
        ) : work.video ? <Clip src={work.video} poster={poster} /> :
          <Image src={work.image ?? images[0]} alt="" fill sizes={label ? "(max-width: 760px) 90vw, 46vw" : "(max-width: 650px) 90vw, 400px"}
            className={work.blurImage ? s.blur : undefined} />}
      </button>
      <dialog ref={dialog} className={s.dialog} aria-label={title}
        onClose={() => {
          clip.current?.pause();
          setIndex(0);
        }}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={e => {
          if (e.target === clip.current) return;
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}>
        <header><h3>{title}</h3><button onClick={() => dialog.current?.close()}>Close ×</button></header>
        <div data-gallery={label ? title.toLowerCase() : undefined} className={work.title === "Vitcola" ? s.preview + " " + s.brandKit : s.preview}>
          {work.video && index === 0 ? <video ref={clip} src={work.video} poster={poster} muted loop playsInline controls preload="none"
            data-gameplay={gameplay || undefined}
            aria-label={gameplay ? `${title} gameplay teaser` : `${title}, scroll-through of the live site`} /> :
            <Image src={images[imageIndex]} alt={label ? `${title} — ${label}` : `${title}, image ${imageIndex + 1}`} fill unoptimized
              className={work.blurImage ? s.blur : undefined} />}
        </div>
        {count > 1 && <div className={s.controls}>
          <button onClick={() => step(-1)}>Previous</button>
          <span>{index + 1} / {count}</span>
          <button onClick={() => step(1)}>Next</button>
        </div>}
        {label && <div className={s.screenshotLabel} aria-live="polite">
          <span>{label}</span>
          <a href={images[imageIndex]} target="_blank" rel="noreferrer">Open full size ↗</a>
        </div>}
        <p>{work.description}</p>
        {work.technologies && <p>{work.technologies.join(" · ")}</p>}
        <div className={s.actions}>
          {work.links?.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
          {work.liveUrl && !work.links?.some(link => link.href === work.liveUrl) &&
            <a href={work.liveUrl} target="_blank" rel="noreferrer">{work.category === "game development" ? "Play game" : "Visit site"} ↗</a>}
        </div>
      </dialog>
    </>
  );
}
