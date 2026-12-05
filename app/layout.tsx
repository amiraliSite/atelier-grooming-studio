import type { Metadata } from 'next';
import { Vazirmatn, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'آتلیه پیرایش کیان | Kian Grooming Atelier',
  description:
    'استودیوی تخصصی پیرایش مردانه، طراحی استایل مو، اصلاح ریش با حوله داغ و مراقبت پوست با تجربه دوزبانه فارسی و انگلیسی و تم شب و روز.',
  openGraph: {
    title: 'آتلیه پیرایش کیان | Kian Grooming Atelier',
    description:
      'استودیوی مدرن پیرایش مردانه و گریم تخصصی با رزرو آنلاین و اسلایدشو چندبخشی.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'آتلیه پیرایش کیان | Kian Grooming Atelier',
    description:
      'Bilingual Persian/English luxury barbershop & grooming atelier built with React and TypeScript.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans antialiased transition-colors duration-200 selection:bg-amber-500/20 selection:text-amber-900 dark:selection:text-amber-200"
      >
        {children}
      </body>
    </html>
  );
}
