import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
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
}
