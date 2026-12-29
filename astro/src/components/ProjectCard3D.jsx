import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Icon } from './Icons.jsx';

const ACCENT_MAP = {
  emerald: {
    pill: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
    glow: 'rgba(16, 185, 129, 0.22)',
    ring: 'group-hover:border-emerald-500/50',
    shadow: 'group-hover:shadow-[0_25px_60px_rgba(16,185,129,0.2)]'
  },
  indigo: {
    pill: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/25',
    glow: 'rgba(99, 102, 241, 0.24)',
    ring: 'group-hover:border-indigo-500/50',
    shadow: 'group-hover:shadow-[0_25px_60px_rgba(99,102,241,0.24)]'
  },
  cyan: {
    pill: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
    glow: 'rgba(34, 211, 238, 0.22)',
    ring: 'group-hover:border-cyan-500/50',
    shadow: 'group-hover:shadow-[0_25px_60px_rgba(34,211,238,0.2)]'
  },
  teal: {
    pill: 'text-teal-300 bg-teal-500/10 border-teal-500/25',
    glow: 'rgba(20, 184, 166, 0.22)',
    ring: 'group-hover:border-teal-500/50',
    shadow: 'group-hover:shadow-[0_25px_60px_rgba(20,184,166,0.2)]'
  }
};

function CardVisual({ type }) {
  if (type === 'globe') {
    return (
      <div
        className="pointer-events-none absolute right-6 top-16 md:right-10 md:top-1/2 md:-translate-y-1/2 w-40 h-40 md:w-64 md:h-64 opacity-45 group-hover:opacity-90 transition-all duration-500"
        style={{ transform: 'translateZ(26px)' }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute inset-2 rounded-full border border-emerald-400/30 animate-[spin_22s_linear_infinite]" />
          <div
            className="absolute inset-6 rounded-full border border-cyan-400/30 animate-[spin_16s_linear_infinite_reverse]"
            style={{ transform: 'rotateX(62deg)' }}
          />
          <div
            className="absolute inset-6 rounded-full border border-emerald-300/25"
            style={{ transform: 'rotateY(65deg) rotateX(20deg)' }}
          />
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-transparent border border-emerald-400/30 shadow-[0_0_40px_rgba(16,185,129,0.25)]" />
          <div className="absolute top-6 right-10 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399] animate-pulse" />
          <div className="absolute bottom-9 left-8 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
        </div>
      </div>
    );
  }

  if (type === 'layers') {
    return (
      <div
        className="pointer-events-none absolute right-6 top-16 md:right-8 md:top-16 w-40 h-32 opacity-50 group-hover:opacity-95 transition-all duration-500"
        style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}
      >
        <div className="relative w-full h-full" style={{ transform: 'rotateX(52deg) rotateZ(-28deg)' }}>
          <div className="absolute inset-0 rounded-xl border border-indigo-400/30 bg-indigo-500/10 transition-transform duration-500" />
          <div
            className="absolute inset-0 rounded-xl border border-indigo-300/40 bg-[#121324]/80 transition-transform duration-500"
            style={{ transform: 'translate3d(10px, -10px, 18px)' }}
          />
          <div
            className="absolute inset-0 rounded-xl border border-cyan-300/50 bg-[#0d1021]/90 p-3 flex flex-col justify-between transition-transform duration-500 group-hover:translate-x-4 group-hover:-translate-y-4"
            style={{ transform: 'translate3d(20px, -20px, 36px)' }}
          >
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-16 rounded bg-indigo-400/60" />
              <div className="h-1.5 w-10 rounded bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'radar') {
    return (
      <div
        className="pointer-events-none absolute right-6 top-14 md:right-8 md:top-14 w-36 h-36 opacity-50 group-hover:opacity-95 transition-all duration-500"
        style={{ transform: 'translateZ(28px)' }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transform: 'rotateX(48deg) rotateZ(12deg)' }}
        >
          <div className="absolute inset-1 rounded-full border border-cyan-400/30" />
          <div className="absolute inset-6 rounded-full border border-cyan-400/25 border-dashed animate-[spin_18s_linear_infinite]" />
          <div className="absolute inset-11 rounded-full border border-indigo-400/35" />
          <div
            className="absolute inset-1 rounded-full animate-[spin_5s_linear_infinite]"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(34,211,238,0.38) 0deg, rgba(34,211,238,0) 65deg, transparent 360deg)'
            }}
          />
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_16px_#22d3ee]" />
          <div className="absolute top-6 left-8 w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_10px_#fb7185] animate-ping" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute right-6 top-14 md:right-12 md:top-1/2 md:-translate-y-1/2 w-44 h-36 md:w-72 md:h-52 opacity-45 group-hover:opacity-90 transition-all duration-500"
      style={{ transform: 'translateZ(24px)' }}
    >
      <svg viewBox="0 0 280 180" className="w-full h-full" aria-hidden="true">
        <g stroke="rgba(45, 212, 191, 0.35)" strokeWidth="1.2" fill="none">
          <path d="M35 120 L110 55 L195 95 L250 40" strokeDasharray="4 4" />
          <path d="M35 120 L145 145 L195 95" />
          <path d="M110 55 L145 145 L245 130 L195 95" />
        </g>
        <g>
          <circle cx="35" cy="120" r="6" fill="#2dd4bf" opacity="0.85" />
          <circle cx="110" cy="55" r="8" fill="#6366f1" opacity="0.9" />
          <circle cx="195" cy="95" r="9" fill="#22d3ee" opacity="0.95" />
          <circle cx="145" cy="145" r="6" fill="#10b981" opacity="0.85" />
          <circle cx="250" cy="40" r="5" fill="#a5b4fc" opacity="0.8" />
          <circle cx="245" cy="130" r="5" fill="#5eead4" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}

