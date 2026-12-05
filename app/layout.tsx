import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pragyan-academy.in'),
  title: 'Pragyan Academy by Mansee Gaur | Maths Made Joyful',
  description: 'Personal online Maths coaching that builds confidence, strengthens concepts and helps children enjoy learning.',
  icons: { icon: '/images/pragyan-academy-icon.png', apple: '/images/pragyan-academy-icon.png' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
    <meta name="theme-color" content="#faf8f4" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/style.css" />
  </head><body>{children}
    <Script src="/theme.js" strategy="afterInteractive" />
    <Script src="/testimonials.js" strategy="afterInteractive" />
    <Script src="/motion.js" strategy="afterInteractive" />
  </body></html>;
}
