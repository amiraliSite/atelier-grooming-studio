'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Scissors } from 'lucide-react';
import { UI_COPY, type Locale } from '@/lib/salon-data';

interface PreEntryLoaderProps {
  visible: boolean;
  locale: Locale;
  onComplete: () => void;
}

export default function PreEntryLoader({
  visible,
  locale,
  onComplete,
}: PreEntryLoaderProps) {
  const [progress, setProgress] = useState(0);
  const copy = UI_COPY[locale].preloader;

  useEffect(() => {
    if (!visible) return;

    const startTime = performance.now();
    const duration = 1250;
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  const SkipArrow = locale === 'fa' ? ArrowLeft : ArrowRight;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-zinc-950 text-zinc-100 flex flex-col justify-between p-6 sm:p-12 overflow-hidden"
        >
          {/* Subtle Architectural Corner Frame */}
          <div className="pointer-events-none fixed inset-4 sm:inset-8 border border-zinc-800/80 rounded-2xl" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-4 mx-2 sm:mx-4">
            <span className="text-xs sm:text-sm font-medium text-amber-400/90">
              {copy.eyebrow}
            </span>
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors cursor-pointer"
            >
              <span>{copy.skip}</span>
              <SkipArrow className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Center Emblem & Editorial Reveal */}
          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-7 px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-20 h-20 mx-auto flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: 180 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-2xl border border-amber-500/50 rotate-45"
              />
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400">
                <Scissors className="w-7 h-7" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="space-y-3"
            >
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {copy.title}
              </h2>
              <p className="text-sm sm:text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto">
                {copy.subtitle}
              </p>
            </motion.div>
          </div>

          {/* Bottom Progress */}
          <div className="relative z-10 max-w-xl mx-auto w-full space-y-3 px-2 sm:px-0 pb-2">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 tabular-nums">
              <span>
                {locale === 'fa' ? 'کالیبراسیون استودیو' : 'Atelier Calibration'}
              </span>
              <span className="text-amber-400 font-semibold">{progress}%</span>
            </div>
            <div className="h-[3px] w-full bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 transition-transform duration-100 origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
