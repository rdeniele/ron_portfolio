"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from "react";

/** resting angle in degrees: seen a little from above and from the right */
const REST = { x: -10, y: -16 };
const LAYERS = 12;

type Props = {
  children: ReactNode;
  cart: string;
  /** the label on the cartridge's face, seen when it slides out between tour sections */
  label: string;
  zoomed: boolean;
  zoomStyle: CSSProperties;
  reduced: boolean;
  /** the stage is what zoom measures and transforms */
  stageRef: RefObject<HTMLDivElement | null>;
};

type Spin = {
  x: number; y: number; vx: number; vy: number; tx: number; ty: number;
  hover: { x: number; y: number };
  drag: null | { id: number; px: number; py: number; x: number; y: number };
  frame: number;
  zoomed: boolean;
  reduced: boolean;
  el: HTMLDivElement | null;
};

const spin = (): Spin => ({
  x: REST.x, y: REST.y, vx: 0, vy: 0, tx: REST.x, ty: REST.y,
  hover: { x: 0, y: 0 }, drag: null, frame: 0, zoomed: false, reduced: false, el: null,
});

function paint(st: Spin) {
  if (!st.el) return;
  st.el.style.transform = `rotateX(${st.x.toFixed(2)}deg) rotateY(${st.y.toFixed(2)}deg)`;
  st.el.style.setProperty("--sheen", st.y.toFixed(1));
}

function aim(st: Spin) {
  if (st.drag) return;
  if (st.zoomed) { st.tx = 0; st.ty = 0; return; }
  const hx = st.reduced ? 0 : st.hover.x, hy = st.reduced ? 0 : st.hover.y;
  // settle on the nearest full turn, so a spin never unwinds backwards
  const turns = Math.round((st.y - REST.y) / 360) * 360;
  st.tx = REST.x - hy * 5;
  st.ty = REST.y + turns + hx * 7;
}

function step(st: Spin) {
  st.frame = 0;
  if (st.reduced && !st.drag) { st.x = st.tx; st.y = st.ty; st.vx = st.vy = 0; paint(st); return; }
  st.vx = (st.vx + (st.tx - st.x) * 0.07) * 0.8;
  st.vy = (st.vy + (st.ty - st.y) * 0.07) * 0.8;
  st.x += st.vx;
  st.y += st.vy;
  const still = Math.abs(st.tx - st.x) < 0.02 && Math.abs(st.ty - st.y) < 0.02 && Math.abs(st.vx) + Math.abs(st.vy) < 0.02;
  if (still) {
    st.x = st.tx;
    // fold whole turns away once settled
    const wrap = Math.round((st.y - REST.y) / 360) * 360;
    st.y -= wrap; st.ty -= wrap;
  }
  paint(st);
  if (!still) run(st);
}

function run(st: Spin) {
  if (!st.frame) st.frame = requestAnimationFrame(() => step(st));
}

function kick(st: Spin) {
  aim(st);
  run(st);
}

/**
 * the handheld's body in css 3d. the front face (children) stays a normal,
 * flat, interactive page at z = 0; walls, corners, the back and the cartridge
 * are built behind it. drag the shell to turn it, let go and it settles back.
 */
export default function Body3D({ children, cart, label, zoomed, zoomStyle, reduced, stageRef }: Props) {
  const body = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const s = useRef<Spin>(spin());

  useEffect(() => {
    const st = s.current;
    st.el = body.current;
    paint(st);
    return () => { cancelAnimationFrame(st.frame); st.frame = 0; };
  }, []);

  useEffect(() => {
    s.current.zoomed = zoomed;
    s.current.reduced = reduced;
    kick(s.current);
  }, [zoomed, reduced]);

  // a gentle lean toward the pointer, for mice and trackpads only
  useEffect(() => {
    const st = s.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onMove = (e: globalThis.PointerEvent) => {
      if (!fine.matches || e.pointerType !== "mouse") return;
      st.hover = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
      kick(st);
    };
    const onLeave = () => { st.hover = { x: 0, y: 0 }; kick(st); };
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoomed || e.button !== 0) return;
    // buttons, links and the screen keep their own clicks and scrolling
    if ((e.target as HTMLElement).closest("button, a, iframe, .hh-screen")) return;
    const st = s.current;
    st.drag = { id: e.pointerId, px: e.clientX, py: e.clientY, x: st.x, y: st.y };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current, d = st.drag;
    if (!d || d.id !== e.pointerId) return;
    st.tx = Math.max(-60, Math.min(60, d.x - (e.clientY - d.py) * 0.35));
    st.ty = d.y + (e.clientX - d.px) * 0.45;
    run(st);
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.drag || st.drag.id !== e.pointerId) return;
    st.drag = null;
    setDragging(false);
    kick(st);
  };

  return (
    <div
      className={`hh-stage${dragging ? " is-dragging" : ""}`}
      ref={stageRef}
      style={zoomed ? zoomStyle : undefined}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div className="hh-floor" aria-hidden="true" />
      <div className="hh-body" ref={body}>
        <div className="hh-shell3d" aria-hidden="true">
          <div className="hh-back">
            <span className="hh-back-slot" />
            <span className="hh-back-label">
              <b>pocket portfolio</b>
              <span>ron paragoso</span>
              <span>model rp01</span>
              <span>made in the philippines</span>
            </span>
            <span className="hh-back-door"><i /><i /><i /><i /><i /></span>
          </div>
          {Array.from({ length: LAYERS }, (_, i) => (
            <span key={i} className="hh-layer" style={{ "--i": (i + 1) / (LAYERS + 1) } as CSSProperties} />
          ))}
          <span className="hh-wall is-top" />
          <span className="hh-wall is-left" />
          <span className="hh-wall is-right" />
          <span className="hh-wall is-bottom" />
          <div className="hh-cart3d">
            <span className="is-front"><b className="hh-cart3d-label"><small>{cart} cart</small>{label}</b></span>
            <span className="is-top" />
            <span className="is-left" />
            <span className="is-right" />
            <span className="is-back"><b>{cart} cart</b></span>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
