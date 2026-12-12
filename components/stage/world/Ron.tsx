"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { StageId } from "../config";
import { Mat, Stick } from "./parts";
import { CAP, HEAD, hairClumps, sculptHead } from "./head";

const SKIN = "#e2a982";
const HAIR = "#17120f";
const SHIRTS = { dev: "#526547", video: "#9a4a33", art: "#505a92" };
const SHIRT_MODEL = "/assets/3d/ron-shirt.glb";
const JEANS = "#2c3448";
/** upper lid rotation: open shows the eye, shut covers it */
const LID_OPEN = -0.28;
const LID_SHUT = 0.95;

/** soft, warm skin with a little sheen, closer to the reference's clay look */
function Skin() {
  return <meshPhysicalMaterial color={SKIN} roughness={0.52} sheen={0.7} sheenColor="#ff9a7a" sheenRoughness={0.55} clearcoat={0.06} clearcoatRoughness={0.6} />;
}

/**
 * Ron, built in three.js: a sculpted head (see head.ts), black hair, round
 * glasses, and a tee modeled in Blender. The head
 * turns toward whatever the camera is visiting, the eyes follow the cursor,
 * he blinks and breathes.
 */
export default function Ron({
  id,
  progress,
  yaws,
  mobile,
  reduced,
}: {
  id: StageId;
  /** camera position along the stops, 0 = hero */
  progress: RefObject<number>;
  /** head yaw for each stop */
  yaws: number[];
  mobile: boolean;
  reduced: boolean;
}) {
  const camera = useThree((s) => s.camera);
  const { nodes } = useGLTF(SHIRT_MODEL);
  const fabric = (nodes.Tee as THREE.Mesh).geometry;
  const collar = (nodes.Collar as THREE.Mesh).geometry;
  const shirt = SHIRTS[id];
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Group>(null);
  const eyeR = useRef<THREE.Group>(null);
  const lidL = useRef<THREE.Mesh>(null);
  const lidR = useRef<THREE.Mesh>(null);

  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const tmp = useMemo(() => ({ v: new THREE.Vector3(), e: new THREE.Euler(0, 0, 0, "YXZ"), q: new THREE.Quaternion() }), []);
  const blink = useRef({ next: 2.5, t: -1 });

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const u = progress.current ?? 0;
    const k = 1 - Math.pow(0.02, dt);

    // head toward the stop in view
    const i = Math.min(Math.floor(u), yaws.length - 2);
    const f = THREE.MathUtils.smoothstep(u - i, 0, 1);
    const yaw = THREE.MathUtils.lerp(yaws[i], yaws[i + 1], f);
    if (head.current) {
      head.current.rotation.y += (yaw - head.current.rotation.y) * k;
      head.current.rotation.z = reduced ? 0 : Math.sin(t * 0.9) * 0.025;
    }

    // arms rest at the sides; the hero is a close bust like the reference
    if (armR.current) armR.current.rotation.z = 0.12 + (reduced ? 0 : Math.sin(t * 1.6 + 1) * 0.02);
    if (armL.current && id !== "dev") armL.current.rotation.z = -0.12 - (reduced ? 0 : Math.sin(t * 1.6) * 0.02);
    if (root.current && !reduced) root.current.scale.y = 1 + Math.sin(t * 1.6) * 0.006;

    // blink
    const b = blink.current;
    if (b.t < 0 && t > b.next) b.t = 0;
    let lid = 1;
    if (b.t >= 0) {
      b.t += dt;
      lid = Math.abs(1 - b.t / 0.08);
      if (b.t > 0.16) {
        b.t = -1;
        b.next = t + 2 + Math.random() * 3.5;
        lid = 1;
      }
    }

    for (const l of [lidL.current, lidR.current]) {
      if (l) l.rotation.x = THREE.MathUtils.lerp(LID_SHUT, LID_OPEN, reduced ? 1 : lid);
    }

    // eyes follow the cursor (not on touch screens)
    const eyes = [eyeL.current, eyeR.current];
    let ax = 0;
    let ay = 0;
    for (const e of eyes) {
      if (!e) return;
      e.getWorldPosition(tmp.v).project(camera);
      ax += tmp.v.x / 2;
      ay += tmp.v.y / 2;
    }
    if (mobile) return;
    const mx = mouse.current.x - ax;
    const my = mouse.current.y - ay;
    const cross = 0.6 * THREE.MathUtils.clamp(1 - Math.hypot(mx, my) / 0.22, 0, 1);
    eyes.forEach((e, n) => {
      const sx = n === 0 ? -1 : 1;
      tmp.e.set(
        THREE.MathUtils.clamp(-my * 0.4, -0.45, 0.45),
        THREE.MathUtils.clamp(mx * 0.65 - sx * cross, -0.6, 0.6),
        0,
      );
      tmp.q.setFromEuler(tmp.e);
      e!.quaternion.slerp(tmp.q, 0.3);
    });
  });

  const skull = useMemo(() => sculptHead(), []);
  const clumps = useMemo(() => hairClumps(), []);
  const hair = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = hair.current;
    if (!m) return;
    const mat = new THREE.Matrix4();
    const sc = new THREE.Vector3();
    clumps.forEach((c, i) => {
      mat.compose(c.pos, c.quat, sc.set(c.rad * 0.85, c.len * 0.58, c.rad * 0.7));
      m.setMatrixAt(i, mat);
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [clumps]);

  return (
    <group ref={root}>
      {/* legs */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.115, 0.42, 0]}>
            <capsuleGeometry args={[0.1, 0.5, 6, 20]} />
            <Mat c={JEANS} r={0.85} />
          </mesh>
          <mesh position={[s * 0.12, 0.07, 0.05]} scale={[0.95, 0.65, 1.5]}>
            <sphereGeometry args={[0.11, 24, 16]} />
            <Mat c="#f1ede6" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.74, 0]} scale={[1, 0.5, 0.62]}>
        <sphereGeometry args={[0.24, 24, 16]} />
        <Mat c={JEANS} r={0.85} />
      </mesh>

      <mesh geometry={fabric}>
        <Mat c={shirt} r={0.83} />
      </mesh>
      <mesh geometry={collar}>
        <Mat c={shirt} r={0.95} />
      </mesh>

      {/* arms hang from shoulder pivots */}
      {([[-1, armL], [1, armR]] as const).map(([s, ref]) => (
        <group key={s} ref={ref} position={[s * 0.29, 1.2, 0]} rotation={[id === "dev" && s < 0 ? -0.9 : 0, 0, s * 0.12]}>
          <mesh>
            <sphereGeometry args={[0.089, 20, 14]} />
            <Mat c={shirt} r={0.8} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <capsuleGeometry args={[0.085, 0.06, 6, 20]} />
            <Mat c={shirt} r={0.8} />
          </mesh>
          <mesh position={[0, -0.34, 0]}>
            <capsuleGeometry args={[0.056, 0.25, 6, 16]} />
            <Mat c={SKIN} r={0.55} />
          </mesh>
          <mesh position={[0, -0.54, 0]}>
            <sphereGeometry args={[0.066, 20, 14]} />
            <Mat c={SKIN} r={0.55} />
          </mesh>
          {id === "dev" && s < 0 && (
            <mesh position={[0, -0.56, 0.06]} rotation={[0.9, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.04, 0.1, 20]} />
              <Mat c="#2340e0" r={0.45} />
            </mesh>
          )}
          {id === "art" && s > 0 && (
            <group position={[0, -0.56, 0.02]} rotation={[1.1, 0, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.3, 10]} />
                <Mat c="#c98a4b" />
              </mesh>
              <mesh position={[0, 0.28, 0]}>
                <coneGeometry args={[0.018, 0.07, 12]} />
                <Mat c="#2148c8" />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* a longer neck, like the reference's figure */}
      <mesh position={[0, 1.33, 0]}>
        <cylinderGeometry args={[0.066, 0.074, 0.18, 24]} />
        <Skin />
      </mesh>

      {/* head pivots at the neck */}
      <group ref={head} position={[0, 1.335, 0]}>
        <mesh geometry={skull}>
          <Skin />
        </mesh>

        {/* ears */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.243, 0.3, -0.015]} rotation={[0, s * 0.45, s * -0.08]}>
            <mesh scale={[0.38, 1, 0.72]}>
              <sphereGeometry args={[0.066, 24, 16]} />
              <Skin />
            </mesh>
            <mesh position={[s * 0.012, 0, 0.012]} scale={[0.2, 0.7, 0.45]}>
              <sphereGeometry args={[0.066, 16, 12]} />
              <Mat c="#c98366" r={0.6} />
            </mesh>
          </group>
        ))}

        {/* eyes sit in their sockets, lids blink over them */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.09, 0.322, 0.222]}>
            <group ref={s < 0 ? eyeL : eyeR}>
              <mesh>
                <sphereGeometry args={[0.044, 32, 24]} />
                <meshPhysicalMaterial color="#f6f3ee" roughness={0.15} clearcoat={1} clearcoatRoughness={0.05} />
              </mesh>
              <mesh position={[0, 0, 0.038]} scale={[1, 1, 0.45]}>
                <sphereGeometry args={[0.02, 24, 16]} />
                <Mat c="#3b2416" r={0.3} />
              </mesh>
              <mesh position={[0, 0, 0.044]} scale={[1, 1, 0.3]}>
                <sphereGeometry args={[0.010, 16, 12]} />
                <Mat c="#070505" r={0.1} />
              </mesh>
            </group>
            <mesh ref={s < 0 ? lidL : lidR} rotation={[LID_OPEN, 0, 0]}>
              <sphereGeometry args={[0.049, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
              <Skin />
            </mesh>
            {/* thick brows */}
            <mesh position={[s * 0.004, 0.072, 0.03]} rotation={[0.2, s * 0.25, s * (Math.PI / 2 - 0.12)]} scale={[1, 1, 0.55]}>
              <capsuleGeometry args={[0.013, 0.075, 6, 12]} />
              <Mat c={HAIR} r={0.7} />
            </mesh>
            {/* blush */}
            <mesh position={[s * 0.05, -0.075, 0.0]} scale={[0.78, 0.48, 0.16]}>
              <sphereGeometry args={[0.045, 16, 12]} />
              <meshStandardMaterial color="#e8806e" roughness={0.7} transparent opacity={0.55} />
            </mesh>
            {/* round glasses */}
            <mesh position={[0, 0, 0.07]}>
              <torusGeometry args={[0.068, 0.0065, 10, 48]} />
              <Mat c="#c7cad0" r={0.25} m={1} />
            </mesh>
          </group>
        ))}
        <Stick a={[-0.022, 0.33, 0.29]} b={[0.022, 0.33, 0.29]} r={0.005} color="#c7cad0" rough={0.25} metal={1} />
        {[-1, 1].map((s) => (
          <Stick key={s} a={[s * 0.158, 0.335, 0.285]} b={[s * 0.24, 0.33, 0.0]} r={0.005} color="#c7cad0" rough={0.25} metal={1} />
        ))}

        {/* nose: bridge, a round tip, two wings */}
        <mesh position={[0, 0.285, 0.272]} rotation={[0.35, 0, 0]}>
          <capsuleGeometry args={[0.019, 0.06, 6, 16]} />
          <Skin />
        </mesh>
        <mesh position={[0, 0.245, 0.296]}>
          <sphereGeometry args={[0.032, 24, 16]} />
          <Skin />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.028, 0.236, 0.278]}>
            <sphereGeometry args={[0.021, 16, 12]} />
            <Skin />
          </mesh>
        ))}

        {/* smile and lower lip */}
        <mesh position={[0, 0.159, 0.266]} rotation={[-0.3, 0, Math.PI]} scale={[1, 0.68, 1]}>
          <torusGeometry args={[0.040, 0.006, 8, 32, Math.PI]} />
          <Mat c="#5a2a22" r={0.5} />
        </mesh>
        <mesh position={[0, 0.13, 0.262]} scale={[1, 0.45, 0.5]}>
          <sphereGeometry args={[0.028, 16, 12]} />
          <Mat c="#c9776a" r={0.5} />
        </mesh>

        {/* black hair: a cap plus messy clumps */}
        <mesh position={[0, HEAD.center + 0.01, -0.006]} rotation={[-CAP.tilt, 0, 0]} scale={[HEAD.r * HEAD.sx * 1.04, HEAD.r * HEAD.sy * 1.02, HEAD.r * 1.06]}>
          <sphereGeometry args={[1, 48, 32, 0, Math.PI * 2, 0, CAP.theta]} />
          <Mat c={HAIR} r={0.55} />
        </mesh>
        <instancedMesh ref={hair} args={[undefined, undefined, clumps.length]}>
          <sphereGeometry args={[1, 14, 10]} />
          <Mat c={HAIR} r={0.55} />
        </instancedMesh>

        {[-0.115, -0.06, -0.003, 0.056].map((x, index) => (
          <mesh
            key={x}
            position={[x, 0.545 - index * 0.013, 0.15 + index * 0.012]}
            rotation={[-0.26, 0.26, 0.62 - index * 0.08]}
            scale={[0.052, 0.106 - index * 0.006, 0.064]}
          >
            <sphereGeometry args={[1, 24, 16]} />
            <Mat c={HAIR} r={0.72} />
          </mesh>
        ))}

        {id === "art" && (
          <group position={[0.05, 0.62, -0.05]} rotation={[0, 0, -0.25]}>
            <mesh scale={[1.1, 0.35, 1.1]}>
              <sphereGeometry args={[0.25, 28, 16]} />
              <Mat c="#df3b25" r={0.7} />
            </mesh>
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.05, 10]} />
              <Mat c="#df3b25" r={0.7} />
            </mesh>
          </group>
        )}
      </group>

      {id === "video" && (
        <group>
          <mesh position={[0, 1.27, 0]} rotation={[Math.PI / 2 - 0.25, 0, 0]}>
            <torusGeometry args={[0.15, 0.022, 10, 36]} />
            <Mat c="#1d1d1f" r={0.4} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.15, 1.24, 0.06]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.065, 0.065, 0.05, 24]} />
              <Mat c="#1d1d1f" r={0.4} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
