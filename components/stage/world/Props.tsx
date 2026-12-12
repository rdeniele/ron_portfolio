"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { shots, type StageId } from "../config";
import { CanvasScreen, Mat, Screen, Stick, drawCode, drawTimeline, faceYaw, rng } from "./parts";

const xz = (v: [number, number, number]): [number, number] => [v[0], v[2]];

function Floor({ color }: { color: string }) {
  return (
    <mesh position={[0, -0.03, 0]} receiveShadow>
      <cylinderGeometry args={[3.4, 3.4, 0.06, 96]} />
      <Mat c={color} r={0.9} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ dev */

function DevProps({ reduced }: { reduced: boolean }) {
  const s = shots.dev;
  const blocks = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const plant = useRef<THREE.Group>(null);
  const r = useMemo(() => rng(5), []);
  const stack = useMemo(
    () => Array.from({ length: 6 }, (_, i) => ({ size: 0.3 - i * 0.025, rot: (r() - 0.5) * 1, dx: (r() - 0.5) * 0.06 })),
    [r],
  );
  const leaves = useMemo(
    () => Array.from({ length: 9 }, (_, i) => ({ p: [(r() - 0.5) * 0.24, 0.4 + i * 0.07, (r() - 0.5) * 0.24] as [number, number, number], rot: [(r() - 0.5) * 1.6, r() * 3, (r() - 0.5) * 1.6] as [number, number, number] })),
    [r],
  );

  useFrame(({ clock }) => {
    if (reduced) return;
    const t = clock.elapsedTime;
    blocks.current?.children.forEach((b, i) => {
      b.position.y = 0.1 + i * 0.2 + Math.sin(t * 1.2 + i * 0.7) * 0.012 * i;
      b.rotation.y = stack[i].rot + Math.sin(t * 0.5 + i) * 0.08;
    });
    if (orbit.current) orbit.current.rotation.y = t * 0.6;
    if (plant.current) plant.current.rotation.z = Math.sin(t * 0.8) * 0.03;
  });

  return (
    <>
      <Floor color="#dde2ea" />
      {/* desk with a monitor showing tambay */}
      <group position={[1.2, 0, -0.15]}>
        <RoundedBox args={[1.3, 0.05, 0.62]} radius={0.015} position={[0, 0.74, 0]}>
          <Mat c="#eef0f4" r={0.5} />
        </RoundedBox>
        {[-1, 1].flatMap((sx) =>
          [-1, 1].map((sz) => (
            <mesh key={`${sx}${sz}`} position={[sx * 0.6, 0.36, sz * 0.26]}>
              <cylinderGeometry args={[0.022, 0.022, 0.72, 12]} />
              <Mat c="#2340e0" r={0.45} />
            </mesh>
          )),
        )}
        <RoundedBox args={[0.42, 0.018, 0.14]} radius={0.006} position={[-0.05, 0.775, 0.12]}>
          <Mat c="#c9ced8" />
        </RoundedBox>
        <RoundedBox args={[0.05, 0.02, 0.08]} radius={0.01} position={[0.25, 0.775, 0.12]}>
          <Mat c="#c9ced8" />
        </RoundedBox>
      </group>
      <group position={[1.2, 0.77, -0.27]} rotation={[0, faceYaw([1.2, -0.27], xz(s[2].cam)), 0]}>
        <RoundedBox args={[0.18, 0.015, 0.12]} radius={0.005} position={[0, 0.007, 0]}>
          <Mat c="#1b1e27" r={0.4} />
        </RoundedBox>
        <mesh position={[0, 0.1, -0.02]}>
          <cylinderGeometry args={[0.02, 0.02, 0.2, 12]} />
          <Mat c="#1b1e27" r={0.4} />
        </mesh>
        <RoundedBox args={[0.66, 0.4, 0.035]} radius={0.012} position={[0, 0.38, 0]}>
          <Mat c="#1b1e27" r={0.4} />
        </RoundedBox>
        <Screen src="/works/web development and design/live-tambay.webp" w={0.63} h={0.37} position={[0, 0.38, 0.019]} />
      </group>

      {/* a plant, because every desk needs one */}
      <group position={[1.95, 0, -0.55]}>
        <mesh position={[0, 0.13, 0]}>
          <cylinderGeometry args={[0.13, 0.11, 0.26, 24]} />
          <Mat c="#f0f1f4" />
        </mesh>
        <group ref={plant}>
          {leaves.map((l, i) => (
            <mesh key={i} position={l.p} rotation={l.rot} scale={[1, 1.4, 0.5]}>
              <sphereGeometry args={[0.12, 14, 10]} />
              <Mat c="#3f8f5a" r={0.7} />
            </mesh>
          ))}
        </group>
      </group>

      {/* the stack: one block per layer of the work */}
      <group position={[-1.35, 0, -0.6]}>
        <group ref={blocks}>
          {stack.map((b, i) => (
            <RoundedBox key={i} args={[b.size, b.size * 0.62, b.size]} radius={0.03} position={[b.dx, 0.1 + i * 0.2, 0]} rotation={[0, b.rot, 0]}>
              <Mat c={["#2340e0", "#eef0f4", "#c9ced8", "#2340e0", "#eef0f4", "#1b1e27"][i]} r={0.45} />
            </RoundedBox>
          ))}
        </group>
        <group ref={orbit}>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[Math.cos(i * 1.6) * 0.34, 0.6 + i * 0.25, Math.sin(i * 1.6) * 0.34]}>
              <sphereGeometry args={[0.035, 16, 12]} />
              <Mat c="#2340e0" r={0.4} />
            </mesh>
          ))}
        </group>
      </group>

      {/* side table: laptop and phone, for the apps */}
      <group position={[-0.62, 0, 0.95]}>
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.04, 40]} />
          <Mat c="#eef0f4" r={0.5} />
        </mesh>
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 12]} />
          <Mat c="#2340e0" r={0.45} />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.02, 32]} />
          <Mat c="#2340e0" r={0.45} />
        </mesh>
        <group position={[0.04, 0.54, -0.02]} rotation={[0, faceYaw([-0.62, 0.95], xz(s[4].cam)), 0]}>
          <RoundedBox args={[0.34, 0.016, 0.24]} radius={0.005} position={[0, 0.008, 0]}>
            <Mat c="#c9ced8" />
          </RoundedBox>
          <group position={[0, 0.016, -0.12]} rotation={[-0.25, 0, 0]}>
            <RoundedBox args={[0.34, 0.22, 0.012]} radius={0.005} position={[0, 0.11, 0]}>
              <Mat c="#c9ced8" />
            </RoundedBox>
            <CanvasScreen draw={drawCode} w={0.31} h={0.19} position={[0, 0.11, 0.007]} />
          </group>
        </group>
        <group position={[-0.2, 0.54, 0.08]} rotation={[-0.2, faceYaw([-0.62, 0.95], xz(s[4].cam)), 0]}>
          <RoundedBox args={[0.075, 0.15, 0.012]} radius={0.006} position={[0, 0.08, 0]}>
            <Mat c="#1b1e27" r={0.4} />
          </RoundedBox>
          <Screen src="/works/web development and design/screenshot-echolite.webp" w={0.065} h={0.135} position={[0, 0.08, 0.007]} />
        </group>
      </group>
    </>
  );
}

