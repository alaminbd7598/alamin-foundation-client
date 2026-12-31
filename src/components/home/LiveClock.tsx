'use client';

import { Clock, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';

const TIME_ZONE = 'Asia/Dhaka';

export function LiveClock() {
  // Empty on the server, because its clock never matches the visitor's.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedClock =
    now?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      timeZone: TIME_ZONE,
    }) ?? '--:--:--';
  const formattedDate =
    now?.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: TIME_ZONE,
    }) ?? 'Today';

  return (
    <div className="relative z-10 flex justify-center mb-6 sm:mb-8">
      <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:gap-5 px-4 sm:px-5 py-2 rounded-2xl sm:rounded-full bg-white/90 dark:bg-[#190833]/90 border border-purple-200 dark:border-purple-500/35 text-[11px] sm:text-xs font-medium text-slate-700 dark:text-purple-100 shadow-sm">
        <span className="inline-flex items-center gap-1.5 font-mono-tabular font-bold text-amber-600 dark:text-amber-400">
          <Clock className="w-3.5 h-3.5" />
          {formattedClock}
        </span>
        <span className="hidden sm:inline text-purple-300 dark:text-purple-700">|</span>
        <span className="font-semibold text-slate-800 dark:text-white">{formattedDate}</span>
        <span className="hidden sm:inline text-purple-300 dark:text-purple-700">|</span>
        <span className="inline-flex items-center gap-1 text-fuchsia-600 dark:text-fuchsia-300 font-bold">
          <MapPin className="w-3.5 h-3.5" />
          Mirpur, Dhaka
        </span>
      </div>
    </div>
  );
}
