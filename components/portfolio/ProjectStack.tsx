"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import d from "./developer.module.css";

export default function ProjectStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const jump = useRef<(index: number) => void>(() => {});
  const [current, setCurrent] = useState(0);
  const count = Children.count(children);

  useEffect(() => {
    const deck = ref.current!;
    const runway = track.current!;
    const stage = deck.parentElement!;
    const slides = Array.from(deck.children) as HTMLElement[];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, pin = 0, step = 0, width = 0, inset = 0;
    let stacked = false;
    let active = -1;

    function paint() {
      frame = 0;
      const last = slides.length - 1;
      const position = stacked
        ? (pin - runway.getBoundingClientRect().top) / step
        : deck.scrollLeft / slides[1].offsetLeft;
      const progress = Math.min(last, Math.max(0, position));
      const index = Math.round(progress);
      if (active !== index) {
        active = index;
        setCurrent(index);
        slides.forEach((slide, i) => { slide.inert = stacked && i !== index; });
      }
      if (!stacked) return;
      const base = Math.floor(progress);
      // Hold at each project, then ease the incoming card across the stack.
      const t = Math.min(1, Math.max(0, (progress - base - .16) / .68));
      const cursor = base + t * t * (3 - 2 * t);
      const origin = inset * Math.min(1, cursor);
      slides.forEach((slide, i) => {
        const depth = cursor - i;
        // The newest pair overlaps by 75%. Older cards compress to visible spines.
        const offset = depth < 0 ? -depth * (width + 20)
          : -width * (.25 * Math.min(1, depth) + .027 * Math.max(0, depth - 1));
        const scale = 1 - .045 * Math.max(0, depth);
        slide.style.transform = `translateX(${origin + offset}px) scaleY(${scale})`;
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function measure() {
      const header = parseFloat(getComputedStyle(deck).scrollMarginTop);
      runway.toggleAttribute("data-stack", !reduced.matches);
      const room = window.innerHeight - header - stage.offsetHeight;
      stacked = !reduced.matches && room >= 12;
      runway.toggleAttribute("data-stack", stacked);
      active = -1;
      if (stacked) {
        width = slides[0].offsetWidth;
        inset = deck.clientWidth - width;
        pin = header + Math.min(80, room / 2);
        step = Math.max(360, Math.min(window.innerHeight * .72, 720));
        runway.style.setProperty("--pin", pin + "px");
        runway.style.setProperty("--travel", step * (slides.length - 1) + "px");
      } else {
        slides.forEach(slide => { slide.style.removeProperty("transform"); });
      }
      schedule();
    }

    jump.current = index => {
      if (!slides[index]) return;
      if (stacked) {
        window.scrollBy({top: runway.getBoundingClientRect().top - pin + index * step, behavior:"smooth"});
      } else {
        deck.scrollTo({left:slides[index].offsetLeft, behavior: reduced.matches ? "instant" : "smooth"});
      }
    };
    let startX = 0, startY = 0;
    function start(e: TouchEvent) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }
    function end(e: TouchEvent) {
      if (!stacked || e.touches.length) return;
      const dx = startX - e.changedTouches[0].clientX;
      const dy = startY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) jump.current(active + Math.sign(dx));
    }

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    measure();
    deck.addEventListener("touchstart", start, { passive: true });
    deck.addEventListener("touchend", end, { passive: true });
    deck.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      deck.removeEventListener("touchstart", start);
      deck.removeEventListener("touchend", end);
      deck.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return <div ref={track} className={d.runway}><div className={d.stage}>
    <div className={d.projectHeading}>
      <h2 id="selected-projects">Selected projects<span>.</span></h2>
      <div>
        <span aria-live="polite" aria-atomic="true">{current + 1} / {count}</span>
        <button aria-controls="projects" aria-label="Previous project" aria-disabled={current === 0} onClick={() => jump.current(current - 1)}><ArrowLeft /></button>
        <button aria-controls="projects" aria-label="Next project" aria-disabled={current === count - 1} onClick={() => jump.current(current + 1)}><ArrowRight /></button>
      </div>
    </div>
    <div ref={ref} id="projects" className={d.projects} role="region" aria-roledescription="carousel" aria-labelledby="selected-projects" tabIndex={0}
      onKeyDown={event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          jump.current(current + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      {Children.map(children, child => <div onFocus={event => {
        if (!track.current?.hasAttribute("data-stack") && event.target.matches(":focus-visible") && !event.target.closest("dialog")) {
          ref.current?.scrollTo({left: event.currentTarget.offsetLeft, behavior: "instant"});
        }
      }}>{child}</div>)}
    </div>
  </div></div>;
}
