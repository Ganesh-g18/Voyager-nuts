export type WeightKey = '250g' | '500g' | '1kg';
export interface Product {
  id: string; name: string; tagline: string; category: string; origin: string;
  benefit: string[]; image: string; badge?: string; rating: number; reviews: number;
  harvest: string; description: string;
  prices: Record<WeightKey, number>; mrp: Record<WeightKey, number>;
  nutrition: { label: string; value: string }[]; notes: string[];
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=80`;

export const PRODUCTS: Product[] = [
  {
    id: 'mamra-almonds', name: 'Kashmiri Royal Mamra Almonds', tagline: 'Hand-graded valley kernels, naturally sweet',
    category: 'Royal Almonds', origin: 'Kashmir Valley', benefit: ['Heart Health', 'Immunity'],
    image: img('photo-1508061253366-f7da158b6d46'), badge: 'Bestseller', rating: 4.9, reviews: 2841,
    harvest: 'Harvested Oct 2025 · Pulwama',
    description: 'Small, oil-rich Mamra kernels picked at 1,800 m. Slow sun-dried, never bleached — the almond connoisseurs swear by.',
    prices: { '250g': 545, '500g': 1050, '1kg': 1999 }, mrp: { '250g': 650, '500g': 1250, '1kg': 2400 },
    nutrition: [{ label: 'Energy', value: '578 kcal' }, { label: 'Protein', value: '21.2 g' }, { label: 'Good fats', value: '49.9 g' }, { label: 'Fibre', value: '12.5 g' }],
    notes: ['No preservatives', 'Nitrogen-flushed', 'Stone-ground check'],
  },
  {
    id: 'goan-cashews', name: 'Goan Jumbo W180 Whole Cashews', tagline: 'The largest grade, roasted golden in small batches',
    category: 'Jumbo Cashews', origin: 'Konkan Coast, Goa', benefit: ['Keto', 'Heart Health'],
    image: img('photo-1606923829579-0cb981a83e2e'), badge: 'W180 Jumbo', rating: 4.8, reviews: 1932,
    harvest: 'Harvested Feb 2026 · Pernem',
    description: 'W180 is the king of cashew grades — fewer, larger kernels per kilogram. Steam-roasted for a deep, buttery crunch.',
    prices: { '250g': 425, '500g': 820, '1kg': 1599 }, mrp: { '250g': 499, '500g': 950, '1kg': 1850 },
    nutrition: [{ label: 'Energy', value: '553 kcal' }, { label: 'Protein', value: '18.2 g' }, { label: 'Good fats', value: '43.9 g' }, { label: 'Magnesium', value: '292 mg' }],
    notes: ['Steam roasted', 'W180 grade', 'No added salt option'],
  },
  {
    id: 'zafran-pistachios', name: 'Zafran-Infused Roasted Pistachios', tagline: 'Mongra saffron kissed, gently salted',
    category: 'Saffron & Berries', origin: 'Iran · Rafsanjan', benefit: ['Immunity', 'Festive Gifting'],
    image: img('photo-1599599810769-bcde5a160d32'), badge: 'Limited Harvest', rating: 5.0, reviews: 1204,
    harvest: 'Harvested Sep 2025 · Rafsanjan',
    description: 'Plump Iranian pistachios steeped in real Mongra saffron before slow roasting. A whisper of gold in every bite.',
    prices: { '250g': 695, '500g': 1350, '1kg': 2599 }, mrp: { '250g': 799, '500g': 1550, '1kg': 2950 },
    nutrition: [{ label: 'Energy', value: '562 kcal' }, { label: 'Protein', value: '20.2 g' }, { label: 'Good fats', value: '45.3 g' }, { label: 'B6', value: '1.7 mg' }],
    notes: ['Real Mongra saffron', 'No artificial colour', 'Small-batch roast'],
  },
  {
    id: 'medjool-dates', name: 'Medjool Dates with Roasted Hazelnuts', tagline: 'Caramel-soft dates, centre-filled by hand',
    category: 'Saffron & Berries', origin: 'Jordan Valley', benefit: ['Festive Gifting', 'Immunity'],
    image: img('photo-1593904308074-e1a3f0f4d2d1'), rating: 4.9, reviews: 987,
    harvest: 'Harvested Aug 2025 · Jordan Valley',
    description: 'Jumbo Medjools stone-pitted and filled with roasted hazelnuts — Eid and Diwali boxes never looked this good.',
    prices: { '250g': 575, '500g': 1099, '1kg': 2099 }, mrp: { '250g': 699, '500g': 1299, '1kg': 2499 },
    nutrition: [{ label: 'Energy', value: '418 kcal' }, { label: 'Fibre', value: '9.8 g' }, { label: 'Potassium', value: '683 mg' }, { label: 'Natural sugars', value: '63 g' }],
    notes: ['Hand filled', 'No added sugar', 'Gift-ready'],
  },
  {
    id: 'shilajit-trail-mix', name: 'Himalayan Walnut & Trail Mix', tagline: 'Walnuts, berries and seeds for daily ritual',
    category: 'Royal Almonds', origin: 'Himachal Pradesh', benefit: ['Heart Health', 'Keto'],
    image: img('photo-1595475207225-428b62bda831'), badge: 'New', rating: 4.7, reviews: 642,
    harvest: 'Harvested Nov 2025 · Kullu',
    description: 'Brain-shaped walnuts, tart cranberries, pumpkin seeds and a touch of Himalayan pink salt. Morning-box essential.',
    prices: { '250g': 495, '500g': 949, '1kg': 1799 }, mrp: { '250g': 575, '500g': 1099, '1kg': 2050 },
    nutrition: [{ label: 'Energy', value: '541 kcal' }, { label: 'Omega-3', value: '6.2 g' }, { label: 'Protein', value: '14.8 g' }, { label: 'Fibre', value: '7.4 g' }],
    notes: ['Omega-3 rich', 'No refined sugar', 'Family recipe'],
  },
  {
    id: 'afghani-figs', name: 'Afghani Anjeer Figs', tagline: 'Sun-cured, honey-sweet first-crop figs',
    category: 'Saffron & Berries', origin: 'Afghanistan · Kandahar', benefit: ['Immunity', 'Heart Health'],
    image: img('photo-1601379760883-1bb497c558f8'), rating: 4.8, reviews: 1530,
    harvest: 'Harvested Jun 2025 · Kandahar',
    description: 'First-crop Kandahar figs, dried on the branch and checked piece by piece. Soak overnight — thank us at breakfast.',
    prices: { '250g': 385, '500g': 745, '1kg': 1449 }, mrp: { '250g': 450, '500g': 850, '1kg': 1650 },
    nutrition: [{ label: 'Energy', value: '249 kcal' }, { label: 'Fibre', value: '9.8 g' }, { label: 'Calcium', value: '162 mg' }, { label: 'Iron', value: '2.8 mg' }],
    notes: ['Branch dried', 'No sulphur', 'First crop only'],
  },
  {
    id: 'kashmir-saffron', name: 'Kashmir Mongra Saffron — 1g', tagline: 'Grade-A threads, lab-tested for purity',
    category: 'Saffron & Berries', origin: 'Pampore, Kashmir', benefit: ['Immunity', 'Festive Gifting'],
    image: img('photo-1596040033229-a9821ebd058d'), badge: 'Dearest Spice', rating: 5.0, reviews: 876,
    harvest: 'Picked Nov 2025 · Pampore',
    description: 'Deep-crimson Mongra threads testing above 230 ISO colour strength. Fifteen flowers in a single gram of gold.',
    prices: { '250g': 349, '500g': 649, '1kg': 1199 }, mrp: { '250g': 399, '500g': 749, '1kg': 1399 },
    nutrition: [{ label: 'Serving', value: '1 pinch' }, { label: 'Crocin', value: 'High' }, { label: 'Grade', value: 'Mongra A' }, { label: 'Test', value: 'NABL lab' }],
    notes: ['ISO 3632 certified', 'Sealed vial', 'Purity tested'],
  },
  {
    id: 'hazelnuts', name: 'Roasted Hazelnuts, Skinless', tagline: 'Piedmont-style roast, dessert-ready',
    category: 'Jumbo Cashews', origin: 'Turkey · Trabzon', benefit: ['Keto', 'Festive Gifting'],
    image: img('photo-1543207889454-3b1b0e5c3d9a'), rating: 4.8, reviews: 731,
    harvest: 'Harvested Aug 2025 · Trabzon',
    description: 'Slow-roasted until the skins slip away. For baking, pralines, or straight from the jar at midnight.',
    prices: { '250g': 525, '500g': 999, '1kg': 1899 }, mrp: { '250g': 620, '500g': 1150, '1kg': 2200 },
    nutrition: [{ label: 'Energy', value: '628 kcal' }, { label: 'Protein', value: '15 g' }, { label: 'Vitamin E', value: '15 mg' }, { label: 'Fibre', value: '9.7 g' }],
    notes: ['Skinless roast', 'Bakery grade', 'No oil spray'],
  },
];

export const CATEGORIES = ['All', 'Royal Almonds', 'Jumbo Cashews', 'Saffron & Berries', 'Festive Hampers'];
export const BENEFITS = ['All Benefits', 'Immunity', 'Heart Health', 'Keto', 'Festive Gifting'];
export const ORIGINS = ['Kashmir Valley', 'Konkan Coast, Goa', 'Iran · Rafsanjan', 'Afghanistan · Kandahar', 'Himachal Pradesh', 'Pampore, Kashmir', 'Jordan Valley', 'Turkey · Trabzon'];
export const FREE_SHIPPING = 999;

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
export const per100 = (p: Product, w: WeightKey) => {
  const grams = w === '250g' ? 250 : w === '500g' ? 500 : 1000;
  return Math.round((p.prices[w] / grams) * 100);
};

export interface OriginStory { id: string; region: string; country: string; title: string; body: string; stat: string; statLabel: string; image: string; product: string; }
export const ORIGINS_STORY: OriginStory[] = [
  { id: 'kashmir', region: 'Kashmir Valley', country: 'India · 1,800 m', title: 'Where the Mamra almond learned patience', body: 'Sun-dried on kitchen rooftops in Pulwama, graded by hand, and never bleached. Each kernel carries a whole valley summer inside it.', stat: '1,800 m', statLabel: 'picking altitude', image: img('photo-1508061253366-f7da158b6d46'), product: 'Kashmiri Royal Mamra Almonds' },
  { id: 'konkan', region: 'Konkan Coast', country: 'Goa · Pernem', title: 'W180 cashews, roasted by the sea breeze', body: 'Whole jumbo kernels from Pernem orchards, steam-roasted in small coastal batches so the crunch stays deep and the butter note stays pure.', stat: 'W180', statLabel: 'largest whole grade', image: img('photo-1606923829579-0cb981a83e2e'), product: 'Goan Jumbo W180 Cashews' },
  { id: 'afghan', region: 'Afghanistan', country: 'Kandahar · First crop', title: 'Figs that dry on the branch', body: 'Kandahar sun does the work — figs ripen, split, and cure where they grow. We take only the first, honey-sweet crop.', stat: 'First crop', statLabel: 'branch-dried, no sulphur', image: img('photo-1601379760883-1bb497c558f8'), product: 'Afghani Anjeer Figs' },
  { id: 'iran', region: 'Iran', country: 'Rafsanjan · Saffron country', title: 'Pistachios steeped in Mongra gold', body: 'Plump Rafsanjan kernels meet hand-picked Mongra threads, then a slow roast. The result tastes like a festival evening.', stat: '230+', statLabel: 'ISO saffron colour strength', image: img('photo-1599599810769-bcde5a160d32'), product: 'Zafran-Infused Pistachios' },
];

export interface BoxFinish { id: string; name: string; desc: string; price: number; swatch: string; ring: string; }
export const BOX_FINISHES: BoxFinish[] = [
  { id: 'emerald', name: 'Velvet Emerald', desc: 'Deep green velvet, gold-foil crest', price: 499, swatch: 'linear-gradient(135deg,#234237,#4A5D4E 60%,#1C1714)', ring: '#4A5D4E' },
  { id: 'brass', name: 'Royal Brass-Embossed Ivory', desc: 'Ivory board, embossed brass corners', price: 699, swatch: 'linear-gradient(135deg,#FAF7F2,#E8D9B8 55%,#C58B38)', ring: '#C58B38' },
  { id: 'teakwood', name: 'Teakwood Heritage Box', desc: 'Reclaimed teak, brass latch, heirloom build', price: 999, swatch: 'linear-gradient(135deg,#7A4A21,#A8742A 55%,#3E2716)', ring: '#A8742A' },
];
export const HAMPER_ITEMS = PRODUCTS.slice(0, 8);
export const SLOT_OPTIONS = [4, 6, 9] as const;

export const PIN_HINTS: Record<string, { city: string; days: string }> = {
  '400': { city: 'Mumbai', days: '1–2 days' }, '110': { city: 'Delhi NCR', days: '2–3 days' },
  '560': { city: 'Bengaluru', days: '2–3 days' }, '600': { city: 'Chennai', days: '3–4 days' },
  '500': { city: 'Hyderabad', days: '2–3 days' }, '411': { city: 'Pune', days: '1–2 days' },
  '700': { city: 'Kolkata', days: '3–4 days' }, '380': { city: 'Ahmedabad', days: '2–3 days' },
};
