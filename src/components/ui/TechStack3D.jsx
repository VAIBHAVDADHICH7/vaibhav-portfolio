import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TECH_STACK } from '../../data/portfolio.js';
import { Icon } from './Icons.jsx';

export default function TechStack3D() {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const rotRef = useRef({ x: 0.2, y: 0 });
  const velRef = useRef({ x: 0.0025, y: 0.0055 });
  const hoveredRef = useRef(false);
  const visibleRef = useRef(false);

  const [selected, setSelected] = useState(TECH_STACK[0]);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Even Fibonacci lattice coordinates on a unit sphere
  const spherePoints = useMemo(() => {
    const n = TECH_STACK.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return TECH_STACK.map((item, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        item,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY
      };
    });
  }, []);

  useEffect(() => {
    const isReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(Boolean(isReduced));
    if (isReduced) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);

    let rafId = 0;

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!visibleRef.current) return;

      const damping = hoveredRef.current ? 0.25 : 1.0;
      rotRef.current.x += velRef.current.x * damping;
      rotRef.current.y += velRef.current.y * damping;

      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);
      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);

      const width = el.clientWidth || 360;
      const radius = Math.min(width * 0.34, 155);

      for (let i = 0; i < spherePoints.length; i++) {
        const node = itemRefs.current[i];
        if (!node) continue;

        const p = spherePoints[i];
        // Rotate around Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const depth = (z2 + 1) * 0.5; // 0 (back) -> 1 (front)
        const scale = 0.72 + depth * 0.45;
        const opacity = 0.28 + depth * 0.72;
        const tx = x1 * radius;
        const ty = y2 * radius * 0.85;

        node.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = String(Math.round(depth * 40));
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [spherePoints]);

  const handlePointerMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    velRef.current.y = nx * 0.018;
    velRef.current.x = -ny * 0.014;
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    velRef.current.x = 0.0025;
    velRef.current.y = 0.0055;
  };

  return (
    <section id="stack" className="py-20 md:py-32 overflow-hidden bg-[#000] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="font-mono text-[10px] md:text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-4">
              Core Dependencies
            </h2>
            <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
              <span className="text-indigo-500/30 mr-2">03</span>The Tech Stack.
            </h3>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
              An interactive 3D constellation of the design tools, frontend frameworks, and engineering systems I work with daily. Move across or select any node to inspect its role.
            </p>

            {/* Active node readout */}
            <div className="p-6 rounded-2xl bg-[#09090c] border border-white/10 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-3 py-1 rounded-full">
                  {selected.category}
                </span>
                <Icon name="Zap" size={16} className="text-indigo-400" />
              </div>
              <div className="text-2xl font-semibold text-white mb-1">{selected.name}</div>
              <div className="text-sm text-zinc-400">{selected.role}</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {reducedMotion ? (
              <div className="flex flex-wrap gap-3 justify-center p-8 rounded-3xl bg-white/[0.02] border border-white/10">
                {TECH_STACK.map((tech) => (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setSelected(tech)}
                    className={`px-4 py-2.5 rounded-xl font-mono text-sm border transition-colors ${
                      selected.name === tech.name
                        ? 'bg-indigo-500/20 border-indigo-400 text-white'
                        : 'bg-[#0a0a0a] border-white/10 text-zinc-300 hover:border-indigo-500/40'
                    }`}
                  >
                    {tech.name}
                  </button>
                ))}
              </div>
            ) : (
              <div
                ref={containerRef}
                onPointerMove={handlePointerMove}
                onPointerEnter={() => {
                  hoveredRef.current = true;
                }}
                onPointerLeave={handlePointerLeave}
                className="relative w-full h-[340px] sm:h-[390px] rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/10 overflow-hidden select-none"
              >
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-indigo-500/15" />
                  <div className="absolute w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-indigo-600/10 blur-3xl" />
                </div>

                {spherePoints.map((pt, i) => {
                  const isActive = selected.name === pt.item.name;
                  return (
                    <button
                      key={pt.item.name}
                      ref={(el) => {
                        itemRefs.current[i] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setSelected(pt.item)}
                      onClick={() => setSelected(pt.item)}
                      style={{ left: '50%', top: '50%' }}
                      className={`absolute px-4 py-2 rounded-xl font-mono text-xs sm:text-sm whitespace-nowrap border backdrop-blur-md transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-indigo-500/25 border-indigo-400 text-white shadow-[0_0_24px_rgba(99,102,241,0.45)]'
                          : 'bg-[#0a0a0f]/90 border-white/15 text-zinc-300 hover:border-cyan-400/60 hover:text-white'
                      }`}
                    >
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2 align-middle" />
                      {pt.item.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
