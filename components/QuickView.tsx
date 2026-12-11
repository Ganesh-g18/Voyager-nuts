'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ChevronDown, MapPin, CalendarClock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { inr, per100, type WeightKey } from '@/lib/data';
import { useStore, productLine } from '@/lib/store';
import { Stars } from './ui';

const WEIGHTS: WeightKey[] = ['250g', '500g', '1kg'];

export default function QuickView() {
  const p = useStore((s) => s.quickView); const setQ = useStore((s) => s.setQuickView);
  const addToCart = useStore((s) => s.addToCart);
  const theme = useStore((s) => s.theme);
  const swiss = theme === 'swiss';
  const [w, setW] = useState<WeightKey>('500g'); const [qty, setQty] = useState(1); const [nutri, setNutri] = useState(true);

  useEffect(() => { if (p) { setW('500g'); setQty(1); setNutri(true); } }, [p]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setQ(null); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [setQ]);

  return (
    <AnimatePresence>
      {p && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQ(null)}
            className="fixed inset-0 z-[60] bg-espresso/60 backdrop-blur-sm" />
          <div className="fixed inset-0 z-[61] flex items-end justify-center p-0 sm:items-center sm:p-6" onClick={() => setQ(null)}>
            <motion.div role="dialog" aria-label={p.name} onClick={(e) => e.stopPropagation()}
              initial={{ y: 60, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 28 }}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[1.6rem] bg-page shadow-luxe sm:rounded-[1.6rem]" data-lenis-prevent>
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[540px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 to-transparent" />
                  {p.badge && <span className="absolute left-5 top-5 rounded-full bg-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-onaccent">{p.badge}</span>}
                  <span className="absolute bottom-5 left-5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-cream"><MapPin size={13} /> {p.origin}</span>
                </div>
                <div className="relative p-6 sm:p-8">
                  <button onClick={() => setQ(null)} aria-label="Close product details" className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-card shadow ring-1 ring-ink/10 hover:rotate-90 transition-transform duration-500"><X size={16} /></button>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-saffron">{p.category}</p>
                  <h2 className="mt-2 pr-10 font-serif-luxe text-3xl font-bold leading-tight">{p.name}</h2>
                  <p className="mt-1.5 text-sm text-muted">{p.tagline}</p>
                  <p className="mt-2.5 flex items-center gap-2 text-xs text-muted"><Stars n={p.rating} /><b className="text-ink">{p.rating.toFixed(1)}</b> · {p.reviews.toLocaleString('en-IN')} verified reviews</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-cardamom"><CalendarClock size={14} /> {p.harvest}</p>
                  {swiss && (
                    <div className="mt-4 grid grid-cols-3 border border-ink/20 font-mono text-center">
                      {[['ORIGIN', p.origin.split('·')[0].trim().toUpperCase()], ['BATCH', `IND-2026-${p.id.slice(0, 2).toUpperCase()}`], ['MOISTURE', '4.2%']].map(([k, v], i) => (
                        <div key={k} className={`px-2 py-2.5 ${i > 0 ? 'border-l border-ink/15' : ''}`}>
                          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">{k}</p>
                          <p className="mt-0.5 truncate text-[11px] font-bold tabular-nums">{v}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-muted">Choose weight</p>
                  <div className="mt-2 flex gap-2">
                    {WEIGHTS.map((x) => (
                      <button key={x} onClick={() => setW(x)} aria-pressed={w === x}
                        className={`flex-1 rounded-2xl px-3 py-3 text-left ring-1 transition-all ${w === x ? 'bg-espresso text-cream ring-ink shadow' : 'bg-card text-ink ring-ink/10 hover:ring-saffron'}`}>
                        <span className="block text-sm font-extrabold">{x}</span>
                        <span className={`block text-[11px] ${swiss ? 'font-mono tabular-nums' : ''} ${w === x ? 'text-cream/70' : 'text-muted'}`}>{inr(p.prices[x])} · {inr(per100(p, x))}/100g</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex items-center gap-1 rounded-full bg-card px-1.5 py-1.5 ring-1 ring-ink/10">
                      <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-sand"><Minus size={14} /></button>
                      <span className="min-w-6 text-center text-sm font-extrabold">{qty}</span>
                      <button aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-sand"><Plus size={14} /></button>
                    </span>
                    <div className="leading-tight">
                      <p className={`text-xl font-extrabold ${swiss ? 'font-mono tabular-nums' : ''}`}>{inr(p.prices[w] * qty)} <span className="text-sm font-semibold text-muted line-through">{inr(p.mrp[w] * qty)}</span></p>
                      <p className="text-[11px] font-bold text-cardamom">You save {inr((p.mrp[w] - p.prices[w]) * qty)}</p>
                    </div>
                  </div>

                  <button onClick={() => { addToCart(productLine(p, w, qty)); setQ(null); }}
                    className="liquid-btn mt-5 w-full rounded-full bg-saffron py-4 text-sm font-bold text-onaccent hover:text-ink transition-colors">
                    Add to Basket — {inr(p.prices[w] * qty)}
                  </button>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-muted">
                    {p.notes.map((n) => <span key={n} className="flex items-center gap-1"><ShieldCheck size={12} className="text-cardamom" />{n}</span>)}
                  </p>

                  <button onClick={() => setNutri(!nutri)} className="mt-6 flex w-full items-center justify-between border-t border-espresso/10 pt-4 text-sm font-bold" aria-expanded={nutri}>
                    Nutrition per 100g <ChevronDown size={16} className={`transition-transform duration-500 ${nutri ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {nutri && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <div className="grid grid-cols-2 gap-2 pt-3">
                          {p.nutrition.map((n) => (
                            <div key={n.label} className="rounded-xl bg-card px-3.5 py-2.5 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{n.label}</p>
                              <p className="text-sm font-extrabold">{n.value}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
