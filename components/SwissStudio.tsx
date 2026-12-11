'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ScanBarcode } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PRODUCTS, inr } from '@/lib/data';
import { useStore } from '@/lib/store';
import { EASE } from './ui';

const TINS = [
  { id: 'alu4', name: '4-Canister Brushed Aluminum Tasting Kit', slots: 4, price: 699, swatch: 'linear-gradient(135deg,#D8D8D2,#A9ABA4 55%,#E4E4DE)' },
  { id: 'carbon6', name: '6-Canister Matte Carbon Architectural Box', slots: 6, price: 899, swatch: 'linear-gradient(135deg,#2A2A28,#141413 60%,#3A3A36)' },
  { id: 'vault9', name: '9-Canister Executive Vault', slots: 9, price: 1299, swatch: 'linear-gradient(135deg,#1B1B19,#0E0E0D 55%,#B8D843 130%)' },
] as const;

const SPECIMEN_IDS = ['mamra-almonds', 'goan-cashews', 'zafran-pistachios', 'afghani-figs', 'hazelnuts'];
const SPECIMENS = PRODUCTS.filter((p) => SPECIMEN_IDS.includes(p.id));

function num(pId: string, label: string) {
  const p = PRODUCTS.find((x) => x.id === pId);
  const row = p?.nutrition.find((n) => n.label === label);
  const n = row ? parseFloat(row.value.replace(/[^0-9.]/g, '')) : 0;
  return Number.isFinite(n) ? n : 0;
}

