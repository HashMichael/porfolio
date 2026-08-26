// components/BackgroundScene.tsx
'use client'; // Required for R3F in Next.js

import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

// A reusable rotating shape component
function FloatingShape({ position, color, geometry }: { position: [number, number, number], color: string, geometry: 'box' | 'torus' | 'octahedron' }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Slowly rotate the object on every frame
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        {geometry === 'box' && <boxGeometry args={[2, 2, 2]} />}
        {geometry === 'torus' && <torusKnotGeometry args={[1.5, 0.4, 128, 16]} />}
        {geometry === 'octahedron' && <octahedronGeometry args={[2]} />}
        
        {/* Wireframe material fits the techie aesthetic */}
        <meshStandardMaterial 
          color={color} 
          wireframe 
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

export default function BackgroundScene() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      {/* 3D Objects scattered in the background */}
      <FloatingShape position={[-6, 4, -5]} color="#06b6d4" geometry="torus" /> {/* Cyan */}
      <FloatingShape position={[6, -4, -2]} color="#a855f7" geometry="octahedron" /> {/* Purple */}
      <FloatingShape position={[-4, -5, -4]} color="#10b981" geometry="box" /> {/* Emerald */}
    </Canvas>
  );
}