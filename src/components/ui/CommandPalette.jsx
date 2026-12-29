import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ME, PROJECTS } from '../../data/portfolio.js';
import { Icon } from './Icons.jsx';

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectProject,
  quality,
  onToggleQuality,
  onCopyEmail
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-about', group: 'Navigate', label: 'About / 3D Hero Core', hint: '#about', run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-process', group: 'Navigate', label: '01 Execution Protocol', hint: '#process', run: () => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-work', group: 'Navigate', label: '02 Engineered Interfaces', hint: '#work', run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-stack', group: 'Navigate', label: '03 Tech Stack 3D Sphere', hint: '#stack', run: () => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-services', group: 'Navigate', label: '04 Engineering Designer Edge', hint: '#services', run: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-experience', group: 'Navigate', label: '05 Experience Timeline', hint: '#experience', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-contact', group: 'Navigate', label: '06 Initialize Sync', hint: '#contact', run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Case Studies',
      label: `Inspect: ${p.title}`,
      hint: p.category,
      run: () => onSelectProject(p)
    }));

    const sysItems = [
      {
        id: 'sys-quality',
        group: 'System',
        label: `3D Graphics Mode: ${quality === 'high' ? 'High (Switch to Lite)' : 'Lite (Switch to High)'}`,
        hint: 'Perf',
        run: onToggleQuality
      },
      {
        id: 'sys-email',
        group: 'System',
        label: `Copy Email (${ME.email})`,
        hint: 'Clipboard',
        run: onCopyEmail
      },
      {
        id: 'sys-resume',
        group: 'System',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        run: () => window.open(ME.resumeLink, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'sys-github',
        group: 'System',
        label: 'Open GitHub (VAIBHAVDADHICH7)',
        hint: 'External',
        run: () => window.open(ME.socials.github, '_blank', 'noopener,noreferrer')
      }
    ];

    return [...navItems, ...projectItems, ...sysItems];
  }, [quality, onToggleQuality, onCopyEmail, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#0a0a0f] border border-white/15 shadow-[0_24px_80px_rgba(79,70,229,0.35)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Icon name="Terminal" size={18} className="text-indigo-400 shrink-0" />
              <input
                id="command-palette-search"
                name="command-search"
                type="text"
                autoFocus
                aria-label="Search commands, sections, or projects"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or project..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[10px] text-zinc-400 px-2 py-1 rounded bg-white/5 border border-white/10 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        isActive
                          ? 'bg-indigo-500/20 text-white border border-indigo-500/40'
                          : 'text-zinc-300 border border-transparent hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-300/80 w-20 shrink-0">
                          {item.group}
                        </span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500">{item.hint}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
