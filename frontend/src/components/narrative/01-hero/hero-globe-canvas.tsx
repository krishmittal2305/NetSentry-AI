"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const GLOBAL_SOC_HUBS: { position: [number, number, number]; isThreat?: boolean }[] = [
  { position: [1.8, 0.9, 1.2] },
  { position: [-1.6, 1.1, 1.4] },
  { position: [2.1, 0.4, -1.5] },
  { position: [1.2, 1.5, -1.8] },
  { position: [-2.2, -0.6, -1.2] },
  { position: [0.5, -2.1, 1.2] },
  { position: [-0.9, -1.8, -1.6] },
  { position: [1.5, -1.2, 1.9], isThreat: true },
  { position: [-1.4, 0.3, 2.1] },
  { position: [0.8, 2.0, 0.5] },
  { position: [-0.5, -0.8, 2.3] },
  { position: [2.0, -0.3, -0.8], isThreat: true },
];

/** Traveling data packet along a geodesic edge */
function TravelingPacket({
  start,
  end,
  speed,
  color,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const progress = useRef(Math.random()); // random start offset

  useFrame((_, delta) => {
    progress.current += delta * speed;
    if (progress.current > 1) progress.current = 0;

    if (ref.current) {
      ref.current.position.lerpVectors(start, end, progress.current);
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </mesh>
  );
}

function NetworkSphere() {
  const groupRef = useRef<THREE.Group>(null);

  const { lines, packets } = useMemo(() => {
    const segments: { from: THREE.Vector3; to: THREE.Vector3 }[] = [];
    const pkts: { from: THREE.Vector3; to: THREE.Vector3; isThreat: boolean }[] = [];

    for (let i = 0; i < GLOBAL_SOC_HUBS.length; i++) {
      for (let j = i + 1; j < GLOBAL_SOC_HUBS.length; j++) {
        const p1 = new THREE.Vector3(...GLOBAL_SOC_HUBS[i].position);
        const p2 = new THREE.Vector3(...GLOBAL_SOC_HUBS[j].position);
        const dist = p1.distanceTo(p2);
        if (dist < 3.6) {
          segments.push({ from: p1, to: p2 });
          // ~30% of edges get a traveling packet
          if (Math.random() < 0.3) {
            pkts.push({
              from: p1,
              to: p2,
              isThreat: !!(GLOBAL_SOC_HUBS[i].isThreat || GLOBAL_SOC_HUBS[j].isThreat),
            });
          }
        }
      }
    }
    return { lines: segments, packets: pkts };
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0002) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe sphere shell */}
      <mesh>
        <sphereGeometry args={[2.5, 48, 48]} />
        <meshBasicMaterial color="#0f172a" wireframe transparent opacity={0.08} />
      </mesh>

      {/* Atmospheric outer glow */}
      <mesh scale={1.08}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial color="#4facfe" transparent opacity={0.03} side={THREE.BackSide} />
      </mesh>

      {/* Hub nodes */}
      {GLOBAL_SOC_HUBS.map((hub, idx) => {
        const color = hub.isThreat ? "#ef4444" : "#4facfe";
        return (
          <group key={idx} position={hub.position}>
            {/* Glow aura */}
            <mesh>
              <sphereGeometry args={[0.18, 16, 16]} />
              <meshBasicMaterial color={color} transparent opacity={0.15} />
            </mesh>
            {/* Core dot */}
            <mesh>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}

      {/* Edge lines */}
      {lines.map((seg, i) => {
        const points = [seg.from, seg.to];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <lineSegments key={`l-${i}`} geometry={geo}>
            <lineBasicMaterial color="#4facfe" transparent opacity={0.12} />
          </lineSegments>
        );
      })}

      {/* Traveling data packets */}
      {packets.map((pkt, i) => (
        <TravelingPacket
          key={`p-${i}`}
          start={pkt.from}
          end={pkt.to}
          speed={0.15 + Math.random() * 0.1}
          color={pkt.isThreat ? "#ef4444" : "#10b981"}
        />
      ))}
    </group>
  );
}

/**
 * 3D Network Globe — larger atmospheric orb with animated traveling packets.
 * Used as a full-viewport backdrop in the hero section.
 */
export function HeroGlobeCanvas() {
  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4facfe" />
        <pointLight position={[-8, -8, -8]} intensity={0.5} color="#10b981" />
        <NetworkSphere />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.3}
          autoRotate
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  );
}
