import React from 'react';
import { motion } from 'framer-motion';
import { ME } from '../../data/portfolio.js';
import { Icon } from '../ui/Icons.jsx';
import MagneticLink from '../ui/MagneticLink.jsx';

export default function ContactSection({ onCopyEmail }) {
  return (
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
}
