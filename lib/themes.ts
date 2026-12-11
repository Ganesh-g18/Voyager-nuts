import type { CSSProperties } from 'react';

export type ThemeId = 'heritage' | 'midnight' | 'nocturnal' | 'royal' | 'garden' | 'crimson' | 'swiss';

export interface ThemeDef {
  id: ThemeId;
  name: string;
  tagline: string;
  fonts: string;
  /** RGB triplets (space-separated) for each design token. */
  vars: Record<string, string>;
  swatches: [string, string, string, string];
}

const v = (o: Record<string, string>) => o;

export const THEMES: ThemeDef[] = [
  {
    id: 'heritage',
    name: 'Heritage Ivory',
    tagline: 'Warm ivory, brass gold, classic serif',
    fonts: 'Cormorant Garamond · Plus Jakarta Sans',
    swatches: ['#FAF7F2', '#C58B38', '#1C1714', '#4A5D4E'],
    vars: v({
      '--t-page': '250 247 242', '--t-sand': '240 234 225', '--t-card': '255 255 255',
      '--t-deep': '28 23 20', '--t-accent': '197 139 56', '--t-accentdark': '168 116 42',
      '--t-botanical': '74 93 78', '--t-ink': '26 24 22', '--t-muted': '107 99 91',
      '--t-brass': '217 179 106', '--t-ondeep': '250 247 242', '--t-onaccent': '255 255 255',
      '--t-shadow': '28 23 20', '--font-display': 'var(--font-cormorant)',
      '--font-sans': 'var(--font-jakarta)', '--font-accent': 'var(--font-jakarta)', '--display-spacing': '-0.02em',
    }),
  },
  {
    id: 'midnight',
    name: 'Midnight Espresso',
    tagline: 'Dark roast browns, soft gold glow',
    fonts: 'Playfair Display · Inter',
    swatches: ['#17120E', '#C58B38', '#2A231B', '#7A927F'],
    vars: v({
      '--t-page': '23 18 14', '--t-sand': '38 32 26', '--t-card': '35 29 24',
      '--t-deep': '12 9 7', '--t-accent': '197 139 56', '--t-accentdark': '222 174 98',
      '--t-botanical': '122 146 127', '--t-ink': '242 235 224', '--t-muted': '171 159 143',
      '--t-brass': '217 179 106', '--t-ondeep': '245 239 230', '--t-onaccent': '28 23 20',
      '--t-shadow': '0 0 0', '--font-display': 'var(--font-playfair)',
      '--font-sans': 'var(--font-inter)', '--font-accent': 'var(--font-inter)', '--display-spacing': '-0.015em',
    }),
  },
  {
    id: 'nocturnal',
    name: 'Nocturnal Velvet',
    tagline: 'Obsidian black, champagne gold, couture serif',
    fonts: 'Cinzel · Syne accents · Inter',
    swatches: ['#0B0A09', '#D4AF37', '#141210', '#2E5A44'],
    vars: v({
      '--t-page': '11 10 9', '--t-sand': '30 26 21', '--t-card': '20 18 16',
      '--t-deep': '5 4 3', '--t-accent': '212 175 55', '--t-accentdark': '229 169 60',
      '--t-botanical': '46 90 68', '--t-ink': '245 240 230', '--t-muted': '158 149 137',
      '--t-brass': '229 169 60', '--t-ondeep': '245 240 230', '--t-onaccent': '11 10 9',
      '--t-shadow': '0 0 0', '--font-display': 'var(--font-cinzel)',
      '--font-sans': 'var(--font-inter)', '--font-accent': 'var(--font-syne)', '--display-spacing': '0.08em',
    }),
  },
  {
    id: 'royal',
    name: 'Neo-Mughal Royal',
    tagline: 'Peacock teal, saffron marigold, jharokha arches',
    fonts: 'Fraunces · Plus Jakarta Sans',
    swatches: ['#FDFBF7', '#E07A16', '#0E4D45', '#9E2A2B'],
    vars: v({
      '--t-page': '253 251 247', '--t-sand': '247 239 234', '--t-card': '255 255 255',
      '--t-deep': '14 77 69', '--t-accent': '224 122 22', '--t-accentdark': '184 134 11',
      '--t-botanical': '38 92 79', '--t-ink': '23 26 33', '--t-muted': '85 91 102',
      '--t-brass': '158 42 43', '--t-ondeep': '253 251 247', '--t-onaccent': '255 255 255',
      '--t-shadow': '23 26 33', '--font-display': 'var(--font-fraunces)',
      '--font-sans': 'var(--font-jakarta)', '--font-accent': 'var(--font-jakarta)', '--display-spacing': '-0.01em',
    }),
  },
  {
    id: 'garden',
    name: 'Garden Fresh',
    tagline: 'Fresh greens, calm and earthy',
    fonts: 'Fraunces · Manrope',
    swatches: ['#F3F7EF', '#357A4D', '#21372A', '#7FA88A'],
    vars: v({
      '--t-page': '243 247 239', '--t-sand': '229 238 226', '--t-card': '255 255 255',
      '--t-deep': '33 55 42', '--t-accent': '53 122 77', '--t-accentdark': '39 99 61',
      '--t-botanical': '95 133 102', '--t-ink': '29 43 34', '--t-muted': '100 118 107',
      '--t-brass': '201 168 106', '--t-ondeep': '243 247 239', '--t-onaccent': '255 255 255',
      '--t-shadow': '29 43 34', '--font-display': 'var(--font-fraunces)',
      '--font-sans': 'var(--font-manrope)', '--font-accent': 'var(--font-manrope)', '--display-spacing': '-0.01em',
    }),
  },
  {
    id: 'swiss',
    name: 'Swiss Apothecary',
    tagline: 'Chalk paper, carbon hairlines, pistachio lime specimen grid',
    fonts: 'Space Grotesk · Instrument Serif · JetBrains Mono',
    swatches: ['#F4F3EF', '#B8D843', '#141413', '#C84B31'],
    vars: v({
      '--t-page': '244 243 239', '--t-sand': '234 232 225', '--t-card': '250 249 246',
      '--t-deep': '20 20 19', '--t-accent': '184 216 67', '--t-accentdark': '200 75 49',
      '--t-botanical': '92 92 88', '--t-ink': '20 20 19', '--t-muted': '92 92 88',
      '--t-brass': '200 75 49', '--t-ondeep': '244 243 239', '--t-onaccent': '20 20 19',
      '--t-shadow': '20 20 19', '--font-display': 'var(--font-space)',
      '--font-sans': 'var(--font-space)', '--font-accent': 'var(--font-instrument)', '--font-mono': 'var(--font-jetbrains)', '--display-spacing': '-0.03em',
    }),
  },
  {
    id: 'crimson',
    name: 'Royal Crimson',
    tagline: 'Blush cream, deep red and gold',
    fonts: 'Playfair Display · Plus Jakarta Sans',
    swatches: ['#FAF2EE', '#9B2340', '#38181F', '#D9A65A'],
    vars: v({
      '--t-page': '250 242 238', '--t-sand': '241 225 220', '--t-card': '255 255 255',
      '--t-deep': '56 24 31', '--t-accent': '155 35 64', '--t-accentdark': '126 27 51',
      '--t-botanical': '122 92 54', '--t-ink': '43 26 30', '--t-muted': '125 100 104',
      '--t-brass': '217 166 90', '--t-ondeep': '250 242 238', '--t-onaccent': '255 255 255',
      '--t-shadow': '43 26 30', '--font-display': 'var(--font-playfair)',
      '--font-sans': 'var(--font-jakarta)', '--font-accent': 'var(--font-jakarta)', '--display-spacing': '-0.02em',
    }),
  },
];

export const DEFAULT_THEME: ThemeId = 'heritage';
export const getTheme = (id: ThemeId): ThemeDef => THEMES.find((t) => t.id === id) ?? THEMES[0];

export function themeStyle(theme: ThemeDef): CSSProperties {
  return theme.vars as unknown as CSSProperties;
}

export function applyTheme(theme: ThemeDef) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([k, val]) => root.style.setProperty(k, val));
  root.dataset.theme = theme.id;
  // No inline background on html/body: the page colour comes from --t-page
  // in plain CSS (app/globals.css). Setting body.style before hydration
  // made React report a hydration mismatch, so we never touch body here.
}
