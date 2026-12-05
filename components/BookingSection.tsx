'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  BARBERS_DATA,
  SERVICES_DATA,
  UI_COPY,
  type Locale,
} from '@/lib/salon-data';

interface BookingSectionProps {
  locale: Locale;
  selectedServiceId: string;
  selectedBarberId: string;
  onChangeService: (id: string) => void;
  onChangeBarber: (id: string) => void;
}

const TIME_SLOTS = ['10:30', '12:00', '14:30', '16:00', '18:00', '20:00'];

export default function BookingSection({
  locale,
  selectedServiceId,
  selectedBarberId,
  onChangeService,
  onChangeBarber,
}: BookingSectionProps) {
  const copy = UI_COPY[locale].booking;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-10');
  const [timeSlot, setTimeSlot] = useState('16:00');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const selectedService =
    SERVICES_DATA.find((s) => s.id === selectedServiceId) ?? SERVICES_DATA[0];
  const selectedBarber =
    BARBERS_DATA.find((b) => b.id === selectedBarberId) ?? BARBERS_DATA[0];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (name.trim().length < 2 || !/^\+?\d{9,15}$/.test(cleanedPhone)) {
      setError(copy.validationError);
      return;
    }
    setError(null);
    const code = `KA-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(code);
  }

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Live Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                {copy.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {copy.title}
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {copy.subhead}
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between text-sm border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {copy.serviceLabel}
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {selectedService[locale].title}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {copy.barberLabel}
                </span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {selectedBarber[locale].name}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {locale === 'fa' ? 'هزینه و زمان' : 'Rate & Duration'}
                </span>
                <span className="font-bold text-amber-700 dark:text-amber-400 tabular-nums">
                  {locale === 'fa'
                    ? `${selectedService.priceFa} · ${selectedService.durationFa}`
                    : `${selectedService.priceEn} · ${selectedService.durationEn}`}
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8">
            {confirmedCode ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-7 h-7 shrink-0" />
                  <h3 className="text-xl font-bold">{copy.confirmedTitle}</h3>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <p>
                    <strong className="text-zinc-900 dark:text-zinc-100">
                      {locale === 'fa' ? 'کد پیگیری: ' : 'Booking Reference: '}
                    </strong>
                    <span dir="ltr" className="font-mono font-bold text-amber-700 dark:text-amber-400">
                      {confirmedCode}
                    </span>
                  </p>
                  <p>
                    <strong className="text-zinc-900 dark:text-zinc-100">
                      {copy.nameLabel}:{' '}
                    </strong>
                    {name}
                  </p>
                  <p className="tabular-nums">
                    <strong className="text-zinc-900 dark:text-zinc-100">
                      {copy.dateLabel} / {copy.timeLabel}:{' '}
                    </strong>
                    <span dir="ltr" className="font-mono">
                      {date} · {timeSlot}
                    </span>
                  </p>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {copy.confirmedNote}
                </p>

                <button
                  type="button"
                  onClick={() => setConfirmedCode(null)}
                  className="px-4 py-2.5 text-sm font-semibold rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  {copy.newBooking}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="space-y-1.5 block">
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                      {copy.nameLabel}
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      required
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    />
                  </label>

                  <label className="space-y-1.5 block">
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                      {copy.phoneLabel}
                    </span>
                    <input
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={copy.phonePlaceholder}
                      required
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="space-y-1.5 block">
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                      {copy.serviceLabel}
                    </span>
                    <select
                      value={selectedServiceId}
                      onChange={(e) => onChangeService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv[locale].title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1.5 block">
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                      {copy.barberLabel}
                    </span>
                    <select
                      value={selectedBarberId}
                      onChange={(e) => onChangeBarber(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      {BARBERS_DATA.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b[locale].name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 items-start">
                  <label className="space-y-1.5 block">
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                      {copy.dateLabel}
                    </span>
                    <input
                      type="date"
                      dir="ltr"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    />
                  </label>

                  <div className="space-y-1.5">
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                      {copy.timeLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2 text-xs font-mono font-medium rounded-lg border transition-colors tabular-nums cursor-pointer ${
                            timeSlot === slot
                              ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-amber-500 dark:text-zinc-950 dark:border-amber-500'
                              : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="space-y-1.5 block">
                  <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 block">
                    {copy.notesLabel}
                  </span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={copy.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                  />
                </label>

                {error && (
                  <p className="text-xs sm:text-sm text-red-600 dark:text-red-400 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-6 text-sm font-semibold rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  {copy.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
