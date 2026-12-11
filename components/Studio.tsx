'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Gift, Sparkles, PenLine, BadgePercent, Building2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BOX_FINISHES, HAMPER_ITEMS, SLOT_OPTIONS, inr } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Eyebrow, EASE } from './ui';

const RIBBONS = [
  { id: 'marigold', name: 'Marigold', hex: '#E07A16' },
  { id: 'emerald', name: 'Emerald', hex: '#0E4D45' },
  { id: 'crimson', name: 'Crimson', hex: '#9E2A2B' },
] as const;

export default function Studio() {
  const addToCart = useStore((s) => s.addToCart);
  const theme = useStore((s) => s.theme);
  const royal = theme === 'royal';
  const boxName = (id: string, name: string) =>
    royal ? ({ emerald: 'Royal Peacock Velvet Trunk', brass: 'Jaipur Pichwai Art Tin', teakwood: 'Hammered Brass & Teak Chest' } as Record<string, string>)[id] ?? name : name;
  const [finishId, setFinishId] = useState('emerald');
  const [slots, setSlots] = useState<(typeof SLOT_OPTIONS)[number]>(6);
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [ribbonId, setRibbonId] = useState<(typeof RIBBONS)[number]['id']>('marigold');
  const [burst, setBurst] = useState(0);
  const ribbon = RIBBONS.find((r) => r.id === ribbonId) ?? RIBBONS[0];

  const finish = BOX_FINISHES.find((b) => b.id === finishId)!;
  const finishName = boxName(finish.id, finish.name);
  const itemsTotal = picked.reduce((a, id) => {
    const p = HAMPER_ITEMS.find((x) => x.id === id);
    return a + (p ? p.prices['250g'] : 0);
  }, 0);
  const volumePct = qty >= 50 ? 25 : qty >= 25 ? 18 : qty >= 10 ? 12 : qty >= 5 ? 8 : 0;
  const subtotal = (finish.price + itemsTotal) * qty;
  const discount = Math.round((subtotal * volumePct) / 100);
  const total = subtotal - discount;
  const fullSlots = picked.length >= slots;

  const toggle = (id: string) => {
    setAdded(false);
    if (!picked.includes(id)) setBurst(Date.now());
    setPicked((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= slots ? [...prev.slice(1), id] : [...prev, id]);
  };
  const changeSlots = (n: (typeof SLOT_OPTIONS)[number]) => { setSlots(n); setPicked((p) => p.slice(0, n)); };

  const gridCols = slots === 9 ? 'grid-cols-3' : slots === 6 ? 'grid-cols-3' : 'grid-cols-2';
  const cellH = slots === 9 ? 'aspect-[4/3]' : slots === 6 ? 'aspect-square' : 'aspect-[4/3]';

  const addHamper = () => {
    const names = picked.map((id) => HAMPER_ITEMS.find((x) => x.id === id)?.name).join(' · ') || 'Empty slots to be curated';
    addToCart({
      productId: `hamper-${finishId}-${slots}`, custom: true,
      name: `Build Your Hamper — ${finishName}`,
      meta: `${slots} jars · ${picked.length} filled · ${ribbon.name} ribbon${note ? ` · Note: “${note.slice(0, 40)}”` : ''} · ${names.slice(0, 60)}`,
      unitPrice: Math.round(total / qty), qty, image: HAMPER_ITEMS[0]?.image,
    });
    setAdded(true);
  };

  const previewItems = useMemo(() => picked.map((id) => HAMPER_ITEMS.find((x) => x.id === id)!).filter(Boolean), [picked]);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <Eyebrow>Build Your Own Hamper · Signature Studio</Eyebrow>
      <h1 className="mt-3 max-w-2xl font-serif-luxe text-4xl font-semibold leading-tight sm:text-6xl">Compose a box worthy of the <em className="text-saffronDark">occasion</em></h1>
      <p className="mt-4 max-w-xl text-muted">Choose a finish, fill your slots jar by jar, and watch it come together live. Price updates as you compose — corporate volume discounts apply automatically.</p>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* LEFT: configurator */}
        <div className="space-y-8">
          <div>
            <Step n="1" title="Choose your box finish" />
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {BOX_FINISHES.map((b) => (
                <button key={b.id} onClick={() => setFinishId(b.id)} aria-pressed={finishId === b.id}
                  className={`rounded-3xl p-2 text-left ring-2 transition-all duration-500 ${finishId === b.id ? 'bg-card shadow-luxe' : 'bg-card/60 hover:bg-card'}`}
                  style={{ ['--tw-ring-color' as string]: finishId === b.id ? b.ring : 'transparent' }}>
                  <span className="block h-20 rounded-2xl shadow-inner" style={{ background: b.swatch }} />
                  <span className="flex items-start justify-between gap-2 px-2 pb-1 pt-3">
                    <span><span className="block text-sm font-extrabold leading-tight">{boxName(b.id, b.name)}</span><span className="mt-0.5 block text-[11px] text-muted">{b.desc}</span></span>
                    <span className="text-sm font-extrabold text-saffronDark">+{inr(b.price)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Step n="2" title="How many jars?" />
            <div className="mt-3 flex gap-2">
              {SLOT_OPTIONS.map((n) => (
                <button key={n} onClick={() => changeSlots(n)} aria-pressed={slots === n}
                  className={`rounded-full px-6 py-3 text-sm font-extrabold transition-all ${slots === n ? 'bg-espresso text-cream shadow' : 'bg-card text-muted ring-1 ring-ink/10 hover:ring-saffron'}`}>
                  {n} jars{n === 9 ? ' · Grand' : n === 6 ? ' · Classic' : ' · Petit'}
                </button>
              ))}
              <span className={`ml-auto self-center text-xs font-bold ${fullSlots ? 'text-cardamom' : 'text-saffronDark'}`}>{picked.length}/{slots} filled{fullSlots ? ' — beautiful' : ''}</span>
            </div>
          </div>

          <div>
            <Step n="3" title="Tap jars to fill the box — or drag them onto the preview" />
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HAMPER_ITEMS.map((p) => {
                const sel = picked.includes(p.id); const order = picked.indexOf(p.id);
                return (
                  <button key={p.id}
                    draggable onDragStart={(e: React.DragEvent) => e.dataTransfer.setData('text/plain', p.id)}
                    onClick={() => toggle(p.id)} aria-pressed={sel}
                    className={`group relative overflow-hidden rounded-2xl bg-card text-left shadow-soft ring-2 transition-all ${sel ? 'scale-[0.97] ring-saffron' : 'hover:ring-saffron/50'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.name} loading="lazy" draggable={false} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="block px-3 py-2.5">
                      <span className="block truncate text-xs font-bold">{p.name}</span>
                      <span className="block text-[11px] font-semibold text-muted">250g jar · {inr(p.prices['250g'])}</span>
                    </span>
                    <AnimatePresence>
                      {sel && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-saffron text-[11px] font-extrabold text-onaccent shadow">
                          {order + 1}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-muted">Tip: drag a jar straight onto the box preview on desktop, or simply tap.</p>
          </div>

          <div>
            <Step n="4" title="Silk ribbon & keepsake card" />
            <div className="mt-3 flex flex-wrap gap-2">
              {RIBBONS.map((r) => (
                <button key={r.id} onClick={() => setRibbonId(r.id)} aria-pressed={ribbonId === r.id}
                  className={`flex items-center gap-2.5 rounded-full bg-card py-2 pl-2.5 pr-5 text-sm font-bold shadow-soft ring-2 transition-all ${ribbonId === r.id ? 'ring-saffron' : 'ring-transparent hover:ring-saffron/40'}`}>
                  <span className="h-7 w-7 rounded-full shadow-inner ring-1 ring-ink/10" style={{ background: `linear-gradient(135deg, ${r.hex}, ${r.hex}99)` }} />
                  {r.name}
                </button>
              ))}
              <span className="self-center text-xs font-semibold text-muted">The note below is printed on an illustrated keepsake card.</span>
            </div>
          </div>

          <div>
            <Step n="5" title="Gold-foil gift note (optional)" />
            <div className="relative mt-3">
              <PenLine size={16} className="absolute left-4 top-4 text-saffron" />
              <textarea value={note} onChange={(e) => setNote(e.target.value.slice(0, 140))} rows={3}
                placeholder="“Dear Aarav & Meera — wishing you a golden beginning. With love, the Sharmas”"
                className="w-full resize-none rounded-3xl bg-card py-3.5 pl-11 pr-4 text-sm shadow-soft ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
              <span className="absolute bottom-3 right-4 text-[10px] font-bold text-muted">{note.length}/140</span>
            </div>
          </div>

          <div>
            <Step n="6" title="How many hampers?" />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-card px-2 py-2 shadow-soft ring-1 ring-ink/10">
                <button aria-label="Fewer hampers" onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-sand font-extrabold">−</button>
                <input type="number" min={1} max={500} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
                  className="w-16 text-center text-sm font-extrabold focus:outline-none" aria-label="Number of hampers" />
                <button aria-label="More hampers" onClick={() => setQty(Math.min(500, qty + 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-sand font-extrabold">+</button>
              </span>
              {[{ n: 5, d: '8% off' }, { n: 10, d: '12% off' }, { n: 25, d: '18% off' }, { n: 50, d: '25% off' }].map((t) => (
                <button key={t.n} onClick={() => setQty(t.n)} className={`rounded-full px-4 py-2 text-xs font-bold ring-1 transition ${qty >= t.n ? 'bg-cardamom text-onaccent ring-cardamom' : 'bg-card text-muted ring-ink/10 hover:ring-cardamom'}`}>
                  {t.n}+ × {t.d}
                </button>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-muted"><Building2 size={13} className="text-cardamom" /> Ordering for office, wedding or festive bulk? Discounts apply instantly — GST invoice included.</p>
          </div>
        </div>

        {/* RIGHT: live preview */}
        <div className="lg:sticky lg:top-36">
          <div className="overflow-hidden rounded-[1.8rem] bg-espresso text-cream shadow-luxe">
            <div className={`relative p-5 transition-all duration-700 sm:p-6`} style={{ background: `linear-gradient(160deg, ${finish.ring}33, transparent 55%)` }}>
              <span className="absolute inset-x-0 top-0 h-2.5 transition-colors duration-500" style={{ background: ribbon.hex }} aria-hidden />
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-brass"><Gift size={14} /> Live preview</p>
                <span className="rounded-full bg-page/10 px-3 py-1 text-[10px] font-bold ring-1 ring-page/25">{finishName}</span>
              </div>
              <div className="relative mt-4 rounded-[1.2rem] bg-black/25 p-3 ring-1 ring-page/15"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); if (id && !picked.includes(id)) toggle(id); }}>
                <div className={`grid ${gridCols} gap-2.5`}>
                  {Array.from({ length: slots }).map((_, i) => {
                    const item = previewItems[i];
                    return (
                      <motion.div key={item ? item.id : `empty-${i}`} layout
                        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 15 }}
                        className={`${cellH} relative overflow-hidden rounded-xl ${item ? 'bg-card' : 'flex items-center justify-center border border-dashed border-alabaster/35 bg-page/5'}`}>
                        {item ? (
                          <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                            <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-espresso/85 px-2 pb-1.5 pt-4 text-[9px] font-bold text-cream">{item.name}</span>
                          </>
                        ) : (
                          <span className="text-center text-[10px] font-bold uppercase tracking-widest text-cream/60">Slot {i + 1}</span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
                {burst > 0 && <PetalBurst key={burst} onDone={() => setBurst(0)} />}
              </div>
              <AnimatePresence>
                {note && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mt-4 rounded-xl bg-page px-4 py-3 text-center font-serif-luxe text-base italic text-ink shadow">
                    “{note}”
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className="border-t border-alabaster/15 px-6 py-5">
              <div className="space-y-1.5 text-sm text-cream/80">
                <p className="flex justify-between"><span>{finishName} box</span><span className="font-bold text-cream">{inr(finish.price * qty)}</span></p>
                <p className="flex justify-between"><span>{picked.length} × 250g jars</span><span className="font-bold text-cream">{inr(itemsTotal * qty)}</span></p>
                {volumePct > 0 && <p className="flex justify-between text-brass"><span className="flex items-center gap-1"><BadgePercent size={14} /> Volume discount {volumePct}%</span><span>−{inr(discount)}</span></p>}
                <p className="flex justify-between border-t border-dashed border-alabaster/25 pt-2 text-lg font-extrabold text-cream"><span>Total</span><span>{inr(total)}</span></p>
                {qty > 1 && <p className="text-right text-[11px] text-cream/60">{inr(Math.round(total / qty))} per hamper</p>}
              </div>
              <motion.button whileTap={{ scale: 0.97 }} onClick={addHamper}
                className={`liquid-btn mt-4 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition-colors ${added ? 'bg-cardamom text-onaccent' : 'bg-saffron text-onaccent hover:text-ink'}`}>
                {added ? <><Check size={17} /> Added to basket — view cart</> : <><Sparkles size={16} /> Add Hamper to Basket · {inr(total)}</>}
              </motion.button>
              <p className="mt-2.5 text-center text-[11px] text-cream/55">Hand-packed in 24h · free shipping over ₹999 · COD available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="flex items-center gap-3 font-serif-luxe text-2xl font-semibold">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-saffron font-sans text-xs font-extrabold text-onaccent shadow">{n}</span>{title}
    </h2>
  );
}

function PetalBurst({ onDone }: { onDone: () => void }) {
  const petals: [number, number][] = [
    [-90, -70], [-40, -105], [30, -95], [85, -60], [110, 10],
    [70, 60], [10, 95], [-55, 80], [-105, 25], [0, -60],
  ];
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center" aria-hidden>
      {petals.map(([x, y], i) => (
        <motion.span key={i} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x, y, opacity: 0, scale: 0.5, rotate: x }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          onAnimationComplete={i === 0 ? onDone : undefined}
          className="absolute h-2.5 w-2.5 rounded-full"
          style={{ background: i % 3 === 0 ? '#9E2A2B' : i % 3 === 1 ? '#E07A16' : '#B8860B' }} />
      ))}
    </div>
  );
}
