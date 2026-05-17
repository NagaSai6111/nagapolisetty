"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PointMaterial, Points } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const positions = new Float32Array(900);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - 0.5) * 12;
      positions[i + 1] = (Math.random() - 0.5) * 7;
      positions[i + 2] = (Math.random() - 0.5) * 7;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.025;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.05;
  });

  return (
    <Points ref={pointsRef} positions={particles} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#d8b45d"
        size={0.016}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  );
}

function GlassPrism({
  position,
  rotation,
  scale
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = rotation[0] + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    mesh.current.rotation.y = rotation[1] + Math.cos(state.clock.elapsedTime * 0.25) * 0.08;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.45}>
      <mesh ref={mesh} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 0.08]} />
        <meshPhysicalMaterial
          color="#efe1c7"
          roughness={0.16}
          metalness={0.18}
          transmission={0.45}
          transparent
          opacity={0.26}
        />
      </mesh>
    </Float>
  );
}

export function AmbientScene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 5, 5]} intensity={1.3} color="#f0dca8" />
          <pointLight position={[-4, 2, 2]} intensity={1.8} color="#8d6b38" />
          <ParticleField />
          <GlassPrism position={[-3.2, 1.6, -1]} rotation={[0.4, 0.2, -0.15]} scale={[1.5, 0.8, 1]} />
          <GlassPrism position={[3.4, -0.3, -0.5]} rotation={[-0.2, 0.5, 0.12]} scale={[1.15, 1.7, 1]} />
          <GlassPrism position={[1.6, 2.4, -1.5]} rotation={[0.1, -0.35, 0.22]} scale={[0.8, 0.8, 1]} />
        </Suspense>
      </Canvas>
    </div>
  );
}
