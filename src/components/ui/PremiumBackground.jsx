import React from 'react';
import { motion } from 'framer-motion';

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

export default function PremiumBackground() {
  return (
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
}
