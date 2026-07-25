import { Cormorant_Garamond, Jost } from 'next/font/google';
import LayoutWrapper from '@/components/LayoutWrapper';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata = {
  title: 'Krishna Hands | Divine Touch to Every Celebration',
  description:
    'Handcrafted decorative and gifting items for weddings, Diwali, Rakhi, housewarmings, and every celebration. Premium handmade jewellery, torans, rakhis, and festive decor.',
  keywords: ['handmade', 'celebration', 'jewellery', 'toran', 'rakhi', 'diwali', 'wedding decor', 'return gifts'],
  icons: {
    icon: [{ url: '/brand-logo.svg', type: 'image/svg+xml' }],
    shortcut: '/brand-logo.svg',
    apple: '/brand-img.png',
    shortcut: '/brand-logo.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
