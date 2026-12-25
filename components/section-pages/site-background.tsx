"use client";

import { Canvas } from "@react-three/fiber";
import { Scene } from "./market-scene";

export function SiteBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full z-0" aria-hidden="true">
      <Canvas shadows camera={{ position: [30, 30, 30], fov: 50 }} className="pointer-events-none absolute inset-0 z-0 h-full w-full">
        <Scene />
      </Canvas>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#080a0e]/50 via-[#080a0e]/55 to-[#080a0e]" />
    </div>
  );
}
