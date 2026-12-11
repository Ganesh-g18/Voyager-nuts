'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';

export default function Preloader() {
  const theme = useStore((s) => s.theme);
  const nocturnal = theme === 'nocturnal';
  const royal = theme === 'royal';
  const swiss = theme === 'swiss';
  const [gone, setGone] = useState(false); const [parted, setParted] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!swiss) return;
    const start = Date.now();
    const iv = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / 950);
      setCount(Math.round(p * 100));
      if (p >= 1) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, [swiss]);
  useEffect(() => {
    const t1 = setTimeout(() => setParted(true), 1100);
    const t2 = setTimeout(() => setGone(true), 1950);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (gone) return null;
  const ease = [0.22, 1, 0.36, 1] as const;
  const threadEase = [0.16, 1, 0.3, 1] as const;
  if (swiss) {
    return (
      <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-page text-ink" aria-hidden>
        <motion.div animate={parted ? { y: '-100%' } : { y: 0 }} transition={{ duration: 0.6, ease }} className="absolute inset-x-0 top-0 h-1/2 border-b border-ink/20 bg-page" />
        <motion.div animate={parted ? { y: '100%' } : { y: 0 }} transition={{ duration: 0.6, ease }} className="absolute inset-x-0 bottom-0 h-1/2 bg-page" />
        <motion.div animate={parted ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.3 }} className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-muted">Voyager Nuts · Specimen Index</p>
          <p className="mt-3 font-mono text-6xl font-bold tabular-nums">{String(count).padStart(3, '0')}%</p>
          <div className="relative mt-5 h-px w-64 bg-ink/15">
            <div className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-75" style={{ width: `${count}%` }} />
            <span className="absolute left-1/2 top-1/2 h-5 w-px -translate-x-1/2 -translate-y-1/2 bg-ink" />
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Indexing specimens · Batch #IND-2026</p>
        </motion.div>
      </div>
    );
  }
  if (royal) {
    return (
      <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden>
        <motion.div animate={parted ? { y: '-100%' } : { y: 0 }} transition={{ duration: 0.85, ease }} className="absolute inset-0 bg-page">
          <motion.div initial={{ scale: 0.45, opacity: 0, x: '-50%', y: '-50%' }} animate={{ scale: 1, opacity: 1, x: '-50%', y: '-50%' }} transition={{ duration: 1.05, ease: threadEase }}
            className="absolute left-1/2 top-1/2 flex aspect-[3/4.1] w-[min(72vw,320px)] flex-col items-center justify-center rounded-b-[2rem] rounded-t-[999px] bg-espresso text-cream shadow-luxe ring-4 ring-saffron/70 ring-offset-4 ring-offset-page">
            <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.35, duration: 0.7, ease }}
              className="flex h-20 w-20 items-center justify-center rounded-full rounded-t-[999px] border border-brass/50 font-serif-luxe text-4xl font-bold text-saffron">V</motion.span>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7, ease }}
              className="mt-5 font-serif-luxe text-3xl font-semibold">Voyager <span className="italic text-saffron">Nuts</span></motion.p>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.65, duration: 0.7, ease }} className="gold-line mt-4 w-44 origin-center" />
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-3 px-6 text-center text-[10px] font-bold uppercase tracking-[0.38em] text-cream/70">
              Opening the royal arch
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    );
  }
  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden>
      <motion.div animate={parted ? { y: '-100%' } : { y: 0 }} transition={{ duration: 0.85, ease }}
        className="absolute inset-x-0 top-0 h-1/2 bg-espresso" />
      <motion.div animate={parted ? { y: '100%' } : { y: 0 }} transition={{ duration: 0.85, ease }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-espresso" />
      <motion.div animate={parted ? { opacity: 0, scale: 0.9, y: -14 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease }} className="absolute inset-0 flex flex-col items-center justify-center text-cream">
        <motion.svg viewBox="0 0 320 12" className="absolute left-1/2 top-1/2 h-3 w-[min(70vw,420px)] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          <motion.line x1="4" y1="6" x2="316" y2="6" stroke="#D4AF37" strokeWidth="1.4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.05, ease: threadEase }} />
        </motion.svg>
        <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease }}
          className="flex h-20 w-20 items-center justify-center rounded-full font-serif-luxe text-4xl font-bold text-brass ring-1 ring-saffron/60">V</motion.span>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7, ease }}
          className="mt-5 font-serif-luxe text-3xl font-semibold">Voyager <span className="text-saffron">Nuts</span></motion.p>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 0.7, ease }}
          className="gold-line mt-4 w-44 origin-center" />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-3 text-[10px] font-bold uppercase tracking-[0.4em] text-cream/60">
          Unsealing the harvest
        </motion.p>
        {nocturnal && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="font-accent mt-3 text-[10px] font-bold uppercase tracking-[0.38em] text-brass">
            The Art of Rare Harvests
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
