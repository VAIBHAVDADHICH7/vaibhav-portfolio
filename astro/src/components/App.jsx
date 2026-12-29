import React, { lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  CERTIFICATIONS,
  COMPETENCIES,
  EXPERIENCE,
  ME,
  PROCESS_STEPS,
  PROJECTS
} from '../data/portfolio.js';
import { Icon } from './Icons.jsx';
import CanvasWrapper from './three/CanvasWrapper.jsx';
import ProjectCard3D from './ProjectCard3D.jsx';
import ProjectModal from './ProjectModal.jsx';
import TechStack3D from './TechStack3D.jsx';
import CommandPalette from './CommandPalette.jsx';
import FuturisticNav from './FuturisticNav.jsx';

const HeroScene = lazy(() => import('./three/HeroScene.jsx'));
const CompetencyScene = lazy(() => import('./three/CompetencyScene.jsx'));

const PARTICLES = Array.from({ length: 16 }, (_, i) => {
  const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const s2 = Math.sin((i + 1) * 78.233) * 43758.5453;
  const s3 = Math.sin((i + 1) * 39.425) * 43758.5453;
  const frac = (n) => Number((n - Math.floor(n)).toFixed(4));
  return {
    id: i,
    left: `${(frac(s1) * 100).toFixed(2)}%`,
    top: `${(frac(s2) * 100).toFixed(2)}%`,
    duration: 18 + frac(s3) * 12,
    delay: frac(s1 + s2) * 5
  };
});

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 35, stiffness: 450, mass: 0.4 });
  const smoothY = useSpring(cursorY, { damping: 35, stiffness: 450, mass: 0.4 });
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setEnabled(true);

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    const handleOver = (e) => {
      const interactive = e.target.closest('button, a, [role="button"], input');
      setIsHovering(Boolean(interactive));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block"
      style={{ x: smoothX, y: smoothY }}
    >
      <div className="relative">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{
              scale: isHovering ? 1.75 : 1,
              opacity: isHovering ? 0.55 : 0.85,
              backgroundColor: isHovering
                ? 'rgba(129, 140, 248, 0.22)'
                : 'rgba(129, 140, 248, 0)'
            }}
            transition={{ duration: 0.2 }}
            className="w-8 h-8 border-2 border-indigo-400 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          />
        </div>
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]" />
      </div>
    </motion.div>
  );
};

const MagneticLink = ({ children, className = '', ...props }) => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 250, damping: 18 });
  const sy = useSpring(my, { stiffness: 250, damping: 18 });

  const handleMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    mx.set(dx * 0.22);
    my.set(dy * 0.22);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      className={className}
      {...props}
    >
      {children}
    </motion.a>
  );
};

const PremiumBackground = () => (
  <div className="fixed inset-0 z-[-1] bg-[#030303] pointer-events-none overflow-hidden">
    {PARTICLES.map((p) => (
      <motion.div
        key={p.id}
        className="absolute w-1 h-1 bg-indigo-500/40 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.8)] will-change-transform"
        style={{ left: p.left, top: p.top }}
        animate={{ y: [0, -150], opacity: [0, 0.9, 0], scale: [0.5, 1.2, 0.5] }}
        transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
      />
    ))}

    <motion.div
      animate={{
        x: ['-8%', '8%', '-8%'],
        y: ['-8%', '8%', '-8%'],
        scale: [1, 1.15, 1],
        opacity: [0.25, 0.42, 0.25]
      }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[-10%] left-1/4 w-[760px] h-[560px] bg-indigo-600/20 blur-[150px] rounded-full will-change-transform"
    />
    <motion.div
      animate={{
        x: ['8%', '-8%', '8%'],
        y: ['8%', '-8%', '8%'],
        scale: [1, 1.2, 1],
        opacity: [0.18, 0.35, 0.18]
      }}
      transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute bottom-[-10%] right-1/4 w-[600px] h-[600px] bg-cyan-600/15 blur-[150px] rounded-full will-change-transform"
    />

    <div
      className="absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage:
          'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
        backgroundSize: '36px 36px'
      }}
    />
  </div>
);

