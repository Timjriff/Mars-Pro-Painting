import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';

const sans = DM_Sans({ variable: '--font-sans', subsets: ['latin'] });
const serif = Fraunces({ variable: '--font-serif', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://mars-pro-painting.timjriff.chatgpt.site'),
  title: 'Mars Pro Painting | San Juan Capistrano, CA',
  description: 'Professional interior, exterior, and cabinet painting in San Juan Capistrano and South Orange County. Call Mars Pro Painting for a free estimate.',
  openGraph: {
    title: 'Mars Pro Painting | Color applied with integrity.',
    description: 'Professional interior, exterior, and cabinet painting in San Juan Capistrano and South Orange County.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Mars Pro Painting — Color applied with integrity.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mars Pro Painting | Color applied with integrity.',
    description: 'Professional painting in San Juan Capistrano and South Orange County.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}

