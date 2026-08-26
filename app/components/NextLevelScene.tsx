// components/NextLevelScene.tsx
'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { Icosahedron, TorusKnot } from '@react-three/drei';

// Component for a shape that follows the mouse with smoothing (Lerp)
function MouseResponsiveShape({ geometry, color, scale, mouseSpeed = 0.1 }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // useFrame runs on every animation frame (60fps+)
  useFrame((state) => {
    if (meshRef.current) {
      // 1. Get normalized mouse coordinates (-1 to 1)
      const { x, y } = state.mouse;

      // 2. Map mouse coordinates to 3D space (scaling for visibility)
      const targetX = x * 8;
      const targetY = y * 4;

      // 3. Smoothly interpolate (Lerp) current position towards target position
      // This creates a slightly delayed, organic following effect
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, mouseSpeed);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, mouseSpeed);

      // 4. Add constant subtle rotation
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.005;
    }
  });

  // Basic material with toneMapping set to false makes the color "overexposed,"
  // which the Bloom effect catches intensely.
  const material = useMemo(() => new THREE.MeshBasicMaterial({ 
    color: color, 
    wireframe: true, 
    toneMapped: false, // CRITICAL FOR BLOOM
  }), [color]);

  return (
    <mesh ref={meshRef} scale={scale} material={material}>
      {geometry}
    </mesh>
  );
}

export default function NextLevelScene() {
  return (
    <Canvas 
      camera={{ position: [0, 0, 15], fov: 50 }}
      dpr={[1, 2]} // Handle high-DPI screens
    >
      {/* Background Color */}
      <color attach="background" args={['#020617']} /> {/* slate-950 */}

      {/* 
        POST-PROCESSING EFFECT COMPOSER
        This layer applies effects to the rendered scene.
      */}
      <EffectComposer enableNormalPass={false}>
        {/* 
          BLOOM EFFECT: Controls the neon glow
          - intensity: how strong the glow is
          - luminanceThreshold: brightness level that triggers the glow (0 = everything glows)
          - mipmapBlur: creates a smoother, higher quality blur
        */}
        <Bloom 
          intensity={1.5} 
          luminanceThreshold={0.1} 
          mipmapBlur 
          radius={0.8}
        />
      </EffectComposer>

      {/* --- SCENE OBJECTS --- */}
      
      {/* 1. Large Cyan Torus Knot (Main interactive element) */}
      <MouseResponsiveShape 
        geometry={<TorusKnot args={[3, 0.6, 200, 20]} />}
        color="#06b6d4" // cyan-500
        scale={1}
        mouseSpeed={0.05} // Slower follow speed for depth
      />

      {/* 2. Smaller Purple Icosahedron (Faster following element) */}
      <MouseResponsiveShape 
        geometry={<Icosahedron args={[1, 1]} />}
        color="#a855f7" // purple-500
        scale={1}
        mouseSpeed={0.15} // Faster follow speed
      />

      {/* 3. Distant Emerald Geometries (Static background clutter) */}
      <points position={[-10, -5, -10]}>
        <icosahedronGeometry args={[2, 4]} />
        <pointsMaterial color="#10b981" size={0.05} toneMapped={false} />
      </points>

    </Canvas>
  );
}