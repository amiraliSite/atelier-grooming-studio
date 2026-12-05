'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CalendarCheck, Clock, X } from 'lucide-react';
import {
  BARBERS_DATA,
  UI_COPY,
  type BarberProfile,
  type Locale,
} from '@/lib/salon-data';

interface MasterBarbersProps {
  locale: Locale;
  onSelectBarber: (barberId: string) => void;
}

export default function MasterBarbers({
  locale,
  onSelectBarber,
}: MasterBarbersProps) {
  const [activeBarber, setActiveBarber] = useState<BarberProfile | null>(null);
  const copy = UI_COPY[locale].barbers;

  return (
    <section
      id="barbers"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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

        {/* 3-in-a-row Editorial Barbers Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {BARBERS_DATA.map((barber) => {
            const info = barber[locale];
            return (
              <article
                key={barber.id}
                className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <button
                  type="button"
                  onClick={() => setActiveBarber(barber)}
                  className="text-start space-y-5 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-2xl"
                >
                  <div className="flex items-center gap-4">
                    {barber.image ? (
                      <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shrink-0 bg-zinc-200 dark:bg-zinc-800">
                        <Image
                          src={barber.image}
                          alt={info.name}
                          fill
                          className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-800 text-amber-400 flex flex-col items-center justify-center shrink-0">
                        <span className="font-mono text-2xl font-bold tracking-wider">
                          {barber.initials}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-400 mt-0.5">
                          ATELIER
                        </span>
                      </div>
                    )}

                    <div className="space-y-1 min-w-0">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                        {info.name}
                      </h3>
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                        {info.role}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {barber.experienceYears} {copy.yearsLabel} · {info.specialty}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-7">
                    {info.bio}
                  </p>
                </button>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {info.hours}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectBarber(barber.id)}
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.bookWith}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Barber Detail Modal */}
      {activeBarber && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeBarber[locale].name}
          onClick={() => setActiveBarber(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs p-4 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {activeBarber.image ? (
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shrink-0">
                    <Image
                      src={activeBarber.image}
                      alt={activeBarber[locale].name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-zinc-900 dark:bg-zinc-800 text-amber-400 flex items-center justify-center shrink-0">
                    <span className="font-mono text-xl font-bold">
                      {activeBarber.initials}
                    </span>
                  </div>
                )}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                    {activeBarber[locale].name}
                  </h3>
                  <p className="text-sm text-amber-700 dark:text-amber-400 font-medium">
                    {activeBarber[locale].role}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveBarber(null)}
                aria-label={copy.close}
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {activeBarber[locale].bio}
            </p>

            <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
              <p className="text-zinc-700 dark:text-zinc-300">
                <strong className="text-zinc-900 dark:text-zinc-100">
                  Signature:{' '}
                </strong>
                <span dir="ltr" className="font-mono">
                  {activeBarber[locale].signature}
                </span>
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{activeBarber[locale].hours}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const id = activeBarber.id;
                setActiveBarber(null);
                onSelectBarber(id);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{copy.bookWith}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
