import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rng } from "./parts";

/*
 * Ron's head, sculpted in code. A dense sphere is pushed into a face: a taller
 * skull, a tapered jaw with a forward chin, eye sockets, a brow ridge, cheek
 * bones and a soft muzzle. Units match the rest of the scene (meters); the head
 * is centred on HEAD.center inside the head group.
 */

export const HEAD = {
  r: 0.27,
  sx: 0.92,
  sy: 1.12,
  sz: 1.0,
  center: 0.3,
} as const;

type Bump = { at: [number, number, number]; w: number; h: number; wx?: number };

const BUMPS: Bump[] = [
  // eye sockets
  { at: [0.36, 0.08, 0.93], w: 0.22, h: -0.07 },
  { at: [-0.36, 0.08, 0.93], w: 0.22, h: -0.07 },
  // brow ridge
  { at: [0.33, 0.29, 0.92], w: 0.17, h: 0.035, wx: 1.6 },
  { at: [-0.33, 0.29, 0.92], w: 0.17, h: 0.035, wx: 1.6 },
  // cheek bones
  { at: [0.55, -0.14, 0.78], w: 0.28, h: 0.06 },
  { at: [-0.55, -0.14, 0.78], w: 0.28, h: 0.06 },
  // muzzle around the mouth
  { at: [0, -0.38, 0.92], w: 0.3, h: 0.05 },
  // a little chin
  { at: [0, -0.8, 0.55], w: 0.26, h: 0.03 },
];

const smooth = (a: number, b: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function sculptHead() {
  let g: THREE.BufferGeometry = new THREE.SphereGeometry(1, 128, 96);
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  g = mergeVertices(g);
  const pos = g.getAttribute("position") as THREE.BufferAttribute;
  const p = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    const n = p.clone();
    let { x, y, z } = p;

    // jaw tapers toward the chin, the chin comes forward
    const jaw = smooth(0.1, -1, y);
    x *= 1 - 0.14 * jaw;
    if (z > 0) z += 0.05 * jaw * z;
    // a rounder, flatter chin instead of a point
    if (y < -0.62) y = -0.62 + (y + 0.62) * 0.55;
    // fuller back of the skull, a flatter crown
    if (z < 0) z *= 1.07;
    if (y > 0.6) y -= (y - 0.6) * 0.18;

    let push = 0;
    for (const b of BUMPS) {
      const dx = (n.x - b.at[0]) / (b.wx ?? 1);
      const d2 = dx * dx + (n.y - b.at[1]) ** 2 + (n.z - b.at[2]) ** 2;
      push += b.h * Math.exp(-d2 / (b.w * b.w));
    }
    x += n.x * push;
    y += n.y * push;
    z += n.z * push;

    pos.setXYZ(i, x * HEAD.sx * HEAD.r, y * HEAD.sy * HEAD.r + HEAD.center, z * HEAD.sz * HEAD.r);
  }
  g.computeVertexNormals();
  return g;
}

/** the hair cap's tilt: its front edge sits at the hairline, the back at the nape */
export const CAP = { theta: 1.51, tilt: 0.585 } as const;

export type Clump = { pos: THREE.Vector3; quat: THREE.Quaternion; len: number; rad: number };

/** messy clumps of black hair, mostly falling forward over the forehead */
export function hairClumps(count = 150, seed = 7): Clump[] {
  const r = rng(seed);
  const axis = new THREE.Vector3(0, Math.cos(CAP.tilt), -Math.sin(CAP.tilt));
  const up = new THREE.Vector3(0, 1, 0);
  const out: Clump[] = [];
  let guard = 0;
  while (out.length < count && guard++ < count * 40) {
    const d = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
    if (d.lengthSq() > 1 || d.lengthSq() < 0.01) continue;
    d.normalize();
    if (d.dot(axis) < 0.22) continue;

    const surf = new THREE.Vector3(
      d.x * HEAD.r * HEAD.sx * 1.04,
      d.y * HEAD.r * HEAD.sy * 1.02 + HEAD.center,
      d.z * HEAD.r * HEAD.sz * 1.06,
    );
    const front = THREE.MathUtils.clamp(d.z, 0, 1);
    const flow = new THREE.Vector3(0, -0.25, 1).multiplyScalar(0.25 + front * 0.9);
    if (d.z < 0) flow.add(new THREE.Vector3(0, -0.7, -0.5).multiplyScalar(-d.z));
    const dir = d
      .clone()
      .multiplyScalar(0.42)
      .add(flow.multiplyScalar(1.3))
      .add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.35))
      .normalize();

    const len = 0.09 + r() * 0.07 + front * 0.04;
    const rad = 0.048 + r() * 0.024;
    out.push({
      pos: surf.add(dir.clone().multiplyScalar(len * 0.12)),
      quat: new THREE.Quaternion().setFromUnitVectors(up, dir),
      len,
      rad,
    });
  }
  return out;
}
