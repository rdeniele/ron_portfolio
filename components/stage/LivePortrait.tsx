"use client";

import { Component, Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import Scene from "./Scene";
import type { StageId } from "./config";

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function LivePortrait({ id, visible }: { id: StageId; visible: boolean }) {
  return (
    <SceneBoundary>
      <div className="stage-canvas">
        <Canvas
          fallback={null}
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.35]}
          gl={{ antialias: true, stencil: false, toneMapping: THREE.ACESFilmicToneMapping }}
          camera={{ position: [0, 1.65, 3.3], fov: 27, near: 0.04, far: 60 }}
        >
          <Suspense fallback={null}><Scene id={id} /></Suspense>
        </Canvas>
      </div>
    </SceneBoundary>
  );
}
