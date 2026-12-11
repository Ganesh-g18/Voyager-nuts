'use client';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import { useStore } from '@/lib/store';

export default function SpotlightAura() {
  const theme = useStore((s) => s.theme);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    if (theme === 'nocturnal') {
      window.addEventListener('mousemove', onMove, { passive: true });
    }
    return () => window.removeEventListener('mousemove', onMove);
  }, [theme, x, y]);

  if (theme !== 'nocturnal') return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 md:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(229,169,60,0.07)_42%,transparent_70%)]" />
    </motion.div>
  );
}
