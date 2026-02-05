"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Sphere,
  MeshDistortMaterial,
  Environment,
} from "@react-three/drei";
import { Vector3 } from "three";

function BloodDrop({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;

      // Gentle floating motion
      const pos = new Vector3(...position);
      pos.y += Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
      meshRef.current.position.copy(pos);
    }
  });

  return (
    <Sphere
      ref={meshRef}
      args={[1.5, 64, 64]}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <MeshDistortMaterial
        color="#b91c1c"
        attach="material"
        distort={hovered ? 0.4 : 0.3}
        speed={1.5}
        roughness={0.2}
        metalness={0.1}
        emissive="#450a0a"
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
}

function BloodParticles() {
  const particleCount = 20;
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    const size = Math.random() * 0.2 + 0.1;
    const position = [
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4,
    ];

    particles.push(
      <Sphere key={i} args={[size, 16, 16]} position={position}>
        <meshStandardMaterial
          color="#ef4444"
          transparent
          opacity={0.8}
          roughness={0.2}
          emissive="#ef4444"
          emissiveIntensity={0.3}
        />
      </Sphere>
    );
  }

  return <>{particles}</>;
}

export default function BloodDroplet3D() {
  return (
    <Canvas className="w-full h-full">
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1.2} />
      <BloodDrop position={[0, 0, 0]} />
      <BloodParticles />
      <Environment preset="studio" />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </Canvas>
  );
}
