"use client";

import { useEffect, useRef, type ReactNode } from "react";
import s from "./portfolio.module.css";

// Keep native page scrolling, including touch, keyboard, and history restoration.
export default function Reel({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const track = el.querySelector<HTMLElement>("." + s.track)!;
    const frame = track.parentElement!;
    const hero = el.querySelector<HTMLElement>("." + s.hero)!;
    const stack = el.querySelector<HTMLElement>("." + s.stack)!;
    const enabled = matchMedia("(min-width: 901px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;
    function update() {
      if (!enabled.matches) return;
      const y = Math.max(0, -el.getBoundingClientRect().top + parseFloat(getComputedStyle(frame).top));
      track.style.transform = `translate3d(${-Math.min(distance, y * .8)}px,0,0)`;
      stack.style.transform = `translate3d(0,${-Math.max(0, y - distance / .8)}px,0)`;
    }
    function measure() {
      if (!enabled.matches) {
        el.style.removeProperty("--travel");
        el.style.removeProperty("height");
        track.style.transform = stack.style.transform = "";
        return;
      }
      distance = hero.offsetWidth;
      el.style.setProperty("--travel", distance / .8 + "px");
      el.style.height = Math.max(track.offsetHeight, stack.offsetHeight) + distance / .8 + "px";
      update();
    }
    function reveal(e: FocusEvent) {
      if (!enabled.matches || !(e.target instanceof HTMLElement) || !e.target.matches(":focus-visible") || e.target.closest("dialog")) return;
      const target = e.target.closest("article") ?? e.target;
      const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(frame).top);
      const offset = stack.contains(target) ? Math.min(target.offsetTop, Math.max(0,stack.offsetHeight - track.offsetHeight)) : 0;
      window.scrollTo({top: top + distance / .8 + offset, behavior: "instant"});
    }
    const observer = new ResizeObserver(measure);
    observer.observe(stack);
    observer.observe(hero);
    enabled.addEventListener("change", measure);
    window.addEventListener("scroll", update, { passive: true });
    el.addEventListener("focusin", reveal);
    measure();
    return () => {
      observer.disconnect();
      enabled.removeEventListener("change", measure);
      window.removeEventListener("scroll", update);
      el.removeEventListener("focusin", reveal);
    };
  }, []);
  return <div className={s.stage} ref={root}>
    <div className={s.workAnchor} id="work" />
    <div className={s.aboutAnchor} id="about" />
    <div className={s.window}><div className={s.track}>{children}</div></div>
  </div>;
}
