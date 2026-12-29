import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../../data/portfolio.js';
import { Icon } from '../ui/Icons.jsx';

export default function ProcessSection() {
  return (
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
}
