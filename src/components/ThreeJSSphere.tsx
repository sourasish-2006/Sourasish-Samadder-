"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
// @ts-expect-error maath random types are missing
import * as random from "maath/random/dist/maath-random.esm";

function AbstractSphere(props: React.ComponentProps<typeof Points>) {
  const ref = useRef<THREE.Points>(null);
  
  // Generate random points on a sphere
  const sphere = useMemo(() => {
    const positions = new Float32Array(3000);
    random.inSphere(positions, { radius: 1.5 });
    // Check and remove NaN values just in case
    for (let i = 0; i < positions.length; i++) {
      if (isNaN(positions[i])) positions[i] = 0;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export function ThreeJSSphere() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <AbstractSphere />
      </Canvas>
    </div>
  );
}

