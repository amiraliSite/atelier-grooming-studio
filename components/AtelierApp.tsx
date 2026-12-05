'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  Languages,
  Moon,
  RotateCcw,
  Scissors,
  Sun,
} from 'lucide-react';
import {
  BARBERS_DATA,
  HERO_IMAGE,
  SERVICES_DATA,
  UI_COPY,
  type Locale,
  type ThemeMode,
} from '@/lib/salon-data';
import PreEntryLoader from '@/components/PreEntryLoader';
import SalonHeader from '@/components/SalonHeader';
import MultiSectionSlider from '@/components/MultiSectionSlider';
import ServicesCatalog from '@/components/ServicesCatalog';
import MasterBarbers from '@/components/MasterBarbers';
import BookingSection from '@/components/BookingSection';

export default function AtelierApp() {
  const [locale, setLocale] = useState<Locale>('fa');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [showLoader, setShowLoader] = useState<boolean>(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES_DATA[0].id
  );
  const [selectedBarberId, setSelectedBarberId] = useState<string>(
    BARBERS_DATA[0].id
  );

  // Sync <html> lang, dir, and dark class seamlessly
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'fa' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  function scrollToBooking() {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function handleSelectService(serviceId: string) {
    setSelectedServiceId(serviceId);
    scrollToBooking();
  }

  function handleSelectBarber(barberId: string) {
    setSelectedBarberId(barberId);
    scrollToBooking();
  }

  const copy = UI_COPY[locale];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      <PreEntryLoader
        visible={showLoader}
        locale={locale}
        onComplete={handleLoaderComplete}
      />

      <SalonHeader locale={locale} />

      <main className="flex-1">
        {/* Hero Section with Integrated Theme / Language Bar & Balanced Split */}
        <section className="py-10 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Workspace Control Strip (Day/Night Theme, FA/EN Language, Replay Intro) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
                <Scissors className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{copy.hero.kicker}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Day / Night Segmented Toggle */}
                <div
                  role="group"
                  aria-label={locale === 'fa' ? 'انتخاب تم نمایش' : 'Theme selector'}
                  className="inline-flex items-center p-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      theme === 'light'
                        ? 'bg-zinc-900 text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>{copy.controls.dayMode}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      theme === 'dark'
                        ? 'bg-amber-500 text-zinc-950 font-semibold'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>{copy.controls.nightMode}</span>
                  </button>
                </div>

                {/* Bilingual FA / EN Toggle */}
                <button
                  type="button"
                  onClick={() => setLocale((l) => (l === 'fa' ? 'en' : 'fa'))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>{copy.controls.langSwitch}</span>
                </button>

                {/* Replay Pre-Entry Loader */}
                <button
                  type="button"
                  onClick={() => setShowLoader(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.controls.replayIntro}</span>
                </button>
              </div>
            </div>

            {/* 2-Column Split Hero */}
            <div className="grid lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
                  {copy.hero.headline}
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                  {copy.hero.subhead}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 transition-colors whitespace-nowrap"
                  >
                    <span>{copy.hero.primaryCta}</span>
                  </a>

                  <a
                    href="#showcase"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
                  >
                    <ArrowDown className="w-4 h-4" />
                    <span>{copy.hero.secondaryCta}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-900">
                  <Image
                    src={HERO_IMAGE}
                    alt={copy.brand}
                    fill
                    priority
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-Column Proof Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              {copy.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 sm:p-5 space-y-1 transition-colors"
                >
                  <span className="text-2xl font-extrabold text-zinc-900 dark:text-amber-400 tabular-nums block">
                    {m.value}
                  </span>
                  <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-snug block">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <MultiSectionSlider locale={locale} />
        <ServicesCatalog
          locale={locale}
          onSelectService={handleSelectService}
        />
        <MasterBarbers locale={locale} onSelectBarber={handleSelectBarber} />
        <BookingSection
          locale={locale}
          selectedServiceId={selectedServiceId}
          selectedBarberId={selectedBarberId}
          onChangeService={setSelectedServiceId}
          onChangeBarber={setSelectedBarberId}
        />
      </main>

      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <p>{copy.footer.note}</p>
          <p>{copy.footer.address}</p>
        </div>
      </footer>
    </div>
  );
}
