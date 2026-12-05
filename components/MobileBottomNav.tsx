'use client';

import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Home,
  Layers,
  Scissors,
  Users,
} from 'lucide-react';
import { UI_COPY, type Locale } from '@/lib/salon-data';

interface MobileBottomNavProps {
  locale: Locale;
}

type SectionKey = 'top' | 'showcase' | 'services' | 'barbers' | 'booking';

export default function MobileBottomNav({ locale }: MobileBottomNavProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>('top');
  const copy = UI_COPY[locale].mobileNav;

  useEffect(() => {
    const ids: Array<{ id: string; key: SectionKey }> = [
      { id: 'booking', key: 'booking' },
      { id: 'barbers', key: 'barbers' },
      { id: 'services', key: 'services' },
      { id: 'showcase', key: 'showcase' },
    ];

    function onScroll() {
      const y = window.scrollY + window.innerHeight * 0.4;
      for (const item of ids) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) {
          setActiveSection(item.key);
          return;
        }
      }
      setActiveSection('top');
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items: Array<{
    key: SectionKey;
    href: string;
    label: string;
    Icon: typeof Home;
  }> = [
    { key: 'top', href: '#', label: copy.home, Icon: Home },
    { key: 'showcase', href: '#showcase', label: copy.showcase, Icon: Layers },
    { key: 'services', href: '#services', label: copy.services, Icon: Scissors },
    { key: 'barbers', href: '#barbers', label: copy.barbers, Icon: Users },
    { key: 'booking', href: '#booking', label: copy.booking, Icon: CalendarCheck },
  ];

  return (
    <nav
      aria-label={locale === 'fa' ? 'ناوبری سریع موبایل' : 'Mobile bottom navigation'}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {items.map(({ key, href, label, Icon }) => {
          const isActive = activeSection === key;
          return (
            <a
              key={key}
              href={href}
              onClick={() => setActiveSection(key)}
              className={`min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
                isActive
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
              <span className="text-[11px] font-medium tracking-tight whitespace-nowrap leading-none">
                {label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
