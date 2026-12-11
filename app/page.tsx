'use client';
import { useLayoutEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CartDrawer from '@/components/CartDrawer';
import QuickView from '@/components/QuickView';
import SpotlightAura from '@/components/SpotlightAura';
import Shop from '@/components/Shop';
import Studio from '@/components/Studio';
import SwissStudio from '@/components/SwissStudio';
import Checkout from '@/components/Checkout';
import { Hero, RoyalHero, SwissHero, WellnessShowcase, SwissGoalMatrix, SwissLedger, Marquee, Bento, OriginExplorer, Bestsellers, GiftingBanner, Ritual, StatsBar } from '@/components/HomeSections';
import { useStore } from '@/lib/store';
import { applyTheme, getTheme } from '@/lib/themes';

export default function Page() {
  const view = useStore((s) => s.view);
  const theme = useStore((s) => s.theme);

  useLayoutEffect(() => {
    // Load the saved theme and cart after the first render. Rendering with
    // the saved theme at once mismatched the server page and stopped the
    // saved colours from being applied.
    useStore.persist.rehydrate();
    useStore.subscribe((s) => { applyTheme(getTheme(s.theme)); });
    applyTheme(getTheme(useStore.getState().theme));
  }, []);

  useLayoutEffect(() => {
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const sync = () => ScrollTrigger.refresh();
    const t = setTimeout(sync, 400);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); lenis.destroy(); };
  }, [view]);

  return (
    <div className="min-h-screen">
      <Preloader />
      <SpotlightAura />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          {view === 'home' && (
            <>
              {theme === 'swiss' ? <SwissHero /> : theme === 'royal' ? <RoyalHero /> : <Hero />}
              <Marquee />
              <Bento />
              {theme === 'royal' && <WellnessShowcase />}
              {theme === 'swiss' && <SwissGoalMatrix />}
              <StatsBar />
              {theme === 'swiss' ? <SwissLedger /> : <OriginExplorer />}
              <Bestsellers />
              <GiftingBanner />
              <Ritual />
            </>
          )}
          {view === 'shop' && <Shop />}
          {view === 'studio' && (theme === 'swiss' ? <SwissStudio /> : <Studio />)}
          {view === 'checkout' && <Checkout />}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <QuickView />
    </div>
  );
}
