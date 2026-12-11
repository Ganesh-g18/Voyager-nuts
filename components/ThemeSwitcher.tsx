'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { THEMES } from '@/lib/themes';
import { useStore } from '@/lib/store';

export default function ThemeSwitcher({ inMenu = false }: { inMenu?: boolean }) {
  const theme = useStore((s) => s.theme);
  const setTheme = useStore((s) => s.setTheme);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const swatchDots = (colors: string[]) => (
    <span className="flex -space-x-1.5">
      {colors.map((c) => (
        <span key={c} className="h-4 w-4 rounded-full ring-2 ring-page shadow-sm" style={{ background: c }} />
      ))}
    </span>
  );

  const list = (compact: boolean) => (
    <div className={compact ? 'space-y-1' : 'space-y-2'}>
      {THEMES.map((t) => {
        const active = theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => { setTheme(t.id); setOpen(false); }}
            aria-pressed={active}
            className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left ring-1 transition-all duration-300 ${
              active ? 'bg-sand ring-saffron shadow-soft' : 'bg-card ring-ink/10 hover:ring-saffron/60'
            }`}
          >
            {swatchDots(t.swatches)}
            <span className="min-w-0 flex-1">
              <span className="block font-display text-base font-semibold leading-tight">{t.name}</span>
              <span className="block truncate text-[11px] text-muted">
                {t.tagline}
                {!compact && <span className="hidden sm:inline"> · {t.fonts}</span>}
              </span>
            </span>
            {active && <Check size={16} className="shrink-0 text-saffron" strokeWidth={3} />}
          </button>
        );
      })}
    </div>
  );

  if (inMenu) {
    return (
      <div className="mt-4 border-t border-ink/10 pt-4">
        <p className="flex items-center gap-2 px-1 text-[11px] font-bold uppercase tracking-[0.24em] text-muted">
          <Palette size={13} className="text-saffron" /> Switch the look
        </p>
        <div className="mt-2.5">{list(true)}</div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Switch UI theme"
        className="flex h-11 items-center gap-2 rounded-full bg-card px-3 shadow-soft ring-1 ring-ink/10 transition hover:ring-saffron"
      >
        <Palette size={18} className="text-saffron" />
        <span className="hidden text-xs font-bold sm:block">{THEMES.find((t) => t.id === theme)?.name}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="menu"
            className="absolute right-0 top-[calc(100%+10px)] z-50 w-[22rem] max-w-[calc(100vw-2rem)] origin-top-right rounded-3xl bg-page/95 p-3 shadow-luxe ring-1 ring-ink/10 backdrop-blur-xl"
          >
            <p className="px-2 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.24em] text-muted">Switch the look</p>
            {list(false)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
