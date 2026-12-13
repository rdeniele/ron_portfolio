"use client";

import { useEffect, useRef } from "react";
import type { Icon } from "@phosphor-icons/react";
import Chat from "./Chat";

export type AssistControl = { caps: string[]; keys?: string; does: string };

export type AssistInfo = {
  kicker: string;
  title: string;
  meta?: string;
  body?: string;
  icon: Icon;
  /** the picture on screen, if there is one, redrawn in pixels */
  image?: string;
  controls: AssistControl[];
};

const shades = (el: Element) => {
  const css = getComputedStyle(el);
  return [1, 2, 3, 4].map((n) => css.getPropertyValue(`--s${n}`).trim());
};

/** the picture on screen at 56 pixels wide, in the screen's four shades */
function PixelPicture({ src }: { src: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const img = new Image();
    let alive = true;
    img.onload = () => {
      const g = c.getContext("2d", { willReadFrequently: true });
      if (!alive || !g) return;
      const w = 56, h = Math.max(1, Math.min(80, Math.round((w * img.naturalHeight) / img.naturalWidth)));
      c.width = w; c.height = h;
      g.drawImage(img, 0, 0, w, h);
      try {
        const px = g.getImageData(0, 0, w, h);
        const pal = shades(c).map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
        // ordered dither into four shades, like the screen's own tint
        const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const lum = (px.data[i] * 0.3 + px.data[i + 1] * 0.59 + px.data[i + 2] * 0.11) / 255;
          const level = Math.max(0, Math.min(3, Math.floor(lum * 3.2 + (bayer[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 0.9)));
          const [r, gg, b] = pal[level];
          px.data[i] = r; px.data[i + 1] = gg; px.data[i + 2] = b; px.data[i + 3] = 255;
        }
        g.putImageData(px, 0, 0);
      } catch {
        /* a picture from another site cannot be read back; leave it as drawn */
      }
    };
    img.src = src;
    return () => { alive = false; };
  }, [src]);
  return <canvas ref={canvas} className="hh-assist-picture" />;
}

/** a four point sparkle, the usual sign for ai, drawn on a grid */
const SPARKLE = [
  "........#........",
  "........#........",
  ".......###.......",
  ".......###.......",
  "......#####......",
  ".....#######.....",
  "...###########...",
  "#################",
  "...###########...",
  ".....#######.....",
  "......#####......",
  ".......###.......",
  ".......###.......",
  "........#........",
  "........#........",
];

function PixelSparkle() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const [s1, s2, s3] = shades(c);
    const big = (ox: number, oy: number, ink: string, shadow: string) => {
      SPARKLE.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch !== "#") return;
        g.fillStyle = shadow; g.fillRect(ox + x + 1, oy + y + 1, 1, 1);
      }));
      SPARKLE.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch !== "#") return;
        g.fillStyle = ink; g.fillRect(ox + x, oy + y, 1, 1);
      }));
    };
    const small = (ox: number, oy: number, ink: string) => {
      g.fillStyle = ink;
      [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]].forEach(([x, y]) => g.fillRect(ox + x, oy + y, 1, 1));
    };
    g.clearRect(0, 0, c.width, c.height);
    big(9, 6, s1, s3);
    small(31, 4, s2);
    small(4, 22, s2);
    small(30, 21, s1);
  }, []);
  return <canvas ref={canvas} width={36} height={28} className="hh-assist-picture is-sparkle" />;
}