export default function ProjectCard3D({ project, onSelect, quality = 'high' }) {
  const cardRef = useRef(null);
  const isLarge = project.size === 'large';
  const theme = ACCENT_MAP[project.accent] || ACCENT_MAP.indigo;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(200);
  const mouseY = useMotionValue(150);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${theme.glow}, transparent 75%)`;

  const handleMouseMove = (e) => {
    if (quality === 'lite') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);

    const nx = (px / rect.width) * 2 - 1;
    const ny = (py / rect.height) * 2 - 1;
    rotateX.set(-ny * 6.5);
    rotateY.set(nx * 6.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={isLarge ? 'md:col-span-2' : 'col-span-1'}
      style={{ perspective: 1100 }}
    >
      <motion.article
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d'
        }}
        whileTap={{ scale: 0.99 }}
        aria-label={`Inspect ${project.title} case study`}
        className={`group relative h-full min-h-[340px] md:min-h-[390px] overflow-hidden rounded-2xl bg-[#09090c] border border-white/10 ${theme.ring} shadow-2xl ${theme.shadow} transition-colors duration-300 cursor-pointer flex flex-col focus:outline-none focus:ring-2 focus:ring-indigo-400/70`}
      >
        {/* Dynamic specular spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
        />

        {/* Subtle grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        {/* Theme-specific 3D layered card visual */}
        <CardVisual type={project.previewType} />

        <div
          className="p-6 md:p-10 flex flex-col h-full relative z-10"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="flex justify-between items-start mb-10 md:mb-12"
            style={{ transform: 'translateZ(26px)' }}
          >
            <div
              className={`font-mono text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full border ${theme.pill}`}
            >
              {project.category}
            </div>

            {project.link ? (
              <a
                href={project.link}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open external link for ${project.title}`}
                className="text-zinc-400 hover:text-white transition-all p-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-full group-hover:rotate-12"
              >
                <Icon name="ArrowUpRight" size={18} />
              </a>
            ) : (
              <span className="text-zinc-400 group-hover:text-white transition-all p-3 bg-white/5 group-hover:bg-white/10 border border-white/10 rounded-full group-hover:rotate-12">
                <Icon name="ArrowUpRight" size={18} />
              </span>
            )}
          </div>

          <div
            className="mt-auto relative z-20 max-w-xl"
            style={{ transform: 'translateZ(38px)' }}
          >
            <h3 className="text-2xl md:text-4xl font-semibold text-white tracking-tight mb-3 group-hover:text-indigo-100 transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6 group-hover:text-zinc-300 transition-colors">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium text-zinc-300 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-md border border-white/10 group-hover:border-white/20 transition-colors"
                >
                  {tag}
                </span>
              ))}
              <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-zinc-500 group-hover:text-indigo-300 transition-colors">
                Inspect Specs →
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
