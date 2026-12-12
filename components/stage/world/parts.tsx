"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/*
 * Small building blocks for the hand-built three.js scenes. Everything faces
 * +Z (toward the viewer); y is up; units are meters.
 */

export type V3 = [number, number, number];

/** a standard material, one line */
export function Mat({
  c,
  r = 0.6,
  m = 0,
  e,
  ei = 1,
}: {
  c: string;
  r?: number;
  m?: number;
  e?: string;
  ei?: number;
}) {
  return (
    <meshStandardMaterial
      color={c}
      roughness={r}
      metalness={m}
      emissive={e ?? "#000000"}
      emissiveIntensity={e ? ei : 0}
      toneMapped={!e}
    />
  );
}

/** rotation about Y that turns a +Z front from `from` toward `to` */
export function faceYaw(from: [number, number], to: [number, number]) {
  return Math.atan2(to[0] - from[0], to[1] - from[1]);
}

/** a cylinder spanning two points: legs, rods, glasses arms */
export function Stick({ a, b, r, color, rough = 0.5, metal = 0 }: { a: V3; b: V3; r: number; color: string; rough?: number; metal?: number }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const d = vb.clone().sub(va);
    return {
      pos: va.clone().add(vb).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()),
      len: d.length(),
    };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 16]} />
      <Mat c={color} r={rough} m={metal} />
    </mesh>
  );
}

/** a glowing screen showing an image from /public */
export function Screen({ src, w, h, position, rotation }: { src: string; w: number; h: number; position?: V3; rotation?: V3 }) {
  const tex = useTexture(encodeURI(src), (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
  });
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/** a screen painted on a 2D canvas */
export function CanvasScreen({ draw, w, h, px = [512, 320], position, rotation, lit = true }: {
  draw: (g: CanvasRenderingContext2D, w: number, h: number) => void;
  w: number;
  h: number;
  px?: [number, number];
  position?: V3;
  rotation?: V3;
  lit?: boolean;
}) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    [c.width, c.height] = px;
    draw(c.getContext("2d")!, px[0], px[1]);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [draw, px]);
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[w, h]} />
      {lit ? <meshBasicMaterial map={tex} toneMapped={false} /> : <meshStandardMaterial map={tex} roughness={0.8} />}
    </mesh>
  );
}

/** seeded random so the scene looks the same on every visit */
export function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ------------------------------------------------------- painted textures */

export function drawCode(g: CanvasRenderingContext2D, w: number, h: number) {
  const r = rng(7);
  g.fillStyle = "#0f1422";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#1a2133";
  g.fillRect(0, 0, w, 22);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(15 + i * 16, 11, 5, 0, Math.PI * 2);
    g.fill();
  });
  g.fillStyle = "#131a2a";
  g.fillRect(0, 22, 34, h);
  const pal = ["#7aa2ff", "#c792ea", "#89ddff", "#f2b05e", "#c3e88d", "#e6e8ee"];
  let indent = 0;
  for (let y = 34; y < h - 10; y += 14) {
    g.fillStyle = "#3a4560";
    g.fillRect(10, y + 2, 14, 4);
    let x = 46 + indent * 18;
    const n = 1 + Math.floor(r() * 4);
    for (let i = 0; i < n && x < w - 40; i++) {
      const ww = 18 + r() * 62;
      g.fillStyle = pal[Math.floor(r() * pal.length)];
      g.fillRect(x, y, ww, 7);
      x += ww + 8;
    }
    indent = Math.max(0, Math.min(4, indent + [-1, 0, 0, 1][Math.floor(r() * 4)]));
  }
}

export function drawTimeline(g: CanvasRenderingContext2D, w: number, h: number) {
  const r = rng(3);
  g.fillStyle = "#121212";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#555";
  for (let t = 0; t < w; t += 32) g.fillRect(t, 12, 1, 6);
  const tracks: [string, number][] = [["#ff4a2b", 30], ["#e9e2d0", 74], ["#5b8cff", 118], ["#3ddc97", 162]];
  for (const [c, y] of tracks) {
    g.fillStyle = "#191919";
    g.fillRect(0, y - 4, w, 38);
    let x = r() * 30;
    while (x < w) {
      const ww = 40 + r() * 80;
      g.fillStyle = c;
      g.fillRect(x, y, ww, 30);
      g.fillStyle = "#0b0b0b";
      g.fillRect(x, y, 3, 30);
      x += ww + 2 + r() * 14;
    }
  }
  g.fillStyle = "#3ddc97";
  for (let x = 0; x < w; x += 3) {
    const hh = Math.abs(Math.sin(x * 0.05) * Math.sin(x * 0.013)) * 40 + r() * 8;
    g.fillRect(x, 260 - hh / 2, 2, hh);
  }
  g.fillStyle = "#ff4a2b";
  g.fillRect(300, 0, 2, h);
  g.fillRect(295, 0, 12, 10);
}
