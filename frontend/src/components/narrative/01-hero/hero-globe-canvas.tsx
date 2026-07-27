"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface HubNode {
  position: [number, number, number];
  label: string;
  isThreat?: boolean;
}

const GLOBAL_SOC_HUBS: HubNode[] = [
  { position: [1.8, 0.9, 1.2], label: "LONDON_SOC" },
  { position: [-1.6, 1.1, 1.4], label: "NYC_CORE" },
  { position: [2.1, 0.4, -1.5], label: "TOKYO_EDGE" },
  { position: [1.2, 1.5, -1.8], label: "FRANKFURT_GW" },
  { position: [-2.2, -0.6, -1.2], label: "SYDNEY_NODE" },
  { position: [0.5, -2.1, 1.2], label: "SAO_PAULO_HUB" },
  { position: [-0.9, -1.8, -1.6], label: "SINGAPORE_HQ" },
  { position: [1.5, -1.2, 1.9], label: "ZURICH_VAULT", isThreat: true },
];

function NetworkSphereGeometry() {
  const sphereRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Generate geodesic lines between hubs
  const lines = useMemo(() => {
    const segments: [number, number, number][][] = [];
    for (let i = 0; i < GLOBAL_SOC_HUBS.length; i++) {
      for (let j = i + 1; j < GLOBAL_SOC_HUBS.length; j++) {
        const p1 = new THREE.Vector3(...GLOBAL_SOC_HUBS[i].position);
        const p2 = new THREE.Vector3(...GLOBAL_SOC_HUBS[j].position);
        const dist = p1.distanceTo(p2);
        if (dist < 4.2) {
          segments.push([
            GLOBAL_SOC_HUBS[i].position,
            GLOBAL_SOC_HUBS[j].position,
          ]);
        }
      }
    }
    return segments;
  }, []);

  // Animate slow orbital drift
  useFrame((_, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.12;
      sphereRef.current.rotation.x = Math.sin(Date.now() * 0.0003) * 0.15;
    }
  });

  return (
    <group ref={sphereRef}>
      {/* Translucent inner sphere wireframe */}
      <mesh>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#0f172a"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Atmospheric Outer Corona */}
      <mesh scale={1.05}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#4facfe"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Connected SOC Nodes */}
      {GLOBAL_SOC_HUBS.map((hub, idx) => {
        const isHovered = hoveredNode === hub.label;
        const color = hub.isThreat ? "#ef4444" : isHovered ? "#38bdf8" : "#4facfe";
        const size = isHovered ? 0.16 : 0.11;

        return (
          <group key={hub.label} position={hub.position}>
            {/* Glowing outer aura */}
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredNode(hub.label);
              }}
              onPointerOut={() => setHoveredNode(null)}
            >
              <sphereGeometry args={[size * 1.8, 16, 16]} />
              <meshBasicMaterial
                color={color}
                transparent
                opacity={0.25}
              />
            </mesh>
            {/* Core sphere */}
            <mesh>
              <sphereGeometry args={[size, 16, 16]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}

      {/* Fiber Lines connecting nodes */}
      {lines.map((segment, index) => {
        const points = segment.map((coord) => new THREE.Vector3(...coord));
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: "#4facfe",
          transparent: true,
          opacity: 0.22,
        });
        const lineObj = new THREE.Line(geometry, material);

        return <primitive key={`line-${index}`} object={lineObj} />;
      })}
    </group>
  );
}

/**
 * Three.js / React Three Fiber interactive 3D network sphere with connected SOC hubs,
 * traveling packets, and orbital camera drift.
 */
export function HeroGlobeCanvas() {
  return (
    <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[620px] flex items-center justify-center cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#4facfe" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#10b981" />
        <NetworkSphereGeometry />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.4}
          autoRotate={false}
        />
      </Canvas>

      {/* Subtle overlay indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/60 border border-sky-400/20 backdrop-blur-md text-[11px] font-mono text-slate-400 select-none pointer-events-none">
        ORBITAL VIEW — DRAG TO ROTATE
      </div>
    </div>
  );
}
