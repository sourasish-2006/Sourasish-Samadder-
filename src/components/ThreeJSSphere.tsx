"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
// @ts-expect-error maath random types are missing
import * as random from "maath/random/dist/maath-random.esm";
import { useTheme } from "./ThemeProvider";

function AbstractSphere({
  isDark,
  animateRotation,
  pointCount,
}: {
  isDark: boolean;
  animateRotation: boolean;
  pointCount: number;
}) {
  const ref = useRef<THREE.Points>(null);

  const sphere = useMemo(() => {
    const positions = new Float32Array(pointCount);
    random.inSphere(positions, { radius: 1.5 });
    for (let i = 0; i < positions.length; i++) {
      if (isNaN(positions[i])) positions[i] = 0;
    }
    return positions;
  }, [pointCount]);

  useFrame((_state, delta) => {
    if (animateRotation && ref.current) {
      ref.current.rotation.x -= delta / 12;
      ref.current.rotation.y -= delta / 18;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={isDark ? "#22d3ee" : "#0062d6"}
          size={isDark ? 0.0055 : 0.0065}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={isDark ? 0.9 : 0.72}
        />
      </Points>
    </group>
  );
}

export function ThreeJSSphere() {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    const frame = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        isDark ? "opacity-40" : "opacity-25"
      }`}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3] }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      >
        <AbstractSphere
          isDark={isDark}
          animateRotation={!prefersReducedMotion}
          pointCount={isMobile ? 1500 : 3000}
        />
      </Canvas>
    </div>
  );
}
