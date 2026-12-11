'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, Truck, MapPin, Gift, ArrowRight, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { inr, FREE_SHIPPING, PIN_HINTS } from '@/lib/data';
import { useStore } from '@/lib/store';

export default function CartDrawer() {
  const cart = useStore((s) => s.cart); const open = useStore((s) => s.cartOpen);
  const setOpen = useStore((s) => s.setCartOpen); const setQty = useStore((s) => s.setQty);
  const removeLine = useStore((s) => s.removeLine); const go = useStore((s) => s.go);
  const total = useStore((s) => s.cartTotal());
  const theme = useStore((s) => s.theme);
  const swiss = theme === 'swiss';
  const [pin, setPin] = useState(''); const [pinMsg, setPinMsg] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const pct = Math.min(100, Math.round((total / FREE_SHIPPING) * 100));
  const hint = useMemo(() => PIN_HINTS[pin.slice(0, 3)], [pin]);
  const checkPin = () => {
    if (!/^\d{6}$/.test(pin)) { setPinMsg('Enter a valid 6-digit Indian PIN code.'); return; }
    setPinMsg(hint ? `Delivering to ${hint.city} (${pin}) in ${hint.days}. Free shipping unlocked above ₹999.` : `We deliver to ${pin} in 3–5 days across India.`);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)} className="fixed inset-0 z-50 bg-espresso/55 backdrop-blur-sm" />
          <motion.aside role="dialog" aria-label="Shopping cart"
            initial={{ x: '105%' }} animate={{ x: 0 }} exit={{ x: '105%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-page/90 shadow-luxe backdrop-blur-2xl ${swiss ? 'border-l border-ink bg-card' : ''}`}>
            <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
              <div>
                <h2 className="font-serif-luxe text-2xl font-bold">Your Basket</h2>
                <p className="text-xs text-muted">{cart.length ? `${cart.reduce((a, c) => a + c.qty, 0)} item(s) · nitrogen-flushed fresh` : 'Freshness, sealed with care'}</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close cart" className="flex h-10 w-10 items-center justify-center rounded-full bg-card shadow ring-1 ring-ink/10 hover:rotate-90 transition-transform duration-500"><X size={18} /></button>
            </div>

            <div className="border-b border-espresso/10 px-6 py-4">
              <p className="flex items-center gap-2 text-xs font-bold">{total >= FREE_SHIPPING ? <><Truck size={14} className="text-cardamom" /> <span className="text-cardamom">Free pan-India shipping unlocked</span></> : <>Add <span className="text-saffronDark">{inr(FREE_SHIPPING - total)}</span> more for free shipping</>}</p>
              <div className={`mt-2.5 h-2 overflow-hidden bg-sand ${swiss ? '' : 'rounded-full'}`}><motion.div className={`h-full bg-gradient-to-r from-cardamom via-saffron to-saffronDark ${swiss ? '' : 'rounded-full'}`} animate={{ width: `${pct}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} /></div>
              <div className="mt-4 flex gap-2">
                <div className="relative flex-1">
                  <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric"
                    placeholder="PIN code — try 400001" aria-label="Delivery PIN code"
                    className="w-full rounded-full bg-card py-2.5 pl-9 pr-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
                </div>
                <button onClick={checkPin} className="rounded-full bg-espresso px-4 text-xs font-bold text-cream hover:bg-saffron hover:text-ink transition-colors">Check</button>
              </div>
              {pinMsg && <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-xs font-semibold text-cardamom">{pinMsg}</motion.p>}
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5" data-lenis-prevent>
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sand text-saffron"><Gift size={32} /></span>
                  <p className="mt-4 font-serif-luxe text-2xl font-semibold">Your basket awaits its harvest</p>
                  <p className="mt-1 text-sm text-muted">Start with our bestsellers — they ship today.</p>
                  <button onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }} className="mt-5 rounded-full bg-saffron px-6 py-3 text-sm font-bold text-onaccent">Explore the Harvest</button>
                </div>
              ) : cart.map((l) => (
                <motion.div key={l.key} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }}
                  className="flex gap-3 rounded-2xl bg-card p-3 shadow-soft ring-1 ring-ink/5">
                  {l.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={l.image} alt={l.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                  ) : (
                    <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-espresso font-serif-luxe text-xl font-bold text-brass">V</span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif-luxe text-[1.05rem] font-bold leading-tight">{l.name}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-muted">{l.meta}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="flex items-center gap-1 rounded-full bg-sand px-1.5 py-1">
                        <button aria-label="Decrease quantity" onClick={() => setQty(l.key, l.qty - 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-card shadow-sm"><Minus size={12} /></button>
                        <motion.span key={l.qty} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="min-w-5 text-center text-xs font-extrabold">{l.qty}</motion.span>
                        <button aria-label="Increase quantity" onClick={() => setQty(l.key, l.qty + 1)} className="flex h-6 w-6 items-center justify-center rounded-full bg-card shadow-sm"><Plus size={12} /></button>
                      </span>
                      <span className="text-sm font-extrabold">{inr(l.qty * l.unitPrice)}</span>
                    </div>
                  </div>
                  <button aria-label={`Remove ${l.name}`} onClick={() => removeLine(l.key)} className="self-start text-muted hover:text-red-600"><Trash2 size={16} /></button>
                </motion.div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-espresso/10 px-6 py-5">
                <div className="space-y-1.5 text-sm">
                  <p className="flex justify-between text-muted"><span>Subtotal</span><span className={`font-bold text-ink ${swiss ? 'font-mono tabular-nums' : ''}`}>{inr(total)}</span></p>
                  <p className="flex justify-between text-muted"><span>Shipping</span><span className="font-bold text-cardamom">{total >= FREE_SHIPPING ? 'Free' : inr(79)}</span></p>
                  <p className={`flex justify-between border-t border-dashed border-espresso/15 pt-2 text-base font-extrabold ${swiss ? 'font-mono' : ''}`}><span>Total</span><span className={swiss ? 'tabular-nums' : ''}>{inr(total + (total >= FREE_SHIPPING ? 0 : 79))}</span></p>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted"><ShieldCheck size={13} className="text-cardamom" /> UPI · Cards · Cash on Delivery accepted</p>
                <button onClick={() => { go('checkout'); setOpen(false); window.scrollTo({ top: 0 }); }}
                  className="liquid-btn mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-saffron py-4 text-sm font-bold text-onaccent hover:text-ink transition-colors">
                  Proceed to Checkout <ArrowRight size={16} />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
