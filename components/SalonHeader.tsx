'use client';

import { CalendarCheck } from 'lucide-react';
import { UI_COPY, type Locale } from '@/lib/salon-data';

interface SalonHeaderProps {
  locale: Locale;
}

export default function SalonHeader({ locale }: SalonHeaderProps) {
  const copy = UI_COPY[locale];

  return (
    <header className="md:sticky md:top-0 z-40 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="text-base sm:text-xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
        >
          {copy.brand}
        </a>

        <nav
          aria-label={locale === 'fa' ? 'ناوبری اصلی' : 'Primary navigation'}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-300"
        >
          <a
            href="#showcase"
            className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-8 decoration-amber-600 dark:decoration-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.showcase}
          </a>
          <a
            href="#services"
            className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-8 decoration-amber-600 dark:decoration-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.services}
          </a>
          <a
            href="#barbers"
            className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-8 decoration-amber-600 dark:decoration-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.barbers}
          </a>
          <a
            href="#booking"
            className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-8 decoration-amber-600 dark:decoration-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.booking}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#booking"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{copy.bookCta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
