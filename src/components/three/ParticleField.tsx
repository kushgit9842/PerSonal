"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
  size?: number;
  radius?: number;
}

export default function ParticleField({
  count = 2000,
  size = 0.003,
  radius = 4,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Generate particle positions in a sphere
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const colorA = new THREE.Color("#3b82f6"); // Electric blue
    const colorB = new THREE.Color("#8b5cf6"); // Violet
    const colorC = new THREE.Color("#06b6d4"); // Cyan

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Distribute in a sphere with slight clustering
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.cbrt(Math.random());

      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = r * Math.cos(phi);

      // Random color mix between the three accent colors
      const t = Math.random();
      const color =
        t < 0.33
          ? colorA.clone().lerp(colorB, t * 3)
          : t < 0.66
            ? colorB.clone().lerp(colorC, (t - 0.33) * 3)
            : colorC.clone().lerp(colorA, (t - 0.66) * 3);

      col[i3] = color.r;
      col[i3 + 1] = color.g;
      col[i3 + 2] = color.b;
    }

    return [pos, col];
  }, [count, radius]);

  // Animate particles — slow cosmic drift + mouse parallax
  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = Math.sin(time * 0.02) * 0.1;

    // Parallax drift toward pointer — depth-of-field feel
    if (groupRef.current) {
      const targetX = state.pointer.x * 0.4;
      const targetY = state.pointer.y * 0.25;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        0.03
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.03
      );
    }

    // Subtle wave motion on particles
    const posArray = pointsRef.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = positions[i3];
      const y = positions[i3 + 1];
      const z = positions[i3 + 2];

      posArray[i3] = x + Math.sin(time * 0.3 + y * 2) * 0.02;
      posArray[i3 + 1] = y + Math.cos(time * 0.2 + x * 2) * 0.02;
      posArray[i3 + 2] = z + Math.sin(time * 0.25 + x * y) * 0.02;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={size}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
