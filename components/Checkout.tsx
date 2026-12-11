'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CreditCard, Banknote, Wallet, ShieldCheck, Truck, MapPin, PartyPopper, ArrowLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import { inr, FREE_SHIPPING, PIN_HINTS } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Eyebrow } from './ui';

type PayMethod = 'upi' | 'card' | 'cod';
const PAY_OPTIONS: { id: PayMethod; icon: typeof Wallet; title: string; sub: string; tag?: string }[] = [
  { id: 'upi', icon: Wallet, title: 'UPI', sub: 'GPay · PhonePe · Paytm · BHIM', tag: 'Recommended' },
  { id: 'card', icon: CreditCard, title: 'Card', sub: 'Credit & debit · all networks' },
  { id: 'cod', icon: Banknote, title: 'Cash on Delivery', sub: 'Pay when your harvest arrives', tag: 'No prepay' },
];

export default function Checkout() {
  const cart = useStore((s) => s.cart); const total = useStore((s) => s.cartTotal());
  const clearCart = useStore((s) => s.clearCart); const go = useStore((s) => s.go);
  const [pay, setPay] = useState<PayMethod>('upi');
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pin: '' });
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const shipping = total >= FREE_SHIPPING || total === 0 ? 0 : 79;
  const grand = total + shipping;
  const pinHint = useMemo(() => PIN_HINTS[form.pin.slice(0, 3)], [form.pin]);
  const valid = form.name.trim().length >= 2 && /^\d{10}$/.test(form.phone.replace(/\s/g, '')) && form.address.trim().length >= 8 && /^\d{6}$/.test(form.pin) && cart.length > 0;

  const place = () => {
    if (!valid) return;
    setOrderId(`VN${Math.floor(100000 + Math.random() * 900000)}`);
    setPlaced(true); clearCart();
  };

  if (placed) {
    return (
      <section className="mx-auto max-w-2xl px-4 pb-24 pt-40 text-center sm:px-6 lg:pt-48">
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-cardamom text-cream shadow-luxe">
          <PartyPopper size={40} />
        </motion.div>
        <h1 className="mt-6 font-serif-luxe text-4xl font-semibold sm:text-5xl">Shukriya, {form.name.split(' ')[0]}!</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">Order <b className="text-ink">{orderId}</b> is confirmed. {pay === 'cod' ? 'Keep the cash ready — we will bring your harvest to the door.' : pay === 'upi' ? 'A UPI collect request has been sent to your app.' : 'Payment is being processed securely.'} Confirmation is on its way by SMS and email.</p>
        <div className="mx-auto mt-8 max-w-sm rounded-3xl bg-card p-6 text-left shadow-soft ring-1 ring-ink/5">
          <p className="flex items-center gap-2 text-sm font-bold"><Truck size={16} className="text-saffron" /> Delivery estimate</p>
          <p className="mt-1.5 text-sm text-muted">{pinHint ? `${pinHint.city} (${form.pin}) · ${pinHint.days}` : `${form.city || 'Your city'} (${form.pin}) · 3–4 days`} · Nitrogen-flushed, tamper-proof packing.</p>
          <p className="mt-4 flex items-center gap-2 text-sm font-bold"><ShieldCheck size={16} className="text-cardamom" /> FSSAI certified · easy 7-day returns</p>
        </div>
        <button onClick={() => { go('home'); window.scrollTo({ top: 0 }); }} className="mt-8 rounded-full bg-espresso px-8 py-3.5 text-sm font-bold text-cream hover:bg-saffron hover:text-ink transition-colors">Continue exploring</button>
      </section>
    );
  }

  const field = (label: string, key: keyof typeof form, ph: string, inputMode?: 'numeric' | 'tel' | 'text') => (
    <label className="block">
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{label}</span>
      <input value={form[key]} inputMode={inputMode} placeholder={ph}
        onChange={(e) => setForm({ ...form, [key]: inputMode === 'numeric' ? e.target.value.replace(/\D/g, '').slice(0, 6) : e.target.value })}
        className={`mt-1.5 w-full rounded-2xl bg-card px-4 py-3 text-sm ring-1 transition focus:outline-none focus:ring-saffron ${key === 'pin' && form.pin.length === 6 && !pinHint ? 'ring-red-400' : 'ring-ink/10'}`} />
    </label>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <Eyebrow>Secure Checkout</Eyebrow>
      <h1 className="mt-3 font-serif-luxe text-4xl font-semibold sm:text-5xl">Almost home, <em className="text-saffronDark">almost harvest</em></h1>

      {cart.length === 0 ? (
        <div className="mt-10 rounded-[1.6rem] bg-card px-6 py-20 text-center shadow-soft">
          <p className="font-serif-luxe text-3xl font-semibold">Your basket is empty</p>
          <p className="mt-2 text-sm text-muted">Add a jar or two first — the Mamra almonds are calling.</p>
          <button onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }} className="mt-5 rounded-full bg-saffron px-7 py-3 text-sm font-bold text-onaccent">Go to shop</button>
        </div>
      ) : (
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="rounded-[1.6rem] bg-card p-6 shadow-soft ring-1 ring-ink/5 sm:p-7">
              <h2 className="flex items-center gap-2 font-serif-luxe text-2xl font-semibold"><MapPin size={19} className="text-saffron" /> Delivery details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {field('Full name', 'name', 'Aarav Sharma')}
                {field('Mobile (10-digit)', 'phone', '98765 43210', 'tel')}
                <div className="sm:col-span-2">{field('Address', 'address', 'Flat 402, Palm Grove, MG Road')}</div>
                {field('City', 'city', 'Mumbai')}
                <div>
                  {field('PIN code', 'pin', '400001', 'numeric')}
                  {form.pin.length === 6 && (
                    <p className={`mt-1.5 text-[11px] font-bold ${pinHint ? 'text-cardamom' : 'text-muted'}`}>
                      {pinHint ? `Serving ${pinHint.city} in ${pinHint.days}` : 'We deliver here in 3–5 days'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-[1.6rem] bg-card p-6 shadow-soft ring-1 ring-ink/5 sm:p-7">
              <h2 className="font-serif-luxe text-2xl font-semibold">Pay your way</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
                {PAY_OPTIONS.map((o) => (
                  <button key={o.id} role="radio" aria-checked={pay === o.id} onClick={() => setPay(o.id)}
                    className={`relative rounded-2xl p-4 text-left ring-2 transition-all duration-400 ${pay === o.id ? 'bg-espresso text-cream shadow-luxe ring-saffron' : 'bg-page text-ink ring-ink/10 hover:ring-saffron/60'}`}>
                    {o.tag && <span className="absolute -top-2 right-3 rounded-full bg-saffron px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-onaccent">{o.tag}</span>}
                    <o.icon size={22} className={pay === o.id ? 'text-brass' : 'text-saffron'} />
                    <span className="mt-2 block text-sm font-extrabold">{o.title}</span>
                    <span className={`mt-0.5 block text-[11px] leading-snug ${pay === o.id ? 'text-cream/70' : 'text-muted'}`}>{o.sub}</span>
                    {pay === o.id && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-saffron text-onaccent"><Check size={12} strokeWidth={3.5} /></motion.span>}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.p key={pay} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="mt-4 text-xs font-semibold text-muted">
                  {pay === 'upi' && 'You will get a collect request in GPay, PhonePe or Paytm right after placing the order.'}
                  {pay === 'card' && 'Card details are entered on a PCI-DSS secure gateway — we never see your number.'}
                  {pay === 'cod' && 'Pay in cash or UPI at your door. Please keep exact change handy for our rider.'}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="rounded-[1.6rem] bg-espresso p-6 text-cream shadow-luxe sm:p-7 lg:sticky lg:top-36">
            <h2 className="font-serif-luxe text-2xl font-semibold">Order summary</h2>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1" data-lenis-prevent>
              {cart.map((l) => (
                <div key={l.key} className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0"><span className="block truncate font-bold">{l.name}</span><span className="block text-[11px] text-cream/60">{l.meta} · ×{l.qty}</span></span>
                  <span className="shrink-0 font-extrabold">{inr(l.qty * l.unitPrice)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-1.5 border-t border-alabaster/15 pt-4 text-sm">
              <p className="flex justify-between text-cream/75"><span>Subtotal</span><span className="font-bold text-cream">{inr(total)}</span></p>
              <p className="flex justify-between text-cream/75"><span>Shipping</span><span className={`font-bold ${shipping === 0 ? 'text-brass' : 'text-cream'}`}>{shipping === 0 ? 'Free' : inr(shipping)}</span></p>
              <p className="flex justify-between border-t border-dashed border-alabaster/25 pt-2 text-lg font-extrabold"><span>Total</span><span>{inr(grand)}</span></p>
            </div>
            <button onClick={place} disabled={!valid}
              className={`mt-5 w-full rounded-full py-4 text-sm font-bold transition-all ${valid ? 'bg-saffron text-onaccent hover:bg-brass hover:text-ink' : 'cursor-not-allowed bg-page/15 text-cream/40'}`}>
              {valid ? `Place Order · ${inr(grand)}` : 'Fill delivery details to continue'}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-cream/60"><ShieldCheck size={13} className="text-brass" /> 256-bit encrypted · 100% Farm Direct · FSSAI Certified</p>
            <button onClick={() => go('shop')} className="mt-2 flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-cream/70 hover:text-brass"><ArrowLeft size={13} /> Continue shopping</button>
          </div>
        </div>
      )}
    </section>
  );
}