/** the screen's icon, redrawn on a tiny grid so it reads as real pixels */
function PixelIcon({ icon: Glyph, name }: { icon: Icon; name: string }) {
  const source = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const svg = source.current?.querySelector("svg"), c = canvas.current;
    if (!svg || !c) return;
    const [ink, , shade] = shades(c);
    const size = 18, pad = 1;
    const markup = new XMLSerializer().serializeToString(svg).replaceAll("currentColor", "#000");
    const img = new Image();
    let alive = true;
    img.onload = () => {
      if (!alive) return;
      const g = c.getContext("2d");
      if (!g) return;
      const probe = document.createElement("canvas");
      probe.width = probe.height = size;
      const p = probe.getContext("2d");
      if (!p) return;
      p.drawImage(img, 0, 0, size, size);
      const alpha = p.getImageData(0, 0, size, size).data;
      g.clearRect(0, 0, c.width, c.height);
      const on = (x: number, y: number) => alpha[(y * size + x) * 4 + 3] > 110;
      // a hard one-pixel drop shadow, then the ink
      for (const [color, off] of [[shade, 1], [ink, 0]] as const) {
        g.fillStyle = color;
        for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (on(x, y)) g.fillRect(x + pad + off, y + pad + off, 1, 1);
      }
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    return () => { alive = false; };
  }, [Glyph, name]);

  return (
    <>
      <span ref={source} className="hh-assist-src"><Glyph weight="fill" size={96} /></span>
      <canvas ref={canvas} width={21} height={21} className="hh-assist-icon" />
    </>
  );
}

/** scattered sprite pixels, the same four shades as the screen */
const SPARKS = [
  { x: 6, y: 10, s: 3 }, { x: 14, y: 4, s: 2 }, { x: 88, y: 8, s: 4 }, { x: 94, y: 22, s: 2 },
  { x: 4, y: 82, s: 2 }, { x: 12, y: 92, s: 4 }, { x: 90, y: 86, s: 3 }, { x: 82, y: 94, s: 2 },
  { x: 26, y: 6, s: 1 }, { x: 72, y: 92, s: 1 }, { x: 96, y: 50, s: 1 }, { x: 2, y: 46, s: 1 },
];

/**
 * a readable copy of the screen, behind the handheld on wide screens.
 * the copies repeat what the device already says, so they stay out of the
 * accessibility tree; the ai assist panel is a real chat and stays in it.
 */
export default function Assist({ info, cart, touring }: { info: AssistInfo; cart: string; touring: boolean }) {
  return (
    <div className="hh-assist">
      <div className="hh-sparks" aria-hidden="true">
        {SPARKS.map((p, i) => (
          <span key={i} style={{ left: `${p.x}%`, top: `${p.y}%`, ["--n" as string]: p.s, animationDelay: `${i * -0.7}s` }} />
        ))}
      </div>

      <div className="hh-assist-col is-left">
      <section className="hh-assist-panel is-now" aria-hidden="true">
        <header className="hh-assist-bar"><span>now on screen</span><span>{cart}</span></header>
        <div className="hh-assist-body hh-assist-head">
          {info.image ? <PixelPicture key={info.image} src={info.image} /> : <PixelIcon icon={info.icon} name={info.title} />}
          <div>
            <p className="hh-assist-kicker">{info.kicker}</p>
            <h2 className="hh-assist-title">{info.title}</h2>
            {info.meta && <p className="hh-assist-meta">{info.meta}</p>}
          </div>
        </div>
      </section>

      <section className="hh-assist-panel is-read" aria-hidden="true">
        <header className="hh-assist-bar"><span>read it here</span><span>{"\u25BC"}</span></header>
        <div className="hh-assist-body">
          <p className="hh-assist-text">{info.body || "use the buttons or your keyboard. everything on the screen shows up here too, big enough to read."}</p>
        </div>
      </section>

      </div>

      <div className="hh-assist-col is-right">
      <section className="hh-assist-panel is-pic" aria-label="AI assist: ask about Ron">
        <header className="hh-assist-bar" aria-hidden="true"><span>ai assist</span><span>{"\u2726"}</span></header>
        <div className="hh-assist-chat">
          <Chat art={<PixelSparkle />} />
        </div>
      </section>

      <section className="hh-assist-panel is-how" aria-hidden="true">
        <header className="hh-assist-bar"><span>{touring ? "how to use" : "how to play"}</span><span>{"\u25B6"}</span></header>
        <ul className="hh-assist-body hh-assist-controls">
          {info.controls.map((c) => (
            <li key={c.does + c.caps.join("")}>
              <span className="hh-caps">{c.caps.map((cap) => <kbd key={cap} className={cap.length > 1 ? "is-wide" : undefined}>{cap}</kbd>)}</span>
              <span className="hh-does">
                {c.does}
                {c.keys && <small>{c.keys}</small>}
              </span>
            </li>
          ))}
        </ul>
      </section>
      </div>
    </div>
  );
}
