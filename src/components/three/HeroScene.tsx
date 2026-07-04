"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  scrollProgress: number;
}

interface ShapeData {
  geometry: THREE.BufferGeometry;
  color: string;
  opacity: number;
  z: number;
  margin: number;
  pos: THREE.Vector2;
  vel: THREE.Vector2;
  rotSpeed: THREE.Vector3;
}

const SHAPE_CONFIGS: Array<{
  geometry: THREE.BufferGeometry;
  color: string;
  opacity: number;
  z: number;
  margin: number;
}> = [
  { geometry: new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.9, 1)), color: "#3b82f6", opacity: 0.35, z: -2.4, margin: 0.9 },
  { geometry: new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.55, 0)), color: "#06b6d4", opacity: 0.3, z: -2.8, margin: 0.55 },
  { geometry: new THREE.EdgesGeometry(new THREE.TetrahedronGeometry(0.6, 0)), color: "#8b5cf6", opacity: 0.32, z: -2.6, margin: 0.6 },
  { geometry: new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(0.5, 0)), color: "#3b82f6", opacity: 0.28, z: -2.5, margin: 0.5 },
  { geometry: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.7, 0.7, 0.7)), color: "#06b6d4", opacity: 0.26, z: -3.5, margin: 0.55 },
  { geometry: new THREE.EdgesGeometry(new THREE.TorusGeometry(0.45, 0.18, 8, 24)), color: "#8b5cf6", opacity: 0.28, z: -3.4, margin: 0.6 },
  { geometry: new THREE.EdgesGeometry(new THREE.ConeGeometry(0.5, 0.9, 6)), color: "#3b82f6", opacity: 0.3, z: -3.0, margin: 0.55 },
  { geometry: new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.4, 0.4, 0.8, 8)), color: "#06b6d4", opacity: 0.26, z: -2.9, margin: 0.5 },
  { geometry: new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.6, 0)), color: "#8b5cf6", opacity: 0.3, z: -3.2, margin: 0.6 },
  { geometry: new THREE.EdgesGeometry(new THREE.TorusGeometry(0.3, 0.1, 6, 16)), color: "#3b82f6", opacity: 0.28, z: -2.7, margin: 0.4 },
  { geometry: new THREE.EdgesGeometry(new THREE.TorusKnotGeometry(0.32, 0.11, 64, 8)), color: "#ec4899", opacity: 0.3, z: -3.1, margin: 0.55 },
  { geometry: new THREE.EdgesGeometry(new THREE.RingGeometry(0.3, 0.5, 16)), color: "#06b6d4", opacity: 0.28, z: -2.6, margin: 0.5 },
  { geometry: new THREE.EdgesGeometry(new THREE.SphereGeometry(0.5, 6, 4)), color: "#3b82f6", opacity: 0.3, z: -3.3, margin: 0.5 },
  { geometry: new THREE.EdgesGeometry(new THREE.CapsuleGeometry(0.25, 0.5, 4, 8)), color: "#8b5cf6", opacity: 0.28, z: -2.9, margin: 0.45 },
  { geometry: new THREE.EdgesGeometry(new THREE.PlaneGeometry(0.8, 0.8)), color: "#ec4899", opacity: 0.26, z: -2.5, margin: 0.55 },
  { geometry: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.45, 1.0, 0.45)), color: "#06b6d4", opacity: 0.26, z: -3.6, margin: 0.55 },
  { geometry: new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.85, 2)), color: "#3b82f6", opacity: 0.3, z: -2.3, margin: 0.85 },
  { geometry: new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(0.7, 1)), color: "#8b5cf6", opacity: 0.28, z: -3.0, margin: 0.7 },
  { geometry: new THREE.EdgesGeometry(new THREE.ConeGeometry(0.32, 1.1, 4)), color: "#06b6d4", opacity: 0.3, z: -2.8, margin: 0.55 },
];

// A field of small wireframe line-art shapes that drift freely and rebound
// off the edges of the viewport, like objects bouncing inside a box.
function BouncingShapes({ scrollProgress }: SceneProps) {
  const { camera, size } = useThree();
  const meshRefs = useRef<(THREE.Object3D | null)[]>([]);

  const shapes = useMemo<ShapeData[]>(
    () =>
      SHAPE_CONFIGS.map((config) => ({
        ...config,
        pos: new THREE.Vector2(
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 3.2
        ),
        vel: new THREE.Vector2(
          (Math.random() - 0.5) * 1.6,
          (Math.random() - 0.5) * 1.6
        ),
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7
        ),
      })),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const perspectiveCamera = camera as THREE.PerspectiveCamera;
    const scale = THREE.MathUtils.lerp(1, 0.6, scrollProgress);

    shapes.forEach((shape, i) => {
      const mesh = meshRefs.current[i];
      if (!mesh) return;

      // Visible half-width/height at this shape's depth, for wall-bounce bounds
      const distance = perspectiveCamera.position.z - shape.z;
      const vFov = (perspectiveCamera.fov * Math.PI) / 180;
      const halfHeight = Math.tan(vFov / 2) * distance;
      const halfWidth = halfHeight * (size.width / size.height);

      const maxX = Math.max(0.1, halfWidth - shape.margin);
      const maxY = Math.max(0.1, halfHeight - shape.margin);

      shape.pos.x += shape.vel.x * dt;
      shape.pos.y += shape.vel.y * dt;

      if (shape.pos.x > maxX) {
        shape.pos.x = maxX;
        shape.vel.x *= -1;
      } else if (shape.pos.x < -maxX) {
        shape.pos.x = -maxX;
        shape.vel.x *= -1;
      }

      if (shape.pos.y > maxY) {
        shape.pos.y = maxY;
        shape.vel.y *= -1;
      } else if (shape.pos.y < -maxY) {
        shape.pos.y = -maxY;
        shape.vel.y *= -1;
      }

      mesh.position.set(shape.pos.x, shape.pos.y, shape.z);
      mesh.rotation.x += shape.rotSpeed.x * dt;
      mesh.rotation.y += shape.rotSpeed.y * dt;
      mesh.rotation.z += shape.rotSpeed.z * dt;
      mesh.scale.setScalar(scale);
    });
  });

  return (
    <>
      {shapes.map((shape, i) => (
        <lineSegments
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          geometry={shape.geometry}
        >
          <lineBasicMaterial
            color={shape.color}
            transparent
            opacity={shape.opacity}
          />
        </lineSegments>
      ))}
    </>
  );
}

// Camera rig — reacts to mouse position and scroll depth for parallax
function CameraRig({ scrollProgress }: SceneProps) {
  const { camera } = useThree();

  useFrame((state) => {
    const targetX = state.pointer.x * 0.4;
    const targetY = state.pointer.y * 0.2;
    const targetZ = 5 + scrollProgress * 2.5;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function HeroScene({ scrollProgress = 0 }: Partial<SceneProps>) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: Math.max(0, 1 - scrollProgress * 1.4),
        transition: "opacity 0.1s linear",
      }}
    >
      {/* Camera parallax + scroll depth */}
      <CameraRig scrollProgress={scrollProgress} />

      {/* 10 wireframe shapes bouncing off the viewport edges */}
      <BouncingShapes scrollProgress={scrollProgress} />
    </Canvas>
  );
}
