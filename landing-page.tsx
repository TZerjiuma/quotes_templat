"use client";

import { Manrope } from "next/font/google";
import Link from "next/link";
import { Button } from "./components/ui/button";
import { useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SiteFooter } from "./components/section-pages/site-footer";
import { SiteHeader } from "./components/section-pages/site-header";
import { SiteBackground } from "./components/section-pages/site-background";
import { useSiteLanguage } from "./components/section-pages/language-provider";
import { QuantModelsSection } from "./components/section-pages/quant-models-section";
import { pageDictionary } from "./lib/i18n/pages";

const manrope = Manrope({ subsets: ["latin"] });

function AnimatedBox({
  initialPosition,
}: {
  initialPosition: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [targetPosition, setTargetPosition] = useState(
    new THREE.Vector3(...initialPosition),
  );
  const currentPosition = useRef(new THREE.Vector3(...initialPosition));

  const getAdjacentIntersection = (current: THREE.Vector3) => {
    const directions = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    const randomDirection =
      directions[Math.floor(Math.random() * directions.length)];
    return new THREE.Vector3(
      current.x + randomDirection[0] * 3,
      0.5,
      current.z + randomDirection[1] * 3,
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const newPosition = getAdjacentIntersection(currentPosition.current);
      newPosition.x = Math.max(-15, Math.min(15, newPosition.x));
      newPosition.z = Math.max(-15, Math.min(15, newPosition.z));
      setTargetPosition(newPosition);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      currentPosition.current.lerp(targetPosition, 0.1);
      meshRef.current.position.copy(currentPosition.current);
    }
  });

  return (
    <mesh ref={meshRef} position={initialPosition}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffffff" opacity={0.9} transparent />
      <lineSegments>
        <edgesGeometry
          attach="geometry"
          args={[new THREE.BoxGeometry(1, 1, 1)]}
        />
        <lineBasicMaterial attach="material" color="#000000" linewidth={2} />
      </lineSegments>
    </mesh>
  );
}

export function Scene() {
  const initialPositions: [number, number, number][] = [
    [-9, 0.5, -9],
    [-3, 0.5, -3],
    [0, 0.5, 0],
    [3, 0.5, 3],
    [9, 0.5, 9],
    [-6, 0.5, 6],
    [6, 0.5, -6],
    [-12, 0.5, 0],
    [12, 0.5, 0],
    [0, 0.5, 12],
  ];

  return (
    <>

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Grid
        renderOrder={-1}
        position={[0, 0, 0]}
        infiniteGrid
        cellSize={1}
        cellThickness={0.5}
        sectionSize={3}
        sectionThickness={1}
        sectionColor="#808080"
        fadeDistance={50}
      />
      {initialPositions.map((position, index) => (
        <AnimatedBox key={index} initialPosition={position} />
      ))}
    </>
  );
}

export default function Component() {
  const { language } = useSiteLanguage();
  const copy = pageDictionary[language].home;

  return (
    <main id="top" className={`no-scrollbar h-[100svh] snap-y snap-mandatory overflow-x-hidden overflow-y-auto overscroll-y-contain bg-[#080a0e] text-white ${manrope.className}`}>
      <SiteHeader />
      <section className="snap-start snap-stop-always relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-black px-4 text-center sm:px-6 md:px-10">
        <SiteBackground />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="mb-8 text-5xl font-bold tracking-tight sm:text-6xl">
            {copy.heroTitle}
          </h1>
          <p className="mx-auto max-w-4xl text-lg leading-8 text-white/80 sm:text-xl">
            {copy.heroDescription}
          </p>
          <Button asChild variant="outline" className="mt-8 border-white/25 bg-white text-black hover:bg-white/90">
            <Link href="#explore">{copy.learnMore}</Link>
          </Button>
        </div>
      </section>

      <section id="explore" className="snap-start snap-stop-always flex min-h-[100svh] items-center border-t border-white/5 px-4 py-16 sm:px-6 md:px-10 lg:px-12">
        <div className="mx-auto w-full max-w-7xl">


          <article className="mt-6 grid items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">
            <div>
              <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">
                {copy.aiTitle}
              </h3>
              <p className="mt-5 leading-7 text-white/60">
                {copy.aiBody}
              </p>
            </div>
            <img
              src="https://dns.oneboat.io/uploads/icon/images/agent.jpg"
              alt={copy.aiImageAlt}
              className="aspect-square w-full rounded-xl object-cover"
            />
          </article>

        </div>
      </section>

      <section id="perspectives" className="snap-start snap-stop-always flex min-h-[100svh] items-center border-t border-white/5 px-4 py-16 sm:px-6 md:px-10 lg:px-12">
        <div className="mx-auto w-full max-w-5xl">
          <div className="space-y-5">
            {copy.leaderQuotes.map((item, index) => (
              <article key={item.name} className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
                <div className="max-w-[92%] text-left sm:max-w-[82%]">
                  <blockquote className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] p-5 text-base leading-8 text-white/85 sm:p-6 sm:text-lg">
                    {item.quote}
                  </blockquote>
                  <div className="mt-2 px-1 text-sm text-white/65">
                    <p className="font-medium">{item.name} · {item.role}</p>
                    <p className="mt-0.5 text-xs text-white/40">{item.english}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuantModelsSection />

      <section id="thanks" className="snap-start snap-stop-always flex min-h-[100svh] items-center border-t border-white/5 px-4 py-16 sm:px-6 md:px-10 lg:px-12">
        <div className="mx-auto w-full max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">SPECIAL THANKS</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.thanksTitle}</h2>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {copy.thanksItems.map((item) => (
              <div key={item.name} className="flex min-h-24 flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-white/15">
                  <img src={item.logo} alt="" className="h-full w-full object-contain" loading="lazy" />
                </span>
                <span className="text-sm font-semibold text-white/80">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
