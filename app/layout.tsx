import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';

const sans = DM_Sans({ variable: '--font-sans', subsets: ['latin'] });
const serif = Fraunces({ variable: '--font-serif', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://mars-pro-painting.vercel.app'),
  title: 'Manuel Painting | San Juan Capistrano, CA',
  description: 'Commercial painting, residential painting, and pressure washing in San Juan Capistrano and South Orange County. Call Manuel Painting for a free estimate.',
  openGraph: {
    title: 'Manuel Painting | Color applied with integrity.',
    description: 'Commercial painting, residential painting, and pressure washing in San Juan Capistrano and South Orange County.',
    images: [{ url: '/manuel-painting-social.svg', width: 1200, height: 630, alt: 'Manuel Painting — Color applied with integrity.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manuel Painting | Color applied with integrity.',
    description: 'Professional painting in San Juan Capistrano and South Orange County.',
    images: ['/manuel-painting-social.svg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}

