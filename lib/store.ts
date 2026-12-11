import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WeightKey, Product } from './data';
import { applyTheme, getTheme, type ThemeId } from './themes';

export interface CartLine {
  key: string; productId: string; custom?: boolean;
  name: string; meta: string; weight?: WeightKey; unitPrice: number; qty: number; image?: string;
}
interface State {
  cart: CartLine[]; cartOpen: boolean;
  view: 'home' | 'shop' | 'studio' | 'checkout';
  quickView: Product | null;
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  addToCart: (l: Omit<CartLine, 'key'>) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  setCartOpen: (v: boolean) => void;
  go: (v: State['view']) => void;
  setQuickView: (p: Product | null) => void;
  cartCount: () => number; cartTotal: () => number;
}
export const useStore = create<State>()(
  persist(
    (set, get) => ({
      cart: [], cartOpen: false, view: 'home', quickView: null,
      theme: 'heritage',
      setTheme: (theme) => { set({ theme }); applyTheme(getTheme(theme)); },
      addToCart: (l) => {
        const key = `${l.productId}|${l.weight ?? l.meta}`;
        set((s) => {
          const ex = s.cart.find((c) => c.key === key);
          if (ex) return { cart: s.cart.map((c) => c.key === key ? { ...c, qty: c.qty + l.qty } : c), cartOpen: true };
          return { cart: [...s.cart, { ...l, key }], cartOpen: true };
        });
      },
      setQty: (key, qty) => set((s) => ({ cart: qty <= 0 ? s.cart.filter((c) => c.key !== key) : s.cart.map((c) => c.key === key ? { ...c, qty } : c) })),
      removeLine: (key) => set((s) => ({ cart: s.cart.filter((c) => c.key !== key) })),
      clearCart: () => set({ cart: [] }),
      setCartOpen: (v) => set({ cartOpen: v }),
      go: (v) => set({ view: v, cartOpen: false }),
      setQuickView: (p) => set({ quickView: p }),
      cartCount: () => get().cart.reduce((a, c) => a + c.qty, 0),
      cartTotal: () => get().cart.reduce((a, c) => a + c.qty * c.unitPrice, 0),
    }),
    {
      name: 'voyager-nuts-store',
      // Do not load the saved state before the first render: the server page
      // uses the default theme, so a saved theme there made React report a
      // hydration mismatch and left the theme unapplied. The page loads the
      // saved state in a useEffect after mount instead (app/page.tsx).
      skipHydration: true,
      partialize: (s) => ({ cart: s.cart, theme: s.theme }),
      onRehydrateStorage: () => (state) => { if (state?.theme) applyTheme(getTheme(state.theme)); },
    }
  )
);
export const productLine = (p: Product, w: WeightKey, qty = 1): Omit<CartLine, 'key'> => ({
  productId: p.id, name: p.name, meta: `${w} · ${p.origin.split('·')[0].trim()}`, weight: w,
  unitPrice: p.prices[w], qty, image: p.image,
});
