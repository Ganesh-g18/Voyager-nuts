'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import ThemeSwitcher from './ThemeSwitcher';

const LINKS: { label: string; view: 'home' | 'shop' | 'studio' }[] = [
  { label: 'Home', view: 'home' }, { label: 'Shop', view: 'shop' }, { label: 'Gifting Studio', view: 'studio' },
];

export default function Header() {
  const go = useStore((s) => s.go); const view = useStore((s) => s.view);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const count = useStore((s) => s.cartCount());

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { if (count > 0) { setBump(true); const t = setTimeout(() => setBump(false), 500); return () => clearTimeout(t); } }, [count]);

  const nav = (v: 'home' | 'shop' | 'studio') => { go(v); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? 'bg-page/85 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="hidden items-center justify-center gap-2 bg-espresso py-2 text-[11px] font-semibold tracking-wide text-cream sm:flex">
        <Truck size={13} className="text-brass" /> Free pan-India shipping over ₹999 · COD available · FSSAI Certified
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button onClick={() => nav('home')} className="flex items-center gap-3 text-left" aria-label="Voyager Nuts home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.png`} alt="" className="h-11 w-11 shrink-0 rounded-full bg-page object-contain p-0.5 ring-1 ring-ink/10" />
          <span>
            <span className="block font-serif-luxe text-[1.35rem] font-bold leading-none tracking-tight">Voyager <span className="text-saffron">Nuts</span></span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.32em] text-muted">Est. Kashmir · India</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <button key={l.view} onClick={() => nav(l.view)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${view === l.view ? 'text-ink' : 'text-muted hover:text-ink'}`}>
              {l.label}
              {view === l.view && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-sand ring-1 ring-saffron/30" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />}
            </button>
          ))}
          <a href="#origins" onClick={(e) => { e.preventDefault(); nav('home'); setTimeout(() => document.getElementById('origins')?.scrollIntoView({ behavior: 'smooth' }), view === 'home' ? 50 : 350); }}
            className="rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Origins</a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button onClick={() => nav('studio')} className="liquid-btn hidden rounded-full bg-espresso px-5 py-2.5 text-xs font-bold text-cream hover:text-ink sm:block">Build Your Hamper</button>
          <motion.button animate={bump ? { scale: [1, 1.18, 1] } : {}} transition={{ duration: 0.45 }}
            onClick={() => setCartOpen(true)} className="relative flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-soft ring-1 ring-ink/10" aria-label={`Open cart, ${count} items`}>
            <ShoppingBag size={19} />
            <AnimatePresence>{count > 0 && (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron px-1 text-[10px] font-extrabold text-onaccent ring-2 ring-page">{count}</motion.span>
            )}</AnimatePresence>
          </motion.button>
          <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-soft ring-1 ring-ink/10 md:hidden" aria-label="Menu">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden bg-page/95 backdrop-blur-xl md:hidden" aria-label="Mobile">
            <div className="space-y-1 px-4 pb-5">
              {LINKS.map((l) => (
                <button key={l.view} onClick={() => nav(l.view)} className="block w-full rounded-xl px-4 py-3 text-left font-serif-luxe text-xl font-semibold hover:bg-sand">{l.label}</button>
              ))}
              <ThemeSwitcher inMenu />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
