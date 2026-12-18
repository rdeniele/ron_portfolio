"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Work } from "@/lib/site";
import s from "./portfolio.module.css";

export default function Viewer({ work, start = 0 }: { work: Work; start?: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const images = work.images ?? (work.image ? [work.image] : []);
  const count = images.length;
  const step = (by: number) => setIndex(i => (i + by + count) % count);
  const title = work.title;
  return (
    <>
      <button className={s.thumb} aria-label={`View ${title}${count > 1 ? " " + (start + 1) : ""}`}
        onClick={() => { setIndex(start); dialog.current?.showModal(); }}>
        <Image src={images[start]} alt="" fill sizes="(max-width: 650px) 90vw, 400px"
          className={work.blurImage ? s.blur : undefined} />
      </button>
      <dialog ref={dialog} className={s.dialog} aria-label={title}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}>
        <header><h3>{title}</h3><button onClick={() => dialog.current?.close()}>Close ×</button></header>
        <div className={s.preview}>
          <Image src={images[index]} alt={`${title}, image ${index + 1}`} fill unoptimized
            className={work.blurImage ? s.blur : undefined} />
        </div>
        {count > 1 && <div className={s.controls}>
          <button onClick={() => step(-1)}>Previous</button>
          <span>{index + 1} / {count}</span>
          <button onClick={() => step(1)}>Next</button>
        </div>}
        <p>{work.description}</p>
        {work.technologies && <p>{work.technologies.join(" · ")}</p>}
        <div className={s.actions}>
          {work.links?.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
          {work.liveUrl && !work.links?.some(link => link.href === work.liveUrl) &&
            <a href={work.liveUrl} target="_blank" rel="noreferrer">Visit site ↗</a>}
        </div>
      </dialog>
    </>
  );
}
