import React, { lazy, useState } from 'react';
import { COMPETENCIES } from '../../data/portfolio.js';
import { Icon } from '../ui/Icons.jsx';
import CanvasWrapper from '../three/CanvasWrapper.jsx';

const CompetencyScene = lazy(() => import('../three/CompetencyScene.jsx'));

function CompetencyFallback() {
  return (
    <div className="relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[380px] md:h-[380px]">
      <div className="absolute inset-0 border border-white/10 rounded-full" />
      <div className="absolute inset-8 border border-white/5 rounded-full" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500/25 to-cyan-500/20 blur-xl" />
        <Icon name="ShieldCheck" size={48} className="absolute text-indigo-400 opacity-85" />
      </div>
    </div>
  );
}

export default function CompetencySection() {
  const [activePillar, setActivePillar] = useState(null);

  return (
    <section id="services" className="py-20 md:py-32 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 md:gap-20 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6 tracking-tight text-white">
            <span className="text-indigo-500/30 mr-2">04</span>The Engineering <br />
            Designer Edge.
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-10 max-w-md">
            True innovation happens at the intersection of discipline. My technical background ensures that every design is not just beautiful, but highly feasible and scalable.
          </p>

          <div className="space-y-4">
            {COMPETENCIES.map((skill, i) => {
              const isSelected = activePillar === i;
              return (
                <div
                  key={skill.id}
                  onMouseEnter={() => setActivePillar(i)}
                  onMouseLeave={() => setActivePillar(null)}
                  onFocus={() => setActivePillar(i)}
                  tabIndex={0}
                  className={`group flex gap-4 md:gap-6 p-4 rounded-2xl border transition-all duration-300 cursor-default ${
                    isSelected
                      ? 'bg-white/[0.04] border-indigo-500/40 shadow-[0_10px_30px_rgba(79,70,229,0.12)]'
                      : 'bg-transparent border-transparent hover:border-white/10'
                  }`}
                >
                  <div className="text-indigo-400 font-mono text-sm mt-0.5">{skill.id}</div>
                  <div>
                    <h4 className="text-white font-medium mb-1 text-sm md:text-base">
                      {skill.title}
                    </h4>
                    <p className="text-zinc-500 text-xs md:text-sm leading-relaxed">{skill.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <CanvasWrapper
            fallback={<CompetencyFallback />}
            className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[420px] md:h-[420px]"
          >
            {({ isVisible }) => (
              <CompetencyScene activePillar={activePillar} isVisible={isVisible} />
            )}
          </CanvasWrapper>
          <div className="pointer-events-none absolute -bottom-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Interactive 3D Core • Hover pillars to shift
          </div>
        </div>
      </div>
    </section>
  );
}
