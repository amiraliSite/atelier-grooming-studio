'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Maximize2,
  Pause,
  Play,
  Scissors,
  X,
} from 'lucide-react';
import { SHOWCASE_SLIDES, UI_COPY, type Locale } from '@/lib/salon-data';

interface MultiSectionSliderProps {
  locale: Locale;
}

export default function MultiSectionSlider({ locale }: MultiSectionSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const copy = UI_COPY[locale].showcase;
  const activeSlide = SHOWCASE_SLIDES[activeIndex];
  const slideContent = activeSlide[locale];

  const PrevIcon = locale === 'fa' ? ChevronRight : ChevronLeft;
  const NextIcon = locale === 'fa' ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (!autoPlay || lightboxOpen) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1
      );
    }, 4800);
    return () => clearInterval(timer);
  }, [autoPlay, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  function handlePrev() {
    setAutoPlay(false);
    setActiveIndex((prev) =>
      prev === 0 ? SHOWCASE_SLIDES.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setAutoPlay(false);
    setActiveIndex((prev) =>
      prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <section
      id="showcase"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
              {copy.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {copy.title}
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {copy.subhead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="font-mono text-sm font-bold text-amber-700 dark:text-amber-400 tabular-nums px-2">
              {activeSlide.indexLabel}
            </span>

            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                autoPlay
                  ? 'border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700'
              }`}
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{copy.autoPlayOn}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{copy.autoPlayOff}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label={copy.prev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <PrevIcon className="w-4 h-4" />
              <span>{copy.prev}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={copy.next}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{copy.next}</span>
              <NextIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Section Chapter Strip with Animated Active Accent */}
        <div
          role="tablist"
          aria-label={copy.title}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
        >
          {SHOWCASE_SLIDES.map((s, idx) => {
            const isSelected = idx === activeIndex;
            const sCopy = s[locale];
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setAutoPlay(false);
                  setActiveIndex(idx);
                }}
                className={`relative text-start p-3.5 rounded-xl border transition-colors cursor-pointer overflow-hidden ${
                  isSelected
                    ? 'bg-zinc-950 text-zinc-50 border-zinc-950 dark:bg-zinc-800 dark:border-amber-500/70'
                    : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums block ${
                    isSelected
                      ? 'text-amber-400'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {s.indexLabel}
                </span>
                <span className="mt-1 text-xs sm:text-sm font-semibold block truncate">
                  {sCopy.chapter}
                </span>
                {isSelected && (
                  <motion.div
                    layoutId="active-chapter-bar"
                    className="absolute bottom-0 inset-x-0 h-[3px] bg-amber-500"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Slide Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-12 gap-8 items-stretch bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 sm:p-8"
          >
            {/* Visual Frame */}
            <div className="lg:col-span-6">
              {activeSlide.image ? (
                <div className="relative h-full min-h-[290px] sm:min-h-[410px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800 group">
                  <Image
                    src={activeSlide.image}
                    alt={slideContent.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 flex items-end justify-between gap-4">
                    <span className="text-xs sm:text-sm font-medium text-white">
                      {slideContent.subtitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={copy.zoom}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-black/60 hover:bg-black/85 rounded-lg backdrop-blur-sm transition-colors cursor-pointer shrink-0"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{copy.zoom}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[290px] sm:min-h-[410px] rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 p-8 sm:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                    <span>{activeSlide.monogram}</span>
                    <span>PRIVATE GROOMING SUITE</span>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl border border-amber-500/40 bg-zinc-900 flex items-center justify-center text-amber-400">
                      <Scissors className="w-6 h-6" />
                    </div>
                    <p className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                      {slideContent.subtitle}
                    </p>
                  </div>
                  <div className="border-t border-zinc-800 pt-4 text-xs text-zinc-400 flex items-center justify-between">
                    <span>{slideContent.technique}</span>
                    <span className="tabular-nums text-amber-400 font-mono">
                      {slideContent.duration}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Editorial Copy + Steps */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {slideContent.chapter}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {copy.durationLabel}: {slideContent.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {copy.techniqueLabel}: {slideContent.technique}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                  {slideContent.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-7">
                  {slideContent.description}
                </p>
              </div>

              <div className="space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                {slideContent.steps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-start gap-3.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4"
                  >
                    <span className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      0{sIdx + 1}
                    </span>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activeSlide.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={slideContent.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/92 p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-white">
            <span className="text-sm font-medium">{slideContent.title}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={copy.closeLightbox}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-zinc-800 hover:bg-zinc-700 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>{copy.closeLightbox}</span>
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-[4/3] max-h-[78vh] rounded-2xl overflow-hidden border border-zinc-800"
          >
            <Image
              src={activeSlide.image}
              alt={slideContent.title}
              fill
              className="object-contain bg-zinc-950"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
}
