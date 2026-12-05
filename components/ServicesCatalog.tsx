'use client';

import { useMemo, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  SERVICES_DATA,
  UI_COPY,
  type Locale,
  type ServiceCategory,
} from '@/lib/salon-data';

interface ServicesCatalogProps {
  locale: Locale;
  onSelectService: (serviceId: string) => void;
}

const CATEGORIES: ServiceCategory[] = ['all', 'hair', 'beard', 'care'];

export default function ServicesCatalog({
  locale,
  onSelectService,
}: ServicesCatalogProps) {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const copy = UI_COPY[locale].services;

  const filtered = useMemo(() => {
    if (category === 'all') return SERVICES_DATA;
    return SERVICES_DATA.filter((s) => s.category === category);
  }, [category]);

  const SelectArrow = locale === 'fa' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="services"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Filter Tabs */}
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

          <div
            role="tablist"
            aria-label={copy.title}
            className="flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-zinc-900 text-white dark:bg-amber-500 dark:text-zinc-950 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {copy.filters[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((srv, idx) => {
            const text = srv[locale];
            const price = locale === 'fa' ? srv.priceFa : srv.priceEn;
            const duration = locale === 'fa' ? srv.durationFa : srv.durationEn;
            const isMarquee = srv.featured && idx === 0 && category === 'all';
            const isSignature = srv.id === 'srv-signature-ritual';

            return (
              <article
                key={srv.id}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 border transition-colors ${
                  isSignature
                    ? 'bg-zinc-900 text-zinc-100 border-amber-500/40 dark:bg-zinc-900 dark:border-amber-500/50'
                    : 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                } ${isMarquee ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className={`flex items-center gap-2 text-xs ${
                        isSignature
                          ? 'text-zinc-400'
                          : 'text-zinc-500 dark:text-zinc-400'
                      }`}
                    >
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {text.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{duration}</span>
                      {srv.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                            <Sparkles className="w-3 h-3" />
                            {copy.featuredTag}
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className={`text-base sm:text-lg font-extrabold tabular-nums ${
                        isSignature
                          ? 'text-amber-400'
                          : 'text-zinc-900 dark:text-zinc-50'
                      }`}
                    >
                      {price}
                    </span>
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-bold leading-snug ${
                      isSignature
                        ? 'text-white'
                        : 'text-zinc-900 dark:text-zinc-50'
                    }`}
                  >
                    {text.title}
                  </h3>

                  <p
                    className={`text-sm leading-7 ${
                      isSignature
                        ? 'text-zinc-300'
                        : 'text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {text.description}
                  </p>

                  <div
                    className={`pt-3 border-t flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${
                      isSignature
                        ? 'border-zinc-800 text-zinc-300'
                        : 'border-zinc-100 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {text.includes.map((inc, i) => (
                      <span key={i} className="flex items-center gap-1.5">
                        <span className="text-amber-500 font-bold">—</span>
                        <span>{inc}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectService(srv.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                      isSignature
                        ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                        : 'border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-900 hover:text-white dark:hover:bg-amber-500 dark:hover:text-zinc-950 dark:hover:border-amber-500'
                    }`}
                  >
                    <span>{copy.selectForBooking}</span>
                    <SelectArrow className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
