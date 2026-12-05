'use client';

import {
  ArrowUpLeft,
  ArrowUpRight,
  Clock,
  Languages,
  MapPin,
  Moon,
  Phone,
  Scissors,
  Sun,
} from 'lucide-react';
import { UI_COPY, type Locale, type ThemeMode } from '@/lib/salon-data';

interface SalonFooterProps {
  locale: Locale;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onToggleLocale: () => void;
}

export default function SalonFooter({
  locale,
  theme,
  onChangeTheme,
  onToggleLocale,
}: SalonFooterProps) {
  const copy = UI_COPY[locale];
  const footer = copy.footer;
  const CtaArrow = locale === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <footer className="relative bg-zinc-950 text-zinc-200 border-t border-zinc-800 pb-24 md:pb-10 pt-16 sm:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Architectural Callout Banner */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-amber-400">
              {footer.ctaEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              {footer.ctaTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              <span>{footer.ctaButton}</span>
              <CtaArrow className="w-4 h-4" />
            </a>
            <a
              href={`tel:${footer.phone.replace(/[^+\d]/g, '')}`}
              dir="ltr"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-mono font-medium rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-100 hover:border-amber-500/60 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{footer.phone}</span>
            </a>
          </div>
        </div>

        {/* 4-Column Architectural Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-zinc-800/80 pb-12">
          {/* Col 1: Brand Signature & Controls */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl border border-amber-500/40 bg-zinc-900 flex items-center justify-center text-amber-400 shrink-0">
                <Scissors className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {copy.brand}
              </span>
            </div>

            <p className="text-sm text-zinc-400 leading-7">
              {footer.manifesto}
            </p>

            {/* Quick Theme & Language Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  onChangeTheme(theme === 'dark' ? 'light' : 'dark')
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>{copy.controls.dayMode}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-amber-400" />
                    <span>{copy.controls.nightMode}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleLocale}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-700 transition-colors cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-amber-400" />
                <span>{copy.controls.langSwitch}</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white">{footer.navTitle}</h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href="#showcase"
                  className="hover:text-amber-400 transition-colors"
                >
                  {copy.nav.showcase}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-amber-400 transition-colors"
                >
                  {copy.nav.services}
                </a>
              </li>
              <li>
                <a
                  href="#barbers"
                  className="hover:text-amber-400 transition-colors"
                >
                  {copy.nav.barbers}
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="hover:text-amber-400 transition-colors"
                >
                  {copy.nav.booking}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Atelier Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>{footer.hoursTitle}</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              {footer.hoursRows.map((row, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between gap-3 border-b border-zinc-800/70 pb-2 text-zinc-400"
                >
                  <span>{row.days}</span>
                  <span
                    dir="ltr"
                    className="font-mono text-zinc-200 tabular-nums"
                  >
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Studio Address & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>{footer.contactTitle}</span>
            </h3>
            <div className="space-y-3 text-sm text-zinc-400 leading-relaxed">
              <p>{footer.address}</p>
              <p dir="ltr" className="font-mono text-zinc-200 text-start">
                {footer.instagram}
              </p>
              <p className="text-xs text-zinc-500">{footer.hospitality}</p>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>{footer.copyright}</p>
          <a
            href="#"
            className="hover:text-zinc-200 transition-colors"
          >
            {locale === 'fa' ? 'بازگشت به بالای صفحه' : 'Back to Top'}
          </a>
        </div>
      </div>
    </footer>
  );
}
