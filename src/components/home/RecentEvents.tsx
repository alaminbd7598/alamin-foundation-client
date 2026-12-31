'use client';

import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { EventCard, EventSkeletonGrid } from '@/components/events/EventCard';
import { useToast } from '@/context/ToastContext';
import { api } from '@/lib/api';
import type { SocialEvent } from '@/types/event';

export function RecentEvents() {
  const [events, setEvents] = useState<SocialEvent[] | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    api.recentEvents().then(setEvents, () => {
      setEvents([]);
      showToast('Could not load upcoming events.', 'error');
    });
  }, [showToast]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            Active Schedule
          </span>
          <h2 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white uppercase">
            RECENT <span className="text-royal-gradient">UPCOMING EVENTS</span>
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75">
            Explore the next 6 scheduled volunteer drives open for citizen participation.
          </p>
        </div>
        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-300 dark:border-purple-500/35 bg-white dark:bg-[#180833] text-purple-900 dark:text-amber-300 hover:border-fuchsia-400 transition-all self-start sm:self-auto"
        >
          <span>View All Events</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {!events ? (
        <EventSkeletonGrid count={6} />
      ) : events.length === 0 ? (
        <p className="text-center py-12 text-sm text-slate-600 dark:text-purple-200/75">
          No upcoming events right now. Be the first to create one!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}
