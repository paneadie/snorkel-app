import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import BottomNav from '@/components/BottomNav';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Snorkel',
  description: 'Find the best snorkel and beach spots near you',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Snorkel',
  },
};

export const viewport: Viewport = {
  themeColor: '#0369a1',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className={`${geist.className} bg-slate-50`}>
        <main className="mx-auto min-h-screen max-w-lg pb-20">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
