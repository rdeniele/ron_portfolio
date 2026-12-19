"use client";

import GameOver from "./GameOver";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

export type SnakeInput = "up" | "down" | "left" | "right" | "a";
export type SnakeHandle = { press: (button: SnakeInput) => void };

type Cell = { x: number; y: number };
type Phase = "ready" | "playing" | "over";

const COLS = 16;
const BEST_KEY = "hh-snake-best";
const dirs: Record<Exclude<SnakeInput, "a">, Cell> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

/** snake on the screen's own four shades; the handheld feeds it button presses */
export default function Snake({ ref, prompt = "press a" }: { ref: Ref<SnakeHandle>; prompt?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  // only mounts after the player picks it, never on the server
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
  });

  const game = useRef({
    rows: 12,
    snake: [] as Cell[],
    dir: dirs.right,
    queue: [] as Cell[],
    food: { x: 0, y: 0 } as Cell,
    phase: "ready" as Phase,
    score: 0,
  });

  const placeFood = () => {
    const g = game.current;
    const free: Cell[] = [];
    for (let y = 0; y < g.rows; y++) for (let x = 0; x < COLS; x++) {
      if (!g.snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
    }
    g.food = free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 };
  };

  const reset = () => {
    const g = game.current;
    const y = Math.floor(g.rows / 2);
    g.snake = [{ x: 5, y }, { x: 4, y }, { x: 3, y }];
    g.dir = dirs.right;
    g.queue = [];
    g.score = 0;
    setScore(0);
    placeFood();
  };

  const setPhaseBoth = (p: Phase) => { game.current.phase = p; setPhase(p); };

  useImperativeHandle(ref, () => ({
    press(button) {
      const g = game.current;
      if (button === "a") {
        if (g.phase !== "playing") { reset(); setPhaseBoth("playing"); }
        return;
      }
      const next = dirs[button];
      const last = g.queue[g.queue.length - 1] ?? g.dir;
      if (next.x === -last.x && next.y === -last.y) return; // no reversing into yourself
      if (next.x === last.x && next.y === last.y) return;
      if (g.queue.length < 3) g.queue.push(next);
      if (g.phase === "ready") setPhaseBoth("playing");
    },
  }));

  /* sizing: square cells, as many rows as the screen body fits */
  useEffect(() => {
    const el = box.current, c = canvas.current;
    if (!el || !c) return;
    const fit = () => {
      // inner box minus the board padding and the canvas border on both sides
      const cs = getComputedStyle(el);
      const border = parseFloat(getComputedStyle(c).borderLeftWidth) * 2 || 0;
      const w = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - border;
      const h = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - border;
      const cell = Math.max(4, Math.floor(w / COLS));
      const rows = Math.max(8, Math.floor(h / cell));
      const dpr = window.devicePixelRatio || 1;
      c.width = COLS * cell * dpr;
      c.height = rows * cell * dpr;
      c.style.width = `${COLS * cell}px`;
      c.style.height = `${rows * cell}px`;
      c.dataset.cell = String(cell * dpr);
      if (rows !== game.current.rows || game.current.snake.length === 0) {
        game.current.rows = rows;
        reset();
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
    // reset reads refs only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* the loop: fixed steps, drawn every frame */
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    let raf = 0, last = performance.now(), acc = 0;

    const shade = (n: number) => getComputedStyle(c).getPropertyValue(`--s${n}`).trim() || "#000";

    const step = () => {
      const g = game.current;
      if (g.queue.length) g.dir = g.queue.shift()!;
      const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };
      const hitWall = head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= g.rows;
      const hitSelf = g.snake.slice(0, -1).some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        setPhaseBoth("over");
        setBest((b) => {
          const nb = Math.max(b, g.score);
          try { localStorage.setItem(BEST_KEY, String(nb)); } catch {}
          return nb;
        });
        return;
      }
      g.snake.unshift(head);
      if (head.x === g.food.x && head.y === g.food.y) {
        g.score += 1;
        setScore(g.score);
        placeFood();
      } else {
        g.snake.pop();
      }
    };

    const draw = () => {
      const g = game.current;
      const cell = Number(c.dataset.cell) || 10;
      ctx.fillStyle = shade(4);
      ctx.fillRect(0, 0, c.width, c.height);
      // faint grid
      ctx.fillStyle = shade(3);
      for (let y = 0; y < g.rows; y++) for (let x = 0; x < COLS; x++) {
        if ((x + y) % 2 === 0) ctx.fillRect(x * cell, y * cell, cell, cell);
      }
      ctx.globalAlpha = 1;
      // food: a hollow block
      ctx.fillStyle = shade(1);
      const f = g.food, p = Math.max(1, Math.round(cell * 0.18));
      ctx.fillRect(f.x * cell + p, f.y * cell + p, cell - p * 2, cell - p * 2);
      ctx.fillStyle = shade(4);
      ctx.fillRect(f.x * cell + p * 2, f.y * cell + p * 2, cell - p * 4, cell - p * 4);
      // snake
      g.snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? shade(1) : shade(2);
        const inset = Math.max(1, Math.round(cell * 0.08));
        ctx.fillRect(s.x * cell + inset, s.y * cell + inset, cell - inset * 2, cell - inset * 2);
      });
    };

    const loop = (now: number) => {
      const g = game.current;
      const speed = Math.max(70, 150 - g.score * 4);
      acc = Math.min(acc + (now - last), speed * 2); // a stalled tab never fast-forwards into a wall
      last = now;
      if (g.phase === "playing") {
        while (acc >= speed && game.current.phase === "playing") { acc -= speed; step(); }
      } else {
        acc = 0;
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="hh-snake">
      <p className="hh-snake-score"><span>score {score}</span><span>best {best}</span></p>
      <div className="hh-snake-board" ref={box}>
        <canvas ref={canvas} role="img" aria-label={`Snake game, score ${score}`} />
        {phase !== "playing" && (
          <p className="hh-snake-banner" aria-live="polite">
            {phase === "over" ? <GameOver /> : <>snake</>}
            <span>{prompt}</span>
          </p>
        )}
      </div>
    </div>
  );
}
