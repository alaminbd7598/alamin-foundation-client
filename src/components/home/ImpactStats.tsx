'use client';

import { Calendar, HeartHandshake, MapPin, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { Stats } from '@/types/event';

const CARDS = [
  {
    key: 'upcomingEvents',
    label: 'Active drives',
    note: 'Open for volunteers now',
    icon: Calendar,
  },
  { key: 'volunteers', label: 'Volunteers', note: 'Joined through this site', icon: Users },
  { key: 'areas', label: 'Areas', note: 'With an upcoming event', icon: MapPin },
  {
    key: 'organizers',
    label: 'Organizers',
    note: 'Leading local initiatives',
    icon: HeartHandshake,
  },
] as const;

// Live numbers from the database.
export function ImpactStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.stats().then(setStats, () => {});
  }, []);

  return (
    <div className="relative z-10 mt-9 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
      {CARDS.map(({ key, label, note, icon: Icon }) => (
        <div
          key={key}
          className="rounded-2xl bg-white/90 dark:bg-[#15072C]/90 border border-purple-200/80 dark:border-purple-500/30 p-4 sm:p-5 hover:border-fuchsia-400/60 transition-colors shadow-md"
        >
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-400">
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {label}
          </p>
          <p className="mt-2 h-8 font-serif-display text-2xl font-extrabold text-slate-900 dark:text-white">
            {stats ? stats[key] : <span className="skeleton block h-7 w-12" />}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/70">{note}</p>
        </div>
      ))}
    </div>
  );
}