const HeroFallback = () => (
  <div className="w-full h-full flex items-center justify-center pointer-events-none">
    <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-indigo-500/20 flex items-center justify-center">
      <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-500/10 to-emerald-500/15 blur-2xl" />
    </div>
  </div>
);

const Hero = ({ quality, onOpenPalette }) => {
  const [pulseSignal, setPulseSignal] = useState(0);

  return (
    <section
      id="about"
      onClick={() => setPulseSignal((n) => n + 1)}
      className="relative min-h-screen flex items-center justify-center pt-28 pb-12 px-6 overflow-hidden"
    >
      {/* Real-time WebGL 3D Core */}
      <CanvasWrapper
        eager
        fallback={<HeroFallback />}
        className="absolute inset-0 z-0 opacity-90"
      >
        {({ isVisible }) => (
          <HeroScene isVisible={isVisible} quality={quality} pulseSignal={pulseSignal} />
        )}
      </CanvasWrapper>

      {/* Subtle readability vignette behind hero typography */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(3,3,5,0.68) 0%, rgba(3,3,5,0.28) 45%, transparent 75%)'
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            scale: { duration: 0.5 },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="pointer-events-auto inline-flex items-center gap-3 px-5 py-2 rounded-full border border-indigo-500/40 bg-[#07070c]/80 backdrop-blur-md mb-6 shadow-[0_0_25px_rgba(99,102,241,0.25)]"
        >
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-indigo-200 font-bold">
            {ME.name} | {ME.title}
          </span>
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, type: 'spring', bounce: 0.35 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter leading-[1.05]"
          >
            <span className="text-white block mb-2">
              {ME.tagline1.split(' ')[0]}{' '}
              <span className="text-zinc-400">{ME.tagline1.split(' ').slice(1).join(' ')}</span>
            </span>
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 block"
              style={{ backgroundSize: '200% auto', animation: 'shine 5s linear infinite' }}
            >
              {ME.tagline2}
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="max-w-2xl mx-auto text-zinc-300 text-sm sm:text-base md:text-lg font-normal leading-relaxed mb-8"
        >
          {ME.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pointer-events-auto flex flex-col sm:flex-row gap-5 justify-center items-center mb-6"
          onClick={(e) => e.stopPropagation()}
        >
          <MagneticLink
            href="#work"
            aria-label="Explore project archive"
            whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(255,255,255,0.25)' }}
            className="w-full sm:w-auto px-9 py-4 bg-white text-black text-sm font-bold tracking-wide rounded-full flex items-center justify-center gap-3 transition-colors duration-300"
          >
            Explore Archive <Icon name="ArrowUpRight" size={18} />
          </MagneticLink>

          <MagneticLink
            href={ME.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View and download resume"
            whileHover={{
              scale: 1.04,
              backgroundColor: 'rgba(79,70,229,0.16)',
              borderColor: 'rgba(99,102,241,0.6)'
            }}
            className="w-full sm:w-auto px-9 py-4 bg-[#07070c]/70 backdrop-blur-md border border-white/20 text-white text-sm font-bold tracking-wide rounded-full text-center transition-all duration-300 relative overflow-hidden group"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[scan-horizontal_1s_ease-in-out]" />
            Access Resume
          </MagneticLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="pointer-events-auto inline-flex flex-wrap items-center justify-center gap-3 font-mono text-[10px] tracking-widest uppercase text-zinc-500"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setPulseSignal((n) => n + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
          >
            <Icon name="Sparkles" size={12} className="text-cyan-400" />
            Pulse 3D Core
          </button>
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 hover:text-indigo-300 transition-colors"
          >
            <Icon name="Terminal" size={12} className="text-indigo-400" />
            Ctrl+K Terminal
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const ProcessSection = () => (
  <section id="process" className="py-20 md:py-32 border-y border-white/5 bg-[#030303] overflow-hidden">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16 md:mb-24">
        <h2 className="font-mono text-[10px] md:text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-4">
          Execution Protocol
        </h2>
        <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
          <span className="text-indigo-500/30 mr-2">01</span>How I Build Systems.
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="hidden md:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-indigo-900 via-cyan-400 to-indigo-900 z-0 origin-left shadow-[0_0_12px_rgba(34,211,238,0.5)]"
        >
          <motion.span
            animate={{ left: ['0%', '100%'] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]"
          />
        </motion.div>

        {PROCESS_STEPS.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: i * 0.14 }}
            style={{ perspective: 800 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <motion.div
              whileHover={{ scale: 1.08, rotateX: 14, rotateY: -12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#12121a] to-[#07070a] border border-white/15 flex items-center justify-center mb-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)] relative group hover:border-cyan-400/60 transition-colors duration-300 cursor-default"
            >
              <div className="absolute inset-0 rounded-2xl bg-indigo-500/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
              <div
                className="text-zinc-300 group-hover:text-white transition-colors relative z-10"
                style={{ transform: 'translateZ(20px)' }}
              >
                <Icon name={step.icon} size={22} />
              </div>
              <div
                className="absolute -bottom-3 bg-[#050508] px-3 py-0.5 font-mono text-[10px] text-cyan-300 border border-cyan-500/35 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.25)]"
                style={{ transform: 'translateZ(28px)' }}
              >
                {step.id}
              </div>
            </motion.div>
            <h4 className="text-lg font-semibold text-white mb-3">{step.title}</h4>
            <p className="text-sm text-zinc-500 leading-relaxed px-2 md:px-4">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CompetencyFallback = () => (
  <div className="relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[380px] md:h-[380px]">
    <div className="absolute inset-0 border border-white/10 rounded-full" />
    <div className="absolute inset-8 border border-white/5 rounded-full" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500/25 to-cyan-500/20 blur-xl" />
      <Icon name="ShieldCheck" size={48} className="absolute text-indigo-400 opacity-85" />
    </div>
  </div>
);

const CompetencySection = () => {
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
};

const ExperienceSection = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%']
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-20 md:py-32 border-t border-white/5 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16 md:mb-20 text-center md:text-left">
          <h2 className="font-mono text-[10px] md:text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-4">
            System Logs &amp; Credentials
          </h2>
          <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
            <span className="text-indigo-500/30 mr-2">05</span>Experience &amp; Education.
          </h3>
        </div>

        <div ref={timelineRef} className="relative pl-8 md:pl-12 space-y-12 ml-4 md:ml-0">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
            className="absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-gradient-to-b from-indigo-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
          />

          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative group p-6 rounded-2xl bg-[#09090d] border border-white/5 hover:border-indigo-500/35 transition-colors"
            >
              <div className="absolute -left-[43px] md:-left-[59px] top-7 w-5 h-5 md:w-6 md:h-6 bg-[#050505] border-2 border-indigo-500/40 rounded-full flex items-center justify-center group-hover:border-cyan-400 transition-colors">
                <div className="w-2 h-2 bg-indigo-400 rounded-full group-hover:bg-cyan-300 group-hover:shadow-[0_0_10px_#22d3ee] transition-all" />
              </div>

              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3">
                <h4 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                  {item.role}
                </h4>
                <span className="font-mono text-[10px] md:text-xs text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded border border-indigo-500/20 self-start md:self-auto">
                  {item.duration}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3 text-zinc-400">
                <Icon name={item.type === 'work' ? 'Briefcase' : 'GraduationCap'} size={14} />
                <span className="text-sm font-medium">{item.company}</span>
              </div>

              <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Verified Licenses & Certifications Highlights */}
        <div className="mt-20 pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400 mb-2">
                Verified Credentials (19 on LinkedIn)
              </div>
              <h4 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                Licenses &amp; Certifications.
              </h4>
            </div>
            <a
              href={`${ME.socials.linkedin}details/certifications/`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-wider text-indigo-300 hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
            >
              View All on LinkedIn <Icon name="ArrowUpRight" size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={`${cert.title}-${cert.issuer}`}
                className="p-4 rounded-xl bg-[#09090d] border border-white/10 hover:border-cyan-400/35 transition-colors flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-medium text-white mb-1">{cert.title}</div>
                  <div className="font-mono text-[11px] text-zinc-400">{cert.issuer}</div>
                </div>
                <span className="font-mono text-[10px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md shrink-0">
                  {cert.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactTerminal = ({ onCopyEmail }) => (
  <section id="contact" className="py-20 md:py-32">
    <div className="max-w-4xl mx-auto px-6" style={{ perspective: 1000 }}>
      <motion.div
        whileHover={{ rotateX: 1.5, rotateY: -1.5 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
        className="bg-[#0a0a0e] border border-white/10 rounded-3xl p-8 md:p-20 relative overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-indigo-600/20 blur-[90px] rounded-full" />
        <div className="absolute top-0 left-0 w-6 h-6 md:w-8 md:h-8 border-t border-l border-cyan-400/40 rounded-tl-3xl" />
        <div className="absolute bottom-0 right-0 w-6 h-6 md:w-8 md:h-8 border-b border-r border-indigo-400/40 rounded-br-3xl" />

        <div className="text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[10px] uppercase tracking-widest text-emerald-300 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {ME.location} • Open to Opportunities
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tighter mb-4 md:mb-6 text-white">
            <span className="text-indigo-500/30 mr-2">06</span>Initialize Sync.
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-lg mx-auto mb-8 md:mb-10">
            Open to Full-Stack MERN, Technical SEO, and Frontend Engineering roles (On-site, Hybrid, or Remote). Let&apos;s build fast, scalable software.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <MagneticLink
              href={`mailto:${ME.email}`}
              aria-label="Send email proposal"
              className="w-full sm:w-auto px-8 py-4 bg-white text-black text-sm font-semibold rounded-full hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
              Send Proposal <Icon name="Command" size={16} />
            </MagneticLink>

            <button
              type="button"
              onClick={onCopyEmail}
              aria-label="Copy email address"
              className="w-full sm:w-auto px-6 py-4 bg-white/5 hover:bg-white/10 text-zinc-200 text-sm font-mono rounded-full border border-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Icon name="Copy" size={15} />
              Copy Email
            </button>

            <div className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 rounded-full p-2 border border-white/10">
              <a
                href={ME.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="p-3 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <Icon name="Linkedin" size={20} />
              </a>
              <a
                href={ME.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className="p-3 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <Icon name="Github" size={20} />
              </a>
              <a
                href={ME.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram profile"
                className="p-3 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <Icon name="Instagram" size={20} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quality, setQuality] = useState('high');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__portfolioToastTimer);
    window.__portfolioToastTimer = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(ME.email);
    showToast(`Copied ${ME.email}`);
  }, [showToast]);

  const handleToggleQuality = useCallback(() => {
    setQuality((prev) => {
      const next = prev === 'high' ? 'lite' : 'high';
      showToast(`3D Graphics Mode: ${next.toUpperCase()}`);
      return next;
    });
  }, [showToast]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <CustomCursor />
      <PremiumBackground />
      <FuturisticNav onOpenPalette={() => setPaletteOpen(true)} quality={quality} />

      <main className="relative z-10 pb-10 md:pb-20">
        <Hero quality={quality} onOpenPalette={() => setPaletteOpen(true)} />
        <ProcessSection />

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
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        <TechStack3D />
        <CompetencySection />
        <ExperienceSection />
        <ContactTerminal onCopyEmail={handleCopyEmail} />
      </main>

      <footer className="py-6 md:py-8 border-t border-white/5 bg-[#030303]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-[9px] md:text-[10px] text-zinc-600 tracking-widest uppercase text-center md:text-left">
            © {new Date().getFullYear()} {ME.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 font-mono text-[9px] md:text-[10px] text-zinc-600 tracking-widest uppercase">
            <button
              type="button"
              onClick={handleToggleQuality}
              className="hover:text-zinc-300 transition-colors"
            >
              3D:{quality.toUpperCase()}
            </button>
            <span>SYS_V 3.0.0</span>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        email={ME.email}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
        quality={quality}
        onToggleQuality={handleToggleQuality}
        onCopyEmail={handleCopyEmail}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 z-[120] px-4 py-2.5 rounded-full bg-[#0a0a0f] border border-cyan-400/40 text-xs font-mono text-cyan-200 shadow-[0_10px_30px_rgba(34,211,238,0.2)] flex items-center gap-2"
          >
            <Icon name="Check" size={14} className="text-cyan-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
