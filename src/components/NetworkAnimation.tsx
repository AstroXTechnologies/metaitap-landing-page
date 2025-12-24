"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import * as THREE from "three";

// Fix 1: Replaced 'any' with 'Record<string, unknown>' to satisfy ESLint
function Particles(props: Record<string, unknown>) {
  const ref = useRef<THREE.Points>(null);
  
  const sphere = useMemo(() => {
    // Fix 2: Removed unused @ts-expect-error since the declaration file fixed the type issue
    return random.inSphere(new Float32Array(4000), { radius: 2 });
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 25;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#1976D2"
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

export default function NetworkAnimation() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full bg-[#020617]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Particles />
      </Canvas>
    </div>
  );
}