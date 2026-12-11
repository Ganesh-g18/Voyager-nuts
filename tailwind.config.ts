import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: 'rgb(var(--t-page) / <alpha-value>)',
        sand: 'rgb(var(--t-sand) / <alpha-value>)',
        card: 'rgb(var(--t-card) / <alpha-value>)',
        espresso: 'rgb(var(--t-deep) / <alpha-value>)',
        saffron: 'rgb(var(--t-accent) / <alpha-value>)',
        saffronDark: 'rgb(var(--t-accentdark) / <alpha-value>)',
        cardamom: 'rgb(var(--t-botanical) / <alpha-value>)',
        ink: 'rgb(var(--t-ink) / <alpha-value>)',
        muted: 'rgb(var(--t-muted) / <alpha-value>)',
        brass: 'rgb(var(--t-brass) / <alpha-value>)',
        cream: 'rgb(var(--t-ondeep) / <alpha-value>)',
        onaccent: 'rgb(var(--t-onaccent) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        accent: ['var(--font-accent)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest2: '-0.02em' },
      transitionTimingFunction: { luxury: 'cubic-bezier(0.22,1,0.36,1)', couture: 'cubic-bezier(0.16,1,0.3,1)' },
      boxShadow: {
        luxe: '0 24px 60px -24px rgb(var(--t-ink) / 0.28)',
        soft: '0 10px 40px -12px rgb(var(--t-ink) / 0.18)',
      },
    },
  },
  plugins: [],
};
export default config;
