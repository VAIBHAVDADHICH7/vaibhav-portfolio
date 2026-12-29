import React, { lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { ME } from '../../data/portfolio.js';
import { Icon } from '../ui/Icons.jsx';
import MagneticLink from '../ui/MagneticLink.jsx';
import CanvasWrapper from '../three/CanvasWrapper.jsx';

const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

function HeroFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center pointer-events-none">
      <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-indigo-500/20 flex items-center justify-center">
        <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-500/10 to-emerald-500/15 blur-2xl" />
      </div>
    </div>
  );
}

export default function HeroSection({ quality, onOpenPalette }) {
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
}
