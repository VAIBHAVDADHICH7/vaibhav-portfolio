import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SECTION_COLORS = [
  '#6366f1', // Hero
  '#22d3ee', // Process
  '#10b981', // Work / Archive
  '#818cf8', // Stack
  '#38bdf8', // Engineering Edge
  '#a78bfa', // Timeline
  '#2dd4bf'  // Contact
];

function QuantumOrb({ activeSection = 0, hovered = false }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const lightRef = useRef(null);
  const coreMatRef = useRef(null);
  const ring1MatRef = useRef(null);

  const targetColor = useMemo(() => new THREE.Color(SECTION_COLORS[0]), []);
  const currentColor = useMemo(() => new THREE.Color(SECTION_COLORS[0]), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = hovered ? 2.1 : 1.0;

    const hex = SECTION_COLORS[activeSection % SECTION_COLORS.length] || SECTION_COLORS[0];
    targetColor.set(hex);
    currentColor.lerp(targetColor, dt * 4);

    if (lightRef.current) lightRef.current.color.copy(currentColor);
    if (coreMatRef.current) coreMatRef.current.emissive.copy(currentColor);
    if (ring1MatRef.current) ring1MatRef.current.color.copy(currentColor);

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.45 * speed;
      groupRef.current.rotation.x = Math.sin(t * 0.9) * 0.22;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.9 * speed;
      coreRef.current.rotation.z += dt * 0.45 * speed;
      const pulse = hovered ? 1.08 + Math.sin(t * 6) * 0.05 : 1 + Math.sin(t * 2.2) * 0.03;
      coreRef.current.scale.setScalar(pulse);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 1.15 * speed;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= dt * 0.95 * speed;
      ring2Ref.current.rotation.y += dt * 0.65 * speed;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 4]} intensity={1.6} color="#ffffff" />
      <pointLight ref={lightRef} position={[0, 0, 3]} intensity={18} color="#6366f1" />

      <group ref={groupRef}>
        {/* Inner glowing faceted quantum core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.64, 0]} />
          <meshStandardMaterial
            ref={coreMatRef}
            color="#0f172a"
            metalness={0.88}
            roughness={0.16}
            emissive="#6366f1"
            emissiveIntensity={1.15}
          />
        </mesh>

        {/* Outer holographic wireframe shield */}
        <mesh>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshBasicMaterial color="#e0e7ff" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Precision orbital ring 1 + micro-satellite */}
        <group ref={ring1Ref} rotation={[Math.PI * 0.35, 0.4, 0]}>
          <mesh>
            <torusGeometry args={[1.18, 0.03, 10, 48]} />
            <meshBasicMaterial ref={ring1MatRef} color="#22d3ee" transparent opacity={0.85} />
          </mesh>
          <mesh position={[1.18, 0, 0]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Precision orbital ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI * 0.38, -0.5, 0]}>
          <torusGeometry args={[1.42, 0.02, 10, 48]} />
          <meshBasicMaterial color="#a5b4fc" transparent opacity={0.45} />
        </mesh>
      </group>
    </>
  );
}

export default function NavCoreScene({ activeSection = 0, hovered = false, isVisible = true }) {
  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'demand'}
        camera={{ position: [0, 0, 4.1], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <QuantumOrb activeSection={activeSection} hovered={hovered} />
      </Canvas>
    </div>
  );
}
