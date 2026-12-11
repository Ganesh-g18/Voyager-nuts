import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display, Inter, Fraunces, Manrope, Cinzel, Syne, Space_Grotesk, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { getTheme, DEFAULT_THEME } from '@/lib/themes';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-cormorant', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-jakarta', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' });
const manrope = Manrope({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-manrope', display: 'swap' });
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-cinzel', display: 'swap' });
const syne = Syne({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-syne', display: 'swap' });
const space = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-space', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: ['400'], style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  title: 'Voyager Nuts — Luxury Indian Dry Fruits & Gifting',
  description: 'Kashmiri Mamra almonds, Goan W180 cashews, Mongra saffron and bespoke festive hampers. Farm-direct, nitrogen-flushed, FSSAI certified.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.png` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const allFonts = [cormorant, jakarta, playfair, inter, fraunces, manrope, cinzel, syne, space, instrument, jetbrains].map((f) => f.variable).join(' ');
  return (
    <html lang="en" className={allFonts} data-theme={DEFAULT_THEME} style={getTheme(DEFAULT_THEME).vars as React.CSSProperties} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
