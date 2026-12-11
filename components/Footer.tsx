'use client';
import { ShieldCheck, Leaf, Snowflake, Truck, Instagram, Facebook, Youtube } from 'lucide-react';
import { useStore } from '@/lib/store';

const trust = [
  { icon: Leaf, title: '100% Farm Direct', sub: 'Sourced at origin, no middlemen' },
  { icon: Snowflake, title: 'Nitrogen-Flushed', sub: 'Sealed fresh within 48 hours' },
  { icon: ShieldCheck, title: 'FSSAI Certified', sub: 'Licence 10012043001234 · lab tested' },
  { icon: Truck, title: 'Pan-India Express', sub: '1–4 day delivery, COD available' },
];

export default function Footer() {
  const go = useStore((s) => s.go);
  const nav = (v: 'home' | 'shop' | 'studio') => { go(v); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {trust.map((t) => (
          <div key={t.title} className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/15 text-brass ring-1 ring-saffron/30"><t.icon size={19} /></span>
            <span><span className="block text-sm font-bold">{t.title}</span><span className="mt-0.5 block text-xs text-cream/60">{t.sub}</span></span>
          </div>
        ))}
      </div>
      <div className="gold-line mx-auto max-w-7xl opacity-40" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.png`} alt="Voyager Nuts logo" className="h-12 w-12 shrink-0 rounded-full bg-cream object-contain p-1" />
            <p className="font-serif-luxe text-3xl font-bold">Voyager <span className="text-saffron">Nuts</span></p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">Nature’s finest harvest, curated for the connoisseur. From Pulwama orchards to your table — traceable, tested, and roasted slow.</p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" onClick={(e) => e.preventDefault()} className="flex h-10 w-10 items-center justify-center rounded-full bg-page/10 ring-1 ring-page/15 transition hover:bg-saffron hover:text-ink"><Icon size={17} /></a>
            ))}
          </div>
        </div>
        <nav aria-label="Shop">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">Shop</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
            <li><button className="hover:text-saffron" onClick={() => nav('shop')}>All dry fruits</button></li>
            <li><button className="hover:text-saffron" onClick={() => nav('shop')}>Royal Almonds</button></li>
            <li><button className="hover:text-saffron" onClick={() => nav('shop')}>Saffron &amp; Berries</button></li>
            <li><button className="hover:text-saffron" onClick={() => nav('studio')}>Festive hampers</button></li>
          </ul>
        </nav>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brass">Care</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
            <li>Shipping &amp; COD policy</li><li>Returns within 7 days</li>
            <li>Bulk &amp; corporate orders</li><li>hello@voyagernuts.in</li><li>+91 98765 43210</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-alabaster/10 py-5 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} Voyager Nuts · Made in India · FSSAI Lic. No. 10012043001234
      </div>
    </footer>
  );
}
