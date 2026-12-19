"use client";

import GameOver from "./GameOver";

import { useEffect, useImperativeHandle, useRef, useState, type Ref, type RefObject } from "react";
import type { SnakeHandle, SnakeInput } from "./Snake";
import s from "./arcade.module.css";

type Point = { x: number; y: number };
type Phase = "ready" | "playing" | "over";
type Props = { ref: Ref<SnakeHandle>; runner: boolean; held: RefObject<ReadonlySet<string>> };

const ship = ["....#....","...###...","...#.#...","#.#####.#","#########","##.#.#.##"];
const drone = ["..#####..",".##...##.","#########",".#.###.#.","#..#.#..#"];
const cat = ["#....#.","##..##.","######.","####.#.","######.","..###..","######.","..###.."];
const crate = ["########","#......#","#.#..#.#","#..##..#","#..##..#","#.#..#.#","#......#","########"];

export default function PixelGame({ ref, runner, held }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const action = useRef<(key: SnakeInput) => void>(() => {});
  useImperativeHandle(ref, () => ({ press: key => action.current(key) }), []);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const storage = runner ? "rp-roof-best" : "rp-star-best";
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem(storage)) || 0; } catch { return 0; }
  });

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const colors = [1,2,3,4].map(i => getComputedStyle(c).getPropertyValue("--s" + i).trim());
    function rect(x:number,y:number,w:number,h:number,shade=0) {
      ctx.fillStyle = colors[shade];
      ctx.fillRect(Math.round(x),Math.round(y),w,h);
    }
    function sprite(rows:string[],x:number,y:number,shade=0) {
      rows.forEach((row,j) => {
        for (let i=0;i<row.length;i++) if (row[i]==="#") rect(x+i,y+j,1,1,shade);
      });
    }

    let active = false, points = 0, time = 0;
    let height = 0, velocity = 0, distance = 0, obstacle = 150, tall = false;
    let player = 76, wave = 0, direction = 1, cooldown = 0, fireIn = 1;
    let enemies:Point[] = [], shots:Point[] = [], bombs:Point[] = [];
    function formation() {
      wave++;
      enemies = Array.from({ length:18 },(_,i)=>({x:19+(i%6)*22,y:6+Math.floor(i/6)*12}));
      bombs = [];
      shots = [];
      fireIn = 1;
    }
    function reset() {
      points = time = height = velocity = distance = wave = cooldown = 0;
      player = 76;
      direction = 1;
      obstacle = 150;
      tall = false;
      formation();
      setScore(0);
    }
    function end() {
      active = false;
      setPhase("over");
      setBest(previous => {
        const record = Math.max(previous,points);
        try { localStorage.setItem(storage,String(record)); } catch {}
        return record;
      });
    }
    function fire() {
      if (cooldown > 0) return;
      shots.push({x:player+4,y:94});
      cooldown = .19;
    }
    function move(dx:number) { player = Math.max(0,Math.min(151,player+dx)); }
    action.current = key => {
      if (!active) {
        if (key!=="a" && !(runner && key==="up")) return;
        reset();
        active = true;
        setPhase("playing");
      }
      if (runner) {
        if ((key==="a" || key==="up") && !height) velocity = 122;
      } else if (key==="a") fire();
      else if (key==="left" || key==="right") move(key==="left" ? -4 : 4);
    };

    function run(dt:number) {
      const dx = dt * Math.min(118,65 + time*1.4);
      distance += dx;
      obstacle -= dx;
      velocity -= 300*dt;
      height = Math.max(0,height + velocity*dt);
      if (!height) velocity = 0;
      if (obstacle < 32 && obstacle+8 > 26 && height < (tall ? 14 : 7)) end();
      if (obstacle < -8) {
        obstacle = 160 + Math.random()*34;
        tall = Math.random() < .4;
        setScore(++points);
      }
    }
    function fly(dt:number) {
      move(90*dt*(Number(held.current.has("right"))-Number(held.current.has("left"))));
      cooldown -= dt;
      if (held.current.has("a")) fire();
      const dx = direction * dt * Math.min(62,13 + wave*3 + (18-enemies.length)*1.2);
      if (enemies.some(e => e.x+dx<1 || e.x+dx>150)) {
        direction *= -1;
        enemies.forEach(e => e.y+=5);
      } else enemies.forEach(e => e.x+=dx);
      fireIn -= dt;
      if (fireIn <= 0) {
        const source = enemies[Math.floor(Math.random()*enemies.length)];
        bombs.push({x:source.x+4,y:source.y+5});
        fireIn = Math.max(.38,1-wave*.06);
      }
      shots = shots.filter(b => {
        b.y -= dt*145;
        const index = enemies.findIndex(e => b.x>=e.x-1 && b.x<=e.x+9 && b.y<=e.y+5 && b.y+4>=e.y);
        if (index<0) return b.y > -4;
        enemies.splice(index,1);
        setScore(++points);
        return false;
      });
      bombs.forEach(b => b.y+=dt*Math.min(95,43+wave*4));
      bombs = bombs.filter(b=>b.y<108);
      if (bombs.some(b=>b.y>=94 && b.y<=103 && b.x>=player && b.x<=player+8) ||
          enemies.some(e=>e.y>=93)) end();
      if (!enemies.length) formation();
    }
    function draw() {
      rect(0,0,160,108,3);
      if (runner) {
        rect(121,14,17,13,2);
        rect(123,12,13,17,2);
        for (let i=0;i<15;i++) {
          const x=i*13-Math.floor(distance*.23)%13;
          const top=52+Math.floor(12*Math.sin((i+Math.floor(distance*.23/13))*8));
          rect(x,top,12,97-top,2);
          for(let y=top+4;y<90;y+=7) rect(x+3,y,3,3,3);
        }
        rect(0,94,160,14);
        for(let i=0;i<18;i++) rect(i*10-distance%10,98,7,2,2);
        const y=84-height;
        sprite(cat,25,y);
        const stride = height ? 2 : Math.floor(distance/5)%2*3;
        rect(26+stride,y+8,2,2);
        rect(30-stride,y+8,2,2);
        rect(21,y+5,5,2,1);
        sprite(crate,obstacle,86);
        if(tall) sprite(crate,obstacle,78);
      } else {
        for(let i=0;i<42;i++) rect(i*47%160,(i*17+time*9)%108,1,1,1);
        enemies.forEach(e => sprite(drone,e.x,e.y));
        shots.forEach(b => rect(b.x,b.y,1,4));
        bombs.forEach(b => rect(b.x,b.y,2,3,1));
        sprite(ship,player,97);
        rect(player+3,104,3,2+Math.floor(time*14)%2,1);
      }
    }
    reset();
    let last = performance.now(), id = 0;
    function loop(now:number) {
      const dt = Math.min((now-last)/1000,1/30);
      last = now;
      if (active) {
        time += dt;
        if (runner) run(dt); else fly(dt);
      }
      draw();
      id = requestAnimationFrame(loop);
    }
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [held, runner, storage]);

  return <div className="hh-snake">
    <p className="hh-snake-score"><span>score {score}</span><span>best {best}</span></p>
    <div className="hh-snake-board">
      <canvas ref={canvas} width={160} height={108} className={s.pixels} aria-label={runner ? "Jump over crates" : "Shoot drones and dodge bombs"} />
      {phase !== "playing" && <p className="hh-snake-banner" aria-live="polite">
        {phase === "over" ? <GameOver /> : runner ? "Jump crates" : "Clear waves"}
        <span>J or tap A</span>
      </p>}
    </div>
  </div>;
}
