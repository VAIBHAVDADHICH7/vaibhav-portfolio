import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CERTIFICATIONS, EXPERIENCE, ME } from '../../data/portfolio.js';
import { Icon } from '../ui/Icons.jsx';

export default function ExperienceSection() {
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
}