export default function SwissStudio() {
  const addToCart = useStore((s) => s.addToCart);
  const [tinId, setTinId] = useState<(typeof TINS)[number]['id']>('alu4');
  const [picked, setPicked] = useState<string[]>([]);
  const [label, setLabel] = useState('');
  const [added, setAdded] = useState(false);
  const tin = TINS.find((t) => t.id === tinId)!;
  const itemsTotal = picked.reduce((a, id) => a + (PRODUCTS.find((p) => p.id === id)?.prices['250g'] ?? 0), 0);
  const total = tin.price + itemsTotal;
  const weightG = picked.length * 250;
  const kcal = Math.round(picked.reduce((a, id) => a + num(id, 'Energy') * 2.5, 0));
  const protein = Math.round(picked.reduce((a, id) => a + num(id, 'Protein') * 2.5, 0) * 10) / 10;
  const previewItems = useMemo(() => picked.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean), [picked]);

  const toggle = (id: string) => {
    setAdded(false);
    setPicked((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= tin.slots ? [...prev.slice(1), id] : [...prev, id]);
  };
  const pickTin = (id: (typeof TINS)[number]['id']) => {
    const t = TINS.find((x) => x.id === id)!;
    setTinId(id);
    setPicked((p) => p.slice(0, t.slots));
  };
  const addTin = () => {
    const names = picked.map((id) => PRODUCTS.find((x) => x.id === id)?.name).join(' · ') || 'To be curated by Voyager';
    addToCart({
      productId: `swiss-tin-${tin.id}`, custom: true,
      name: `Custom Tin — ${tin.name}`,
      meta: `${tin.slots} canisters · ${picked.length} filled · ${weightG}g · ${kcal} kcal · Label: “${label.trim() || 'VOYAGER NUTS GIFT'}” · ${names.slice(0, 55)}`,
      unitPrice: total, qty: 1, image: SPECIMENS[0]?.image,
    });
    setAdded(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-saffronDark"><span className="h-px w-10 bg-ink" /> Custom Ration &amp; Gift Tin Builder</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">Assemble the <em>tin</em> like a blueprint</h1>
      <p className="mt-4 max-w-xl text-muted">Pick a tin architecture, slot specimens into the schematic, then print a batch label. Weight, calories and protein update live.</p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-10">
          <div>
            <Step n="01" title="Select Tin Architecture" />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {TINS.map((t) => (
                <button key={t.id} onClick={() => pickTin(t.id)} aria-pressed={tinId === t.id}
                  className={`border p-2 text-left transition-all ${tinId === t.id ? 'border-ink bg-card shadow-[4px_4px_0_#141413]' : 'border-ink/15 bg-card/70 hover:border-ink/50'}`}>
                  <span className="block h-20 border border-ink/20" style={{ background: t.swatch }} />
                  <span className="block px-1 pb-1 pt-3">
                    <span className="block text-sm font-bold leading-tight">{t.name}</span>
                    <span className="mt-1 block font-mono text-xs font-bold tabular-nums text-saffronDark">+{inr(t.price)} · {t.slots} CANISTER{t.slots > 1 ? 'S' : ''}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Step n="02" title="Assign Botanical Specimens" />
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SPECIMENS.map((p) => {
                const sel = picked.includes(p.id);
                return (
                  <button key={p.id} draggable onDragStart={(e: React.DragEvent) => e.dataTransfer.setData('text/plain', p.id)}
                    onClick={() => toggle(p.id)} aria-pressed={sel}
                    className={`relative border bg-card text-left transition-all ${sel ? 'border-ink shadow-[4px_4px_0_#B8D843]' : 'border-ink/15 hover:border-ink/50'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} loading="lazy" draggable={false} className="aspect-[4/3] w-full object-cover" />
                    <span className="block px-3 py-2.5">
                      <span className="block truncate text-xs font-bold">{p.name}</span>
                      <span className="mt-0.5 block font-mono text-[11px] tabular-nums text-muted">250G · {inr(p.prices['250g'])} · {num(p.id, 'Energy')} KCAL/100G</span>
                    </span>
                    <AnimatePresence>{sel && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-saffron font-mono text-[11px] font-bold text-ink">
                        {picked.indexOf(p.id) + 1}
                      </motion.span>)}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted">Tap to slot a canister, or drag onto the schematic. {picked.length}/{tin.slots} assigned.</p>
          </div>

          <div>
            <Step n="03" title="Custom Batch Label" />
            <div className="relative mt-4">
              <ScanBarcode size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-saffronDark" />
              <input value={label} onChange={(e) => { setLabel(e.target.value.slice(0, 36)); setAdded(false); }} maxLength={36}
                placeholder="Recipient name or corporate branding — e.g. AARAV & MEERA"
                aria-label="Batch label text"
                className="w-full border border-ink/20 bg-card py-4 pl-11 pr-4 font-mono text-sm uppercase tracking-[0.12em] focus:border-ink focus:outline-none focus:ring-2 focus:ring-saffron/60" />
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted">{label.length}/36 · printed live on the specimen label below.</p>
          </div>
        </div>

        <div className="lg:sticky lg:top-36">
          <div className="border border-ink bg-card shadow-[8px_8px_0_#141413]">
            <div className="flex items-center justify-between border-b border-ink/15 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em]">
              <span>Tin schematic · front elevation</span><span className="bg-saffron px-2 py-1 text-ink">{tin.slots} CAN</span>
            </div>
            <div className="px-5 py-5" onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); if (id && !picked.includes(id)) toggle(id); }}>
              <div className={`grid gap-2.5 ${tin.slots === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {Array.from({ length: tin.slots }).map((_, i) => {
                  const item = previewItems[i];
                  return (
                    <motion.div key={item ? item.id : `empty-${i}`} layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                      className={`relative aspect-[4/3] overflow-hidden border ${item ? 'border-ink bg-sand' : 'flex items-center justify-center border-dashed border-ink/30 bg-page font-mono text-[10px] uppercase tracking-widest text-muted'}`}>
                      {item ? (<>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink px-2 py-1 font-mono text-[9px] font-bold text-cream"><span className="truncate">{item.name}</span><span className="tabular-nums">S{String(i + 1).padStart(2, '0')}</span></span>
                      </>) : <span>Slot {String(i + 1).padStart(2, '0')}</span>}
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-4 border border-ink bg-page px-4 py-3" aria-live="polite">
                <div className="flex items-center justify-between font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-muted">
                  <span>Voyager Nuts · Specimen label</span><span className="tabular-nums">Batch #IND-2026</span>
                </div>
                <p className="mt-1.5 truncate font-mono text-base font-bold uppercase tracking-[0.14em]">{label.trim() || 'Your recipient name'}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{tin.name} · FSSAI 10012043001234</p>
                <div aria-hidden className="mt-2 flex h-6 items-stretch gap-[2px]">
                  {Array.from({ length: 42 }).map((_, i) => <span key={i} className="bg-ink" style={{ width: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1 }} />)}
                </div>
              </div>
            </div>
            <div className="border-t border-ink/15 px-5 py-4 font-mono text-sm">
              <div className="grid grid-cols-4 gap-2 text-center">
                {[['WEIGHT', `${weightG}G`], ['ENERGY', `${kcal} KCAL`], ['PROTEIN', `${protein}G`], ['CANISTERS', `${picked.length}/${tin.slots}`]].map(([k, v]) => (
                  <div key={k} className="border border-ink/15 bg-page px-1 py-2">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">{k}</p>
                    <p className="mt-0.5 text-sm font-bold tabular-nums">{v}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-center justify-between"><span className="text-muted">{tin.name} · fixed</span><span className="tabular-nums">{inr(tin.price)}</span></p>
              <p className="mt-1 flex items-center justify-between"><span className="text-muted">{picked.length} × 250g specimens</span><span className="tabular-nums">{inr(itemsTotal)}</span></p>
              <p className="mt-2 flex items-center justify-between border-t border-dashed border-ink/25 pt-2 text-lg font-bold"><span>TOTAL</span><span className="tabular-nums">{inr(total)}</span></p>
              <motion.button whileTap={{ scale: 0.98 }} onClick={addTin}
                className={`mt-4 flex w-full items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-[0.16em] transition-colors ${added ? 'bg-cardamom text-onaccent' : 'bg-saffron text-ink hover:bg-espresso hover:text-cream'}`}>
                {added ? <><Check size={17} /> Labelled &amp; added to basket</> : <>Add tin to basket · {inr(total)}</>}
              </motion.button>
              <p className="mt-2 text-center text-[11px] text-muted">Dispatched in 24h · free express shipping over ₹999 · COD available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-2xl font-bold">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink font-mono text-xs font-bold text-saffron">{n}</span>{title}
    </h2>
  );
}
