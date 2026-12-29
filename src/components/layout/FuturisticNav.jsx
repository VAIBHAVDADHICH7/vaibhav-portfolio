import React, { lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ME } from '../../data/portfolio.js';
import { Icon } from '../ui/Icons.jsx';
import CanvasWrapper from '../three/CanvasWrapper.jsx';

const NavCoreScene = lazy(() => import('../three/NavCoreScene.jsx'));

const SECTION_META = [
  { id: 'about', code: '00', label: 'ABOUT' },
  { id: 'process', code: '01', label: 'PROCESS' },
  { id: 'work', code: '02', label: 'ARCHIVE' },
  { id: 'stack', code: '03', label: 'STACK' },
  { id: 'services', code: '04', label: 'EDGE' },
  { id: 'experience', code: '05', label: 'TIMELINE' },
  { id: 'contact', code: '06', label: 'CONTACT' }
];

const LEFT_LINKS = [
  { id: 'about', code: '00', label: 'ABOUT', aria: 'Go to About section' },
  { id: 'process', code: '01', label: 'PROCESS', aria: 'Go to Execution Protocol section' },
  { id: 'work', code: '02', label: 'ARCHIVE', aria: 'Go to Project Archive section' }
];

const RIGHT_LINKS = [
  { id: 'stack', code: '03', label: 'STACK', aria: 'Go to Tech Stack section' },
  { id: 'experience', code: '05', label: 'TIMELINE', aria: 'Go to Experience Timeline section' },
  { id: 'contact', code: '06', label: 'CONTACT', aria: 'Go to Contact section' }
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function CyberLabel({ text, active }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  useEffect(() => {
    setDisplay(text);
    return () => window.clearInterval(timerRef.current);
  }, [text]);

  const startScramble = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    window.clearInterval(timerRef.current);
    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 0.5;
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < step) return text[idx];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplay(next);
      if (step >= text.length) {
        window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <span
      onMouseEnter={startScramble}
      className={`inline-block font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
        active ? 'text-white' : 'text-zinc-300 group-hover:text-cyan-200'
      }`}
    >
      {display}
    </span>
  );
}

function OrbFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div
        className="absolute inset-1.5 rounded-full border border-cyan-400/50 border-dashed animate-spin"
        style={{ animationDuration: '9s' }}
      />
      <Icon name="Terminal" size={22} className="text-cyan-300" />
    </div>
  );
}

function NavItem({ item, isActive }) {
  return (
    <a
      href={`#${item.id}`}
      aria-label={item.aria}
      aria-current={isActive ? 'location' : undefined}
      className="group relative px-3.5 py-2 rounded-full flex items-center gap-1.5 whitespace-nowrap"
    >
      {isActive && (
        <motion.span
          layoutId="hud-active-pill"
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/25 via-cyan-500/20 to-indigo-500/25 border border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.22)]"
        />
      )}
      <span
        className={`relative z-10 font-mono text-[9px] transition-colors ${
          isActive ? 'text-cyan-300' : 'text-zinc-600 group-hover:text-indigo-400'
        }`}
      >
        {item.code}
      </span>
      <span className="relative z-10">
        <CyberLabel text={item.label} active={isActive} />
      </span>
    </a>
  );
}

