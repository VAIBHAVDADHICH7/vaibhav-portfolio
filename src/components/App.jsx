import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ME } from '../data/portfolio.js';
import { Icon } from './ui/Icons.jsx';
import CustomCursor from './ui/CustomCursor.jsx';
import PremiumBackground from './ui/PremiumBackground.jsx';
import ProjectModal from './ui/ProjectModal.jsx';
import TechStack3D from './ui/TechStack3D.jsx';
import CommandPalette from './ui/CommandPalette.jsx';
import FuturisticNav from './layout/FuturisticNav.jsx';
import HeroSection from './sections/HeroSection.jsx';
import ProcessSection from './sections/ProcessSection.jsx';
import ProjectsSection from './sections/ProjectsSection.jsx';
import CompetencySection from './sections/CompetencySection.jsx';
import ExperienceSection from './sections/ExperienceSection.jsx';
import ContactSection from './sections/ContactSection.jsx';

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
        <HeroSection quality={quality} onOpenPalette={() => setPaletteOpen(true)} />
        <ProcessSection />
        <ProjectsSection quality={quality} onSelectProject={setSelectedProject} />
        <TechStack3D />
        <CompetencySection />
        <ExperienceSection />
        <ContactSection onCopyEmail={handleCopyEmail} />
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