/* ---------------------------------------------------------------- video */

function VideoProps({ reduced }: { reduced: boolean }) {
  const s = shots.video;
  const tally = useRef<THREE.MeshStandardMaterial>(null);
  const ring = useRef<THREE.MeshStandardMaterial>(null);
  const stick = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (tally.current) tally.current.emissiveIntensity = reduced || Math.sin(t * 3) > -0.3 ? 4 : 0.4;
    if (ring.current) ring.current.emissiveIntensity = 5 + (reduced ? 0 : Math.sin(t * 1.3) * 0.6);
    if (stick.current) {
      // the clapper snaps shut every few seconds
      const c = (t % 4) / 4;
      stick.current.rotation.z = reduced ? 0.35 : c < 0.85 ? 0.35 : 0.35 * Math.abs(Math.cos((c - 0.85) * 20));
    }
  });
  const legs = [0, 1, 2].map((i) => i * ((Math.PI * 2) / 3));
  return (
    <>
      <Floor color="#1d1b1a" />
      {[0.785, -0.785].map((ry) => (
        <mesh key={ry} position={[0, 0.003, 0.55]} rotation={[0, ry, 0]}>
          <boxGeometry args={[0.3, 0.004, 0.035]} />
          <Mat c="#ff4a2b" e="#ff4a2b" ei={1.5} />
        </mesh>
      ))}

      {/* camera on a tripod, lens on ron */}
      {legs.map((a) => (
        <Stick key={a} a={[1.05, 1.2, 0.35]} b={[1.05 + Math.cos(a) * 0.36, 0, 0.35 + Math.sin(a) * 0.36]} r={0.015} color="#5a5d63" rough={0.3} metal={0.8} />
      ))}
      <mesh position={[1.05, 1.24, 0.35]}>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 16]} />
        <Mat c="#5a5d63" r={0.3} m={0.8} />
      </mesh>
      <group position={[1.05, 1.36, 0.35]} rotation={[0, faceYaw([1.05, 0.35], [0, 0]), 0]}>
        <RoundedBox args={[0.2, 0.18, 0.3]} radius={0.02}>
          <Mat c="#18181a" r={0.35} />
        </RoundedBox>
        <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.16, 24]} />
          <Mat c="#18181a" r={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.3]}>
          <torusGeometry args={[0.07, 0.01, 8, 28]} />
          <Mat c="#5a5d63" r={0.3} m={0.8} />
        </mesh>
        <mesh position={[0, 0.11, -0.05]}>
          <sphereGeometry args={[0.022, 12, 10]} />
          <meshStandardMaterial ref={tally} color="#ff4a2b" emissive="#ff4a2b" emissiveIntensity={4} toneMapped={false} />
        </mesh>
        <RoundedBox args={[0.04, 0.04, 0.2]} radius={0.01} position={[0, 0.14, 0]}>
          <Mat c="#18181a" r={0.35} />
        </RoundedBox>
      </group>

      {/* edit bay: the reel and the timeline */}
      <group position={[-1.2, 0, -0.4]}>
        <RoundedBox args={[1.2, 0.05, 0.6]} radius={0.01} position={[0, 0.74, 0]}>
          <Mat c="#18181a" r={0.35} />
        </RoundedBox>
        {[-1, 1].map((sx) => (
          <mesh key={sx} position={[sx * 0.55, 0.36, 0]}>
            <boxGeometry args={[0.05, 0.72, 0.55]} />
            <Mat c="#18181a" r={0.35} />
          </mesh>
        ))}
      </group>
      {[-0.3, 0.3].map((off) => {
        const p: [number, number] = [-1.2 + off, -0.5];
        return (
          <group key={off} position={[p[0], 0.77, p[1]]} rotation={[0, faceYaw(p, xz(s[3].cam)) * 0.8 + (off < 0 ? 0.25 : -0.25), 0]}>
            <mesh position={[0, 0.07, -0.02]}>
              <cylinderGeometry args={[0.018, 0.018, 0.14, 10]} />
              <Mat c="#5a5d63" r={0.3} m={0.8} />
            </mesh>
            <RoundedBox args={[0.56, 0.34, 0.03]} radius={0.01} position={[0, 0.31, 0]}>
              <Mat c="#18181a" r={0.35} />
            </RoundedBox>
            {off < 0 ? (
              <Screen src="/works/video/wisker-ad-1.webp" w={0.53} h={0.31} position={[0, 0.31, 0.017]} />
            ) : (
              <CanvasScreen draw={drawTimeline} w={0.53} h={0.31} position={[0, 0.31, 0.017]} />
            )}
          </group>
        );
      })}

      {/* ring light behind */}
      <group position={[0.6, 0, -0.95]} rotation={[0, faceYaw([0.6, -0.95], [0, 0]), 0]}>
        <Stick a={[0, 0, 0]} b={[0, 1.5, 0]} r={0.015} color="#5a5d63" rough={0.3} metal={0.8} />
        <mesh position={[0, 1.6, 0]}>
          <torusGeometry args={[0.26, 0.03, 12, 48]} />
          <meshStandardMaterial ref={ring} color="#fff4e0" emissive="#fff1d6" emissiveIntensity={5} toneMapped={false} />
        </mesh>
      </group>

      {/* clapperboard on a crate */}
      <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.015} position={[-0.55, 0.21, 0.8]}>
        <Mat c="#6b4a32" r={0.8} />
      </RoundedBox>
      <group position={[-0.55, 0.42, 0.8]} rotation={[0, faceYaw([-0.55, 0.8], xz(s[4].cam)), 0]}>
        <group rotation={[-0.15, 0, 0]}>
          <RoundedBox args={[0.3, 0.22, 0.02]} radius={0.005} position={[0, 0.13, 0]}>
            <Mat c="#18181a" r={0.35} />
          </RoundedBox>
          {[0.15, 0.08].map((y) => (
            <mesh key={y} position={[0, y, 0.011]}>
              <boxGeometry args={[0.27, 0.006, 0.002]} />
              <Mat c="#e9e2d0" />
            </mesh>
          ))}
          <group ref={stick} position={[-0.15, 0.25, 0.01]}>
            <RoundedBox args={[0.3, 0.045, 0.025]} radius={0.003} position={[0.15, 0.02, 0]}>
              <Mat c="#18181a" r={0.35} />
            </RoundedBox>
            {[0, 1, 2, 3, 4].map((i) => (
              <mesh key={i} position={[0.03 + i * 0.06, 0.02, 0.013]} rotation={[0, 0, 0.6]}>
                <boxGeometry args={[0.025, 0.05, 0.002]} />
                <Mat c="#e9e2d0" />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </>
  );
}

/* ------------------------------------------------------------------ art */

function ArtProps() {
  const s = shots.art;
  const splats = useMemo(() => {
    const r = rng(9);
    return ["#df3b25", "#2148c8", "#f2b91b", "#df3b25", "#2148c8", "#f2b91b"].map((c) => {
      const a = r() * Math.PI * 2;
      const d = 0.9 + r() * 1.5;
      return { c, p: [Math.cos(a) * d, 0.004, -(Math.sin(a) * d - 0.3)] as [number, number, number], size: 0.08 + r() * 0.1, sz: 0.6 + r() * 0.4 };
    });
  }, []);
  const frames: { x: number; y: number; w: number; h: number; src: string }[] = [
    { x: -0.85, y: 1.55, w: 0.5, h: 0.66, src: "/works/graphics/vi-cola-posters/strength.webp" },
    { x: 0, y: 1.6, w: 0.62, h: 0.82, src: "/works/graphics/vi-cola-new-year/poster.webp" },
    { x: 0.85, y: 1.55, w: 0.5, h: 0.66, src: "/works/graphics/vi-cola-posters/recovery.webp" },
  ];
  return (
    <>
      <Floor color="#efe9dd" />
      {splats.map((sp, i) => (
        <mesh key={i} position={sp.p} scale={[1, 0.04, sp.sz]}>
          <sphereGeometry args={[sp.size, 20, 10]} />
          <Mat c={sp.c} r={0.5} />
        </mesh>
      ))}

      {/* easel with a poster */}
      <group position={[1.1, 0, 0.1]} rotation={[0, faceYaw([1.1, 0.1], xz(s[2].cam)), 0]}>
        {[-1, 1].map((sx) => (
          <Stick key={sx} a={[sx * 0.3, 0, 0.05]} b={[sx * 0.12, 1.68, 0]} r={0.02} color="#c98a4b" />
        ))}
        <Stick a={[0, 0, -0.45]} b={[0, 1.55, -0.04]} r={0.02} color="#c98a4b" />
        <RoundedBox args={[0.7, 0.03, 0.08]} radius={0.005} position={[0, 0.8, 0.04]}>
          <Mat c="#c98a4b" />
        </RoundedBox>
        <RoundedBox args={[0.62, 0.82, 0.03]} radius={0.006} position={[0, 1.24, 0.02]}>
          <Mat c="#f7f3ea" r={0.8} />
        </RoundedBox>
        <Screen src="/works/graphics/vi-cola-posters/glow.webp" w={0.58} h={0.78} position={[0, 1.24, 0.037]} />
      </group>

      {/* table: palette, brushes, tubes */}
      <group position={[-1.05, 0, 0.25]}>
        <RoundedBox args={[0.8, 0.04, 0.55]} radius={0.01} position={[0, 0.74, 0]}>
          <Mat c="#c98a4b" />
        </RoundedBox>
        {[-1, 1].flatMap((sx) =>
          [-1, 1].map((sz) => (
            <mesh key={`${sx}${sz}`} position={[sx * 0.34, 0.36, sz * 0.22]}>
              <cylinderGeometry args={[0.025, 0.025, 0.72, 12]} />
              <Mat c="#c98a4b" />
            </mesh>
          )),
        )}
        <mesh position={[0.1, 0.77, 0.05]} scale={[1.3, 1, 1]}>
          <cylinderGeometry args={[0.17, 0.17, 0.015, 40]} />
          <Mat c="#e0c39a" />
        </mesh>
        {["#df3b25", "#2148c8", "#f2b91b", "#f7f3ea", "#141414"].map((c, i) => {
          const a = 0.6 + i * 0.7;
          return (
            <mesh key={c} position={[0.1 + Math.cos(a) * 0.15, 0.785, 0.05 - Math.sin(a) * 0.1]} scale={[1, 0.45, 1]}>
              <sphereGeometry args={[0.03, 14, 10]} />
              <Mat c={c} r={0.4} />
            </mesh>
          );
        })}
        <mesh position={[-0.24, 0.84, -0.1]}>
          <cylinderGeometry args={[0.07, 0.07, 0.16, 24]} />
          <meshStandardMaterial color="#bcd7e6" roughness={0.1} transparent opacity={0.55} />
        </mesh>
        {["#df3b25", "#2148c8", "#f2b91b", "#141414"].map((c, i) => {
          const o = i - 1.5;
          return (
            <group key={c} position={[-0.24 + o * 0.02, 0.8, -0.1]} rotation={[o * 0.12, 0, -o * 0.15]}>
              <mesh position={[0, 0.16, 0]}>
                <cylinderGeometry args={[0.01, 0.01, 0.32, 8]} />
                <Mat c="#c98a4b" />
              </mesh>
              <mesh position={[0, 0.34, 0]}>
                <coneGeometry args={[0.014, 0.05, 10]} />
                <Mat c={c} />
              </mesh>
            </group>
          );
        })}
        {["#df3b25", "#2148c8", "#f2b91b"].map((c, i) => (
          <mesh key={c} position={[0.25, 0.78, -0.12 + i * 0.06]} rotation={[0, 0.3, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 0.12, 12]} />
            <Mat c={c} />
          </mesh>
        ))}
      </group>

      {/* a wall of framed work */}
      <mesh position={[0.4, 1.15, -1.45]}>
        <boxGeometry args={[3, 2.3, 0.08]} />
        <Mat c="#fbf8f2" r={0.9} />
      </mesh>
      {frames.map((f) => (
        <group key={f.src} position={[0.4 + f.x, f.y, -1.39]}>
          <RoundedBox args={[f.w + 0.06, f.h + 0.06, 0.04]} radius={0.005}>
            <Mat c="#141414" r={0.5} />
          </RoundedBox>
          <Screen src={f.src} w={f.w} h={f.h} position={[0, 0, 0.022]} />
        </group>
      ))}
    </>
  );
}

export default function Props({ id, reduced }: { id: StageId; reduced: boolean }) {
  if (id === "dev") return <DevProps reduced={reduced} />;
  if (id === "video") return <VideoProps reduced={reduced} />;
  return <ArtProps />;
}
