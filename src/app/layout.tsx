import { Analytics } from '@vercel/analytics/next';
import localFont from 'next/font/local';

import AnimationBodyClass from '@/components/shared/AnimationBodyClass';
import { Toaster } from '@/components/ui/sonner';

import type { Metadata } from 'next';
import './globals.css';

const pretendard = localFont({
  src: '../../public/fonts/PretendardVariable.woff2',
  display: 'swap',
  weight: '45 920',
  variable: '--font-pretendard',
});

export const metadata: Metadata = {
  title: 'Portfolio',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.className} antialiased`}>
        <AnimationBodyClass />
        {children}
        <Toaster position="top-center" />
        <Analytics />
      </body>
    </html>
  );
}
