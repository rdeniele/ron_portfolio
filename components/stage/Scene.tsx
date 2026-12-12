"use client";

/*
 * Scroll-driven camera stops adapt sen-3d-resume (MIT, Sen Zheng).
 * The stops are keyed in config.ts and aligned to the résumé entries.
 */

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { FOV, shots, type StageId } from "./config";
import Ron from "./world/Ron";
import Props from "./world/Props";

const palettes = {
  dev: { top: "#a4b777", bottom: "#537345", rim: "#ecffb7" },
  video: { top: "#d19574", bottom: "#6f3941", rim: "#ffc38f" },
  art: { top: "#bda5d8", bottom: "#655080", rim: "#f8ccff" },
};

function Backdrop({ id }: { id: StageId }) {
  const uniforms = useMemo(() => ({
    topColor: { value: new THREE.Color(palettes[id].top) },
    bottomColor: { value: new THREE.Color(palettes[id].bottom) },
  }), [id]);

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        depthWrite={false}
        depthTest={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.999, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 topColor;
          uniform vec3 bottomColor;
          varying vec2 vUv;
          void main() {
            float light = 1.0 - smoothstep(0.0, 0.66, distance(vUv, vec2(0.43, 0.58)));
            gl_FragColor = vec4(mix(bottomColor, topColor, light), 1.0);
            #include <colorspace_fragment>
          }
        `}
      />
    </mesh>
  );
}

export default function Scene({ id }: { id: StageId }) {
  const gl = useThree((state) => state.gl);
  const width = useThree((state) => state.size.width);
  const track = useMemo(() => {
    const list = shots[id];
    const positions = list.map(({ cam }) => new THREE.Vector3(...cam));
    return {
      positions: new THREE.CatmullRomCurve3(positions),
      targets: list.map(({ target }) => new THREE.Vector3(...target)),
      yaws: list.map(({ target, cam }, index) => {
        const point = index >= 2 && index <= 4 ? target : cam;
        return THREE.MathUtils.clamp(Math.atan2(point[0], point[2]), -0.9, 0.9) * 0.7;
      }),
    };
  }, [id]);

  const progress = useRef(0);
  const scroll = useRef({ stops: [0], y: 0 });
  const pointer = useRef({ x: 0, y: 0 });
  const view = useRef({ position: new THREE.Vector3(), target: new THREE.Vector3() });

  useEffect(() => {
    const page = gl.domElement.closest<HTMLElement>(".portfolio");
    if (!page) return;

    const entries = Array.from(page.querySelectorAll<HTMLElement>("[data-stage-stop]"));
    const works = page.querySelector<HTMLElement>("#work");
    const measurements = () => {
      const marks = [0, ...entries.map((el) => (
        Math.max(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.37)
      ))];
      if (works) marks.push(Math.max(marks[marks.length - 1] + 1, works.offsetTop - window.innerHeight * 0.72));
      scroll.current = { stops: marks, y: window.scrollY };
    };
    const readScroll = () => { scroll.current.y = window.scrollY; };
    const movePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = 2 * event.clientX / window.innerWidth - 1;
      pointer.current.y = 1 - 2 * event.clientY / window.innerHeight;
    };
    const observer = new ResizeObserver(measurements);
    observer.observe(page);
    observer.observe(gl.domElement);
    measurements();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", measurements);
    window.addEventListener("pointermove", movePointer, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", measurements);
      window.removeEventListener("pointermove", movePointer);
    };
  }, [gl]);

  useFrame(({ camera, size }, delta) => {
    const { stops, y } = scroll.current;
    const last = stops.length - 1;
    const next = stops.findIndex((stop) => stop > y);
    const wanted = next < 1 ? last : next - 1 + THREE.MathUtils.smoothstep(y, stops[next - 1], stops[next]);
    progress.current = THREE.MathUtils.damp(progress.current, wanted, 7, Math.min(delta, 0.05));
    const end = track.targets.length - 1;
    const shot = Math.min(progress.current, end);
    const first = Math.min(Math.floor(shot), end - 1);

    const { position, target } = view.current;
    track.positions.getPoint(shot / end, position);
    target.lerpVectors(track.targets[first], track.targets[first + 1], shot - first);
    position.x += pointer.current.x * 0.055;
    position.y += pointer.current.y * 0.035;
    camera.position.copy(position);
    camera.lookAt(target);

    const lens = camera as THREE.PerspectiveCamera;
    const fov = size.width < 415 && size.width / size.height < 0.95 ? FOV + 3 : FOV;
    if (lens.fov !== fov) {
      lens.fov = fov;
      lens.updateProjectionMatrix();
    }
  });

  return (
    <>
      <Backdrop id={id} />
      <hemisphereLight args={["#fff4e5", "#514159", 2]} />
      <directionalLight position={[-3, 5, 5]} intensity={2.6} color="#fff2d8" />
      <directionalLight position={[4, 2, -4]} intensity={2.7} color={palettes[id].rim} />
      <Ron id={id} progress={progress} yaws={track.yaws} mobile={width <= 420} reduced={false} />
      <Props id={id} reduced={false} />
    </>
  );
}
