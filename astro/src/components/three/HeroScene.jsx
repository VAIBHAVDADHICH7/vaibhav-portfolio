import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  void main() {
    vec3 pos = position;
    float wave1 = sin(pos.x * 2.4 + uTime * 1.1) * cos(pos.y * 2.2 - uTime * 0.9);
    float wave2 = sin(pos.z * 3.1 + uTime * 1.5) * 0.5;
    float shock = sin(length(pos.xy) * 6.0 - uTime * 6.0) * uPulse * 0.14;
    float disp = (wave1 * 0.08 + wave2 * 0.05) + shock;

    pos += normal * disp;
    vDisplacement = disp;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);

    vec3 deepObsidian = vec3(0.02, 0.03, 0.07);
    vec3 indigo = vec3(0.39, 0.40, 0.95);
    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 emerald = vec3(0.06, 0.73, 0.51);

    float shift = 0.5 + 0.5 * sin(uTime * 0.6 + vDisplacement * 14.0);
    vec3 rimColor = mix(indigo, cyan, shift);
    rimColor = mix(rimColor, emerald, smoothstep(0.04, 0.12, vDisplacement) * 0.55);

    vec3 color = mix(deepObsidian, rimColor, fresnel * 0.95);
    color += rimColor * uPulse * 0.35;

    float alpha = 0.38 + fresnel * 0.55;
    gl_FragColor = vec4(color, alpha);
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    float angle = uTime * 0.08;
    float s = sin(angle);
    float c = cos(angle);
    pos.xz = mat2(c, -s, s, c) * pos.xz;
    pos.y += sin(uTime * 0.9 + position.x * 1.5) * 0.08;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aScale * uPixelRatio * (110.0 / max(-mvPosition.z, 1.0)), 2.0, 26.0);
    vAlpha = smoothstep(14.0, 4.0, -mvPosition.z) * 0.85;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.0);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

function seededValue(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function LivingCore({ pointerRef, pulseRef, quality }) {
  const groupRef = useRef(null);
  const cageRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  const particleCount = quality === 'lite' ? 140 : 280;
  const coreDetail = quality === 'lite' ? 3 : 5;

  const coreMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPulse: { value: 0 }
        },
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false
      }),
    []
  );

  const { particleGeometry, particleMaterial } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const palette = [
      new THREE.Color('#6366f1'),
      new THREE.Color('#22d3ee'),
      new THREE.Color('#10b981')
    ];

    for (let i = 0; i < particleCount; i++) {
      const r1 = seededValue(i * 3 + 1);
      const r2 = seededValue(i * 3 + 2);
      const r3 = seededValue(i * 3 + 3);

      const radius = 2.3 + r1 * 2.9;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1) * 0.65 + Math.PI * 0.175;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.65;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      scales[i] = 0.6 + r1 * 1.4;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) }
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    return { particleGeometry: geometry, particleMaterial: material };
  }, [particleCount]);

  useEffect(() => {
    return () => {
      coreMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, [coreMaterial, particleGeometry, particleMaterial]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);

    pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, 0, clampedDelta * 2.5);
    coreMaterial.uniforms.uTime.value = t;
    coreMaterial.uniforms.uPulse.value = pulseRef.current;
    particleMaterial.uniforms.uTime.value = t;

    const targetRotY = pointerRef.current.x * 0.45;
    const targetRotX = -pointerRef.current.y * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY + t * 0.12,
        clampedDelta * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        clampedDelta * 3
      );
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.12;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= clampedDelta * 0.18;
      cageRef.current.rotation.z += clampedDelta * 0.08;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += clampedDelta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= clampedDelta * 0.16;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      {/* Organic shader-driven core */}
      <mesh material={coreMaterial}>
        <icosahedronGeometry args={[1.42, coreDetail]} />
      </mesh>

      {/* Geodesic wireframe cage */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.88, 1]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Precision orbital ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, Math.PI * 0.15, 0]}>
        <torusGeometry args={[2.35, 0.012, 10, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>

      {/* Precision orbital ring 2 */}
      <mesh ref={ring2Ref} rotation={[-Math.PI * 0.32, Math.PI * 0.28, 0]}>
        <torusGeometry args={[2.72, 0.009, 10, 96]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.35} />
      </mesh>

      {/* Bioluminescent particle field */}
      <points geometry={particleGeometry} material={particleMaterial} />
    </group>
  );
}

export default function HeroScene({ isVisible = true, quality = 'high', pulseSignal = 0 }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const pulseRef = useRef(0);

  useEffect(() => {
    if (pulseSignal > 0) {
      pulseRef.current = 1.0;
    }
  }, [pulseSignal]);

  useEffect(() => {
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div
      className="w-full h-full cursor-pointer"
      onClick={() => {
        pulseRef.current = 1.0;
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isVisible ? 'always' : 'demand'}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <ambientLight intensity={0.4} />
        <LivingCore pointerRef={pointerRef} pulseRef={pulseRef} quality={quality} />
      </Canvas>
    </div>
  );
}
