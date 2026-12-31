import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { GoogleWelcome } from '@/components/auth/GoogleWelcome';
import { AmbientActivityBackground } from '@/components/layout/AmbientActivityBackground';
import { Footer } from '@/components/layout/Footer';
import { MobileTabBar } from '@/components/layout/MobileTabBar';
import { Navbar } from '@/components/layout/Navbar';
import { ToastProvider } from '@/context/ToastContext';
import { themeScript } from '@/lib/theme';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Alamin Foundation - Social Development Events Platform',
    template: '%s | Alamin Foundation',
  },
  description:
    'A community-driven platform to create, join, and track tree plantation, cleanup, winter relief and other local service events across Bangladesh.',
  openGraph: { type: 'website', siteName: 'Alamin Foundation' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0D041A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF7FF] text-slate-900 dark:bg-[#0D041A] dark:text-slate-100 antialiased selection:bg-fuchsia-600 selection:text-white">
        <ToastProvider>
          <AmbientActivityBackground />
          <div className="relative z-10 min-h-screen flex flex-col max-md:pb-[calc(4rem+env(safe-area-inset-bottom))]">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <MobileTabBar />
          <Suspense>
            <GoogleWelcome />
          </Suspense>
        </ToastProvider>
      </body>
    </html>
  );
}