export default function FuturisticNav({ onOpenPalette, quality = 'high' }) {
  const [activeId, setActiveId] = useState('about');
  const [orbHovered, setOrbHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_META.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const activeSectionIndex = Math.max(
    0,
    SECTION_META.findIndex((s) => s.id === activeId)
  );
  const activeMeta = SECTION_META[activeSectionIndex] || SECTION_META[0];

  return (
    <header className="fixed top-4 md:top-6 left-0 w-full z-50 px-4 md:px-8 flex flex-col items-center pointer-events-none">
      {/* Desktop Futuristic HUD Navbar */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        aria-label="Primary navigation"
        className={`hidden xl:flex items-center w-full transition-all duration-300 relative pointer-events-auto rounded-full backdrop-blur-2xl ${
          scrolled
            ? 'max-w-6xl h-[62px] bg-[#06070d]/92 border border-indigo-400/25 shadow-[0_20px_60px_rgba(0,0,0,0.75),0_0_30px_rgba(79,70,229,0.18)]'
            : 'max-w-7xl h-[68px] bg-[#080910]/85 border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.55)]'
        }`}
      >
        {/* Subtle HUD corner ticks */}
        <span className="pointer-events-none absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-5 border-l-2 border-cyan-400/60 rounded-l" />
        <span className="pointer-events-none absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-5 border-r-2 border-indigo-400/60 rounded-r" />

        {/* Left HUD Wing */}
        <div className="flex-1 flex items-center justify-between pl-6 pr-16 relative h-full">
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-widest text-emerald-400/90 uppercase mr-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            SYS:ON
          </div>
          <div className="flex items-center gap-1.5">
            {LEFT_LINKS.map((item) => (
              <NavItem key={item.id} item={item} isActive={activeId === item.id} />
            ))}
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-px bg-gradient-to-r from-white/5 to-cyan-400/50" />
        </div>

        {/* Center 3D Three.js Quantum Reactor Orb */}
        <button
          type="button"
          onClick={onOpenPalette}
          onMouseEnter={() => setOrbHovered(true)}
          onMouseLeave={() => setOrbHovered(false)}
          title="Open Command Palette (Ctrl+K)"
          aria-label="Open Command Palette"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full bg-[#05060b] border-2 border-cyan-400/45 shadow-[0_0_32px_rgba(34,211,238,0.28),inset_0_0_22px_rgba(99,102,241,0.3)] z-20 cursor-pointer hover:scale-105 hover:border-cyan-300 hover:shadow-[0_0_42px_rgba(34,211,238,0.48)] transition-all duration-300 group overflow-hidden"
        >
          <CanvasWrapper
            enabled={quality === 'high'}
            fallback={<OrbFallback />}
            className="w-full h-full"
          >
            {({ isVisible }) => (
              <NavCoreScene
                activeSection={activeSectionIndex}
                hovered={orbHovered}
                isVisible={isVisible}
              />
            )}
          </CanvasWrapper>

          <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-[#05060b]/90 border border-white/15 font-mono text-[8px] leading-none font-bold tracking-wider text-cyan-200 group-hover:text-white">
            ⌘K
          </span>
        </button>

        {/* Right HUD Wing */}
        <div className="flex-1 flex items-center justify-between pr-2.5 pl-16 relative h-full">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-px bg-gradient-to-l from-white/5 to-indigo-400/50" />
          <div className="flex items-center gap-1.5">
            {RIGHT_LINKS.map((item) => (
              <NavItem key={item.id} item={item} isActive={activeId === item.id} />
            ))}
          </div>

          {/* Holographic Animated-Border CTA */}
          <a
            href={ME.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View and download resume"
            className="relative ml-2 p-[1.5px] rounded-full overflow-hidden group shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#6366f1,#22d3ee,#10b981,#6366f1)] animate-spin opacity-75 group-hover:opacity-100 transition-opacity"
              style={{ animationDuration: '4.5s' }}
            />
            <span className="relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#080910] group-hover:bg-[#0d1020] text-white font-mono text-[11px] tracking-[0.14em] uppercase transition-colors">
              Resume
              <Icon
                name="ArrowUpRight"
                size={13}
                className="text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </span>
          </a>
        </div>

        {/* Scroll-linked razor telemetry progress bar */}
        <div className="pointer-events-none absolute bottom-0 left-10 right-10 h-[1.5px] overflow-hidden rounded-full">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
            className="w-full h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 shadow-[0_0_10px_#22d3ee]"
          />
        </div>
      </motion.nav>

      {/* Mobile & Tablet Futuristic HUD Navbar */}
      <motion.nav
        initial={{ y: -35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        aria-label="Mobile navigation"
        className="xl:hidden relative flex items-center justify-between w-full max-w-2xl h-[60px] bg-[#080910]/92 backdrop-blur-2xl border border-white/15 rounded-full px-2.5 pointer-events-auto shadow-[0_16px_45px_rgba(0,0,0,0.7)]"
      >
        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Open Command Palette"
          className="w-11 h-11 rounded-full bg-[#05060b] border border-cyan-400/40 overflow-hidden shrink-0 shadow-[0_0_18px_rgba(34,211,238,0.25)]"
        >
          <CanvasWrapper
            enabled={quality === 'high'}
            fallback={<OrbFallback />}
            className="w-full h-full"
          >
            {({ isVisible }) => (
              <NavCoreScene activeSection={activeSectionIndex} hovered={false} isVisible={isVisible} />
            )}
          </CanvasWrapper>
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] tracking-widest text-zinc-200 uppercase">
            {activeMeta.code} // {activeMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 font-mono text-[10px] tracking-widest uppercase transition-colors"
          >
            {mobileOpen ? 'Close' : 'HUD'}
          </button>
          <a
            href={ME.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View and download resume"
            className="px-3.5 py-2 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-white font-mono text-[10px] tracking-widest uppercase"
          >
            CV
          </a>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-6 right-6 h-[1.5px] overflow-hidden rounded-full">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
            className="w-full h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
          />
        </div>
      </motion.nav>

      {/* Expandable Holographic Mobile HUD Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden mt-3 w-full max-w-2xl rounded-2xl bg-[#080910]/95 backdrop-blur-2xl border border-cyan-400/25 p-4 pointer-events-auto shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
              {SECTION_META.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-xl font-mono text-[11px] tracking-wider uppercase border flex items-center gap-2 transition-colors ${
                      isActive
                        ? 'bg-cyan-500/15 border-cyan-400/45 text-white'
                        : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-indigo-400/40'
                    }`}
                  >
                    <span className="text-[9px] text-cyan-400">{sec.code}</span>
                    <span>{sec.label}</span>
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="w-full py-2.5 rounded-xl bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 font-mono text-[11px] tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <Icon name="Terminal" size={14} />
              Open Command Terminal
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
