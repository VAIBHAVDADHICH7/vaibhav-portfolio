import React from 'react';
import { PROJECTS } from '../../data/portfolio.js';
import ProjectCard3D from '../ui/ProjectCard3D.jsx';

export default function ProjectsSection({ quality, onSelectProject }) {
  return (
    <section id="work" className="py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-mono text-[10px] md:text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-4">
              Project Archive
            </h2>
            <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
              <span className="text-indigo-500/30 mr-2">02</span>Engineered Interfaces.
            </h3>
          </div>
          <p className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest">
            Select any card to inspect architecture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              quality={quality}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
