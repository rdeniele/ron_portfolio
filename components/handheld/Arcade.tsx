"use client";

import { useEffect, useRef, useState } from "react";
import Body3D from "./Body3D";
import Snake, { type SnakeHandle, type SnakeInput } from "./Snake";
import PixelGame from "./PixelGame";
import "./handheld.css";
import s from "./arcade.module.css";

const games = [
  { name: "Snake", hint: "D-pad to steer" },
  { name: "Star Patrol", hint: "← → move · A fires" },
  { name: "Roof Run", hint: "A or ↑ to jump" },
];
type Key = SnakeInput | "b" | "start" | "select";
const keys: Record<string, Key> = {
  ArrowUp:"up", ArrowDown:"down", ArrowLeft:"left", ArrowRight:"right",
  w:"up", a:"left", s:"down", d:"right", j:"a", k:"b", u:"start", i:"select",
};

export default function Arcade() {
  const stage = useRef<HTMLDivElement>(null);
  const game = useRef<SnakeHandle>(null);
  const held = useRef(new Set<Key>());
  const [pick, setPick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const current = games[pick];

  function press(key: Key) {
    if (key === "b" || key === "select") {
      held.current.clear();
      if (!playing && key === "select") setPick(i => (i + 1) % games.length);
      setPlaying(false);
    } else if (playing) {
      game.current?.press(key === "start" ? "a" : key);
    } else if (key === "a" || key === "start") {
      setPlaying(true);
    } else {
      const delta = key === "left" || key === "up" ? -1 : 1;
      setPick(i => (i + delta + games.length) % games.length);
    }
  }

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    function down(event: KeyboardEvent) {
      const key = keys[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (!key || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      if (!event.repeat) {
        held.current.add(key);
        press(key);
      }
    }
    function up(event: KeyboardEvent) { held.current.delete(keys[event.key.length === 1 ? event.key.toLowerCase() : event.key]); }
    function clear() { held.current.clear(); }
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  });

  function pad(key: Key, label: string, style: string) {
    return <button className={style} aria-label={label}
      onPointerDown={e => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        held.current.add(key);
        press(key);
      }}
      onLostPointerCapture={() => held.current.delete(key)}
      onClick={e => { if (!e.detail) press(key); }}
    />;
  }

  return <>
    <div className={"hh-room " + s.room} data-zoomed={playing ? "on" : "off"}>
      <Body3D stageRef={stage} zoomed={playing} zoomStyle={{}} reduced={reduced} cart="arcade" label={current.name}>
        <div className="hh-device">
          <div className="hh-top" aria-hidden="true"><span className="hh-top-label">◀ off ● on ▶</span></div>
          <div className="hh-bezel">
            <p className="hh-bezel-label"><span />pocket arcade<span /></p>
            <div className="hh-bezel-row">
              <div className="hh-led" aria-hidden="true"><span className="hh-led-dot" />power</div>
              <div className="hh-screen">
                <div className="hh-screen-inner">
                  <div className="hh-screen-head"><span>{playing ? current.name : "Choose game"}</span><span>0{pick+1}</span></div>
                  <div className="hh-screen-body">
                    {!playing ? <div className={s.menu}>
                      {games.map(({ name }, i) => <button key={name} aria-pressed={i === pick}
                        onFocus={() => setPick(i)}
                        onClick={() => { setPick(i); setPlaying(true); }}>
                        {i === pick ? "▶ " : ""}{name}
                      </button>)}
                    </div> : pick === 0 ? <Snake ref={game} prompt="J or tap A" /> :
                      <PixelGame ref={game} runner={pick === 2} held={held} />}
                  </div>
                  <div className="hh-screen-foot">{playing ? current.hint : "↑ ↓ pick · J or tap A"}</div>
                </div>
              </div>
            </div>
          </div>
          <p className="hh-brand"><span>Ron Paragoso</span> <em>arcade</em></p>
          <div className="hh-controls">
            <div className="hh-dpad" role="group" aria-label="Direction pad">
              {pad("up","Up","hh-dpad-up")}{pad("left","Left","hh-dpad-left")}
              <span className="hh-dpad-mid" />
              {pad("right","Right","hh-dpad-right")}{pad("down","Down","hh-dpad-down")}
            </div>
            <div className="hh-ab">
              <div className="hh-ab-key">{pad("b","B, back","hh-round")}<span>b</span></div>
              <div className="hh-ab-key">{pad("a","A, action","hh-round")}<span>a</span></div>
            </div>
          </div>
          <div className="hh-meta-keys">
            <div className="hh-pill-key">{pad("select","Select","hh-pill")}<span>select</span></div>
            <div className="hh-pill-key">{pad("start","Start","hh-pill")}<span>start</span></div>
          </div>
          <div className="hh-speaker" aria-hidden="true">{Array.from({length:6},(_,i)=><span key={i}/>)}</div>
          <span className="hh-sheen" />
        </div>
      </Body3D>
    </div>
    <aside className={s.guide} aria-label="Game controls">
      <strong>{playing ? current.name : "Pocket arcade"}</strong>
      <span>{playing ? ["Collect food. Avoid walls and your tail.", "Dodge bombs. Hold J or the A button to fire.", "Jump over crates with J or the A button."][pick] : "Tap a game or choose with W and S, then press J."}</span>
      <div className={s.keys}>
        <span><kbd>WASD</kbd> Move</span>
        <span><kbd>J</kbd> A · Action</span>
        <span><kbd>K</kbd> B · Back</span>
        <span><kbd>U</kbd> Start</span>
        <span><kbd>I</kbd> Select</span>
      </div>
      {playing && <button onClick={() => press("b")}>← Games</button>}
    </aside>
  </>;
}
