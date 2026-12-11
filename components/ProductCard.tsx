'use client';
import { motion } from 'framer-motion';
import { Plus, Eye } from 'lucide-react';
import { useState } from 'react';
import { inr, per100, type Product, type WeightKey } from '@/lib/data';
import { useStore, productLine } from '@/lib/store';
import { Stars, EASE } from './ui';

const WEIGHTS: WeightKey[] = ['250g', '500g', '1kg'];

export default function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const [w, setW] = useState<WeightKey>('500g');
  const addToCart = useStore((s) => s.addToCart);
  const setQuickView = useStore((s) => s.setQuickView);
  const theme = useStore((s) => s.theme);
  const swiss = theme === 'swiss';
  const royalTag = /Kashmir|Pampore/i.test(p.origin) ? 'GI-Tagged' : 'Zero Oil';
  const off = Math.round((1 - p.prices[w] / p.mrp[w]) * 100);
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: EASE }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-card shadow-soft ring-1 ring-ink/5 transition-shadow hover:shadow-luxe">
      <div className="slow-zoom relative aspect-[4/3] cursor-pointer overflow-hidden bg-sand" onClick={() => setQuickView(p)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent opacity-80" />
        {p.badge && <span className="absolute left-4 top-4 rounded-full bg-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-onaccent shadow">{p.badge}</span>}
        <span className="absolute right-4 top-4 rounded-full bg-page/90 px-2.5 py-1 text-[11px] font-bold text-cardamom backdrop-blur">−{off}%</span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-page text-ink opacity-0 shadow transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"><Eye size={17} /></span>
        <span className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/90">{p.origin}</span>
        {theme === 'royal' && (
          <>
            <span className="absolute left-3 top-[22%] -rotate-3 translate-y-3 rounded-full bg-page/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-ink opacity-0 shadow transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">Hand-Picked</span>
            <span className="absolute right-3 top-[38%] rotate-3 translate-y-3 rounded-full bg-page/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-saffronDark opacity-0 shadow transition-all delay-75 duration-500 group-hover:translate-y-0 group-hover:opacity-100">{royalTag}</span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-center gap-2 text-xs text-muted"><Stars n={p.rating} /><span className="font-bold text-ink">{p.rating.toFixed(1)}</span><span>({p.reviews.toLocaleString('en-IN')})</span></div>
        <h3 className={`font-serif-luxe text-[1.35rem] font-semibold leading-snug cursor-pointer hover:text-saffronDark ${swiss ? 'font-bold' : ''}`} onClick={() => setQuickView(p)}>{p.name}</h3>
        <p className="text-[13px] leading-relaxed text-muted">{p.tagline}</p>

        <div className="mt-1 flex flex-wrap gap-1.5" role="group" aria-label="Choose weight">
          {WEIGHTS.map((x) => (
            <button key={x} onClick={() => setW(x)} aria-pressed={w === x}
              className={`${swiss ? 'font-mono uppercase' : ''} rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ${w === x ? 'bg-espresso text-cream shadow' : 'bg-sand text-muted hover:bg-espresso/10'}`}>{x}</button>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <p className="flex items-baseline gap-2">
              <span className={`text-xl font-extrabold tracking-tight ${swiss ? 'font-mono tabular-nums' : ''}`}>{inr(p.prices[w])}</span>
              <span className="text-sm text-muted line-through">{inr(p.mrp[w])}</span>
            </p>
            <p className={`text-[11px] font-semibold text-cardamom ${swiss ? 'font-mono tabular-nums' : ''}`}>{inr(per100(p, w))} / 100g · save {inr(p.mrp[w] - p.prices[w])}</p>
          </div>
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => addToCart(productLine(p, w))}
            className="liquid-btn flex items-center gap-1.5 rounded-full bg-saffron px-4 py-2.5 text-xs font-bold text-onaccent hover:text-ink transition-colors">
            <Plus size={15} strokeWidth={3} /> Add
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
