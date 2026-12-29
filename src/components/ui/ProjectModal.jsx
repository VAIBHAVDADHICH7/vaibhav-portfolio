import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from './Icons.jsx';

export default function ProjectModal({ project, onClose, email }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotateX: 10, y: 24 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 24, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0a0a0f] border border-white/15 shadow-[0_30px_90px_rgba(79,70,229,0.3)] overflow-hidden"
          >
            <div className="p-6 md:p-10 relative">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-3 py-1 rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="text-2xl md:text-4xl font-semibold text-white tracking-tight"
                  >
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study modal"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  <Icon name="X" size={18} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
                    Role
                  </div>
                  <div className="text-sm text-zinc-200 font-medium">{project.details.role}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
                    Timeline
                  </div>
                  <div className="text-sm text-zinc-200 font-medium">{project.details.timeline}</div>
                </div>
              </div>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6">
                {project.details.summary}
              </p>

              <div className="mb-8">
                <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-400 mb-3">
                  Architecture &amp; Execution
                </div>
                <ul className="space-y-2.5">
                  {project.details.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-zinc-300 bg-black/60 px-3 py-1.5 rounded-md border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={
                    project.link ||
                    `mailto:${email}?subject=${encodeURIComponent(`${project.title} Inquiry`)}`
                  }
                  className="px-6 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors inline-flex items-center gap-2"
                >
                  Discuss Project <Icon name="ArrowUpRight" size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
