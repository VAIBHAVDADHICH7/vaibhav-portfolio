import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PILLAR_COLORS = ['#6366f1', '#22d3ee', '#10b981'];

function GyroscopeArtifact({ activePillar = null, pointerRef }) {
  const rootRef = useRef(null);
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const coreRef = useRef(null);
  const coreWireRef = useRef(null);
  const lightRef = useRef(null);
  const emissiveMatRef = useRef(null);
  const wireMatRef = useRef(null);

  const targetColor = useMemo(() => new THREE.Color(PILLAR_COLORS[0]), []);
  const currentColor = useMemo(() => new THREE.Color(PILLAR_COLORS[0]), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const boost = activePillar !== null ? 1.8 : 1.0;

    const hex = PILLAR_COLORS[activePillar ?? 0] || PILLAR_COLORS[0];
    targetColor.set(hex);
    currentColor.lerp(targetColor, dt * 4);

    if (lightRef.current) {
      lightRef.current.color.copy(currentColor);
    }
    if (emissiveMatRef.current) {
      emissiveMatRef.current.emissive.copy(currentColor);
    }
    if (wireMatRef.current) {
      wireMatRef.current.color.copy(currentColor);
    }

    if (rootRef.current) {
      const targetTiltX =
        -pointerRef.current.y * 0.35 + (activePillar !== null ? (activePillar - 1) * 0.22 : 0);
      const targetTiltY = pointerRef.current.x * 0.45 + (activePillar ?? 0) * 0.35;

      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetTiltX, dt * 4);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetTiltY, dt * 4);
      rootRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.32 * boost;
      outerRingRef.current.rotation.x = Math.PI * 0.28 + Math.sin(t * 0.4) * 0.15;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * 0.45 * boost;
      midRingRef.current.rotation.z += dt * 0.18 * boost;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.55 * boost;
      innerRingRef.current.rotation.y += dt * 0.25 * boost;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.65 * boost;
      coreRef.current.rotation.x += dt * 0.3;
    }
    if (coreWireRef.current) {
      coreWireRef.current.rotation.y += dt * 0.4 * boost;
      coreWireRef.current.rotation.z -= dt * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
      <pointLight ref={lightRef} position={[3, 3, 4]} intensity={32} color="#6366f1" />
      <pointLight position={[-4, -3, 2]} intensity={18} color="#22d3ee" />

      <group ref={rootRef}>
        {/* Outer gimbal ring + 2 satellites */}
        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[2.05, 0.022, 16, 96]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[2.05, 0, 0]}>
            <octahedronGeometry args={[0.1, 0]} />
            <meshStandardMaterial
              ref={emissiveMatRef}
              color="#ffffff"
              emissive="#6366f1"
              emissiveIntensity={1.6}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[-2.05, 0, 0]}>
            <octahedronGeometry args={[0.08, 0]} />
            <meshBasicMaterial color="#e4e4e7" />
          </mesh>
        </group>

        {/* Middle tilted gimbal ring */}
        <group ref={midRingRef} rotation={[Math.PI * 0.45, Math.PI * 0.2, 0]}>
          <mesh>
            <torusGeometry args={[1.62, 0.018, 14, 84]} />
            <meshStandardMaterial color="#52525b" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.62, 0]}>
            <icosahedronGeometry args={[0.08, 0]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
        </group>

        {/* Inner energetic ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI * 0.3, Math.PI * 0.35, 0]}>
          <torusGeometry args={[1.22, 0.012, 12, 72]} />
          <meshBasicMaterial ref={wireMatRef} color="#6366f1" transparent opacity={0.75} />
        </mesh>

        {/* Central faceted crystal core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.92}
            roughness={0.14}
            emissive="#312e81"
            emissiveIntensity={0.65}
          />
        </mesh>

        {/* Outer wireframe shield cage */}
        <mesh ref={coreWireRef}>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshBasicMaterial color="#a5b4fc" wireframe transparent opacity={0.35} />
        </mesh>
      </group>
    </>
  );
}

export default function CompetencyScene({ activePillar = null, isVisible = true }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className="w-full h-full"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'demand'}
        camera={{ position: [0, 0, 5.4], fov: 44 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <GyroscopeArtifact activePillar={activePillar} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
