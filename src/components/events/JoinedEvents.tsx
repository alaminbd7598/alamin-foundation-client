'use client';

import { BookmarkCheck, Sparkles, Ticket } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { api } from '@/lib/api';
import type { JoinedEvent } from '@/types/event';
import { EventCard, EventSkeletonGrid } from './EventCard';
import { VolunteerPass } from './VolunteerPass';

export function JoinedEvents({ user }: { user: { name: string; email: string } }) {
  const [events, setEvents] = useState<JoinedEvent[] | null>(null);
  const [pass, setPass] = useState<JoinedEvent | null>(null);
  const { showToast } = useToast();

  // The API sends them sorted by event date.
  useEffect(() => {
    api.joinedEvents().then(setEvents, (error: Error) => {
      setEvents([]);
      showToast(error.message, 'error');
    });
  }, [showToast]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="mb-10 pb-6 border-b border-purple-200 dark:border-purple-500/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            Volunteer Schedule
          </span>
          <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
            MY <span className="text-royal-gradient">JOINED EVENTS</span>
          </h1>
          <p className="mt-2 text-slate-600 dark:text-purple-200/75 text-sm sm:text-base">
            All community drives joined by{' '}
            <span className="font-semibold text-fuchsia-600 dark:text-amber-300">{user.email}</span>
            , sorted chronologically by event date.
          </p>
        </div>

        <span className="font-mono-tabular text-xs font-bold px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-900 dark:text-amber-300 border border-purple-300 dark:border-purple-500/35 self-start sm:self-auto">
          {events?.length ?? 0} Confirmed {events?.length === 1 ? 'Event' : 'Events'}
        </span>
      </div>

      {!events ? (
        <EventSkeletonGrid count={3} />
      ) : events.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-purple-300 dark:border-purple-500/35 bg-white/60 dark:bg-[#16082E]/50">
          <BookmarkCheck className="w-10 h-10 text-fuchsia-500 dark:text-amber-400 mx-auto mb-3" />
          <h2 className="font-serif-display text-2xl font-bold text-slate-900 dark:text-white">
            No Joined Events Yet
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/75 max-w-md mx-auto">
            You haven&apos;t joined any social development events yet. Explore upcoming initiatives
            in your area and get involved!
          </p>
          <Link
            href="/upcoming-events"
            className="inline-block mt-6 px-6 py-3 rounded-full btn-luxury-primary text-white text-xs font-bold uppercase tracking-wider"
          >
            Browse Upcoming Events
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} joinedAt={event.joinedAt}>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPass(event)}
                  className="py-2.5 rounded-xl text-xs font-bold border border-purple-200 dark:border-purple-500/35 text-slate-700 dark:text-purple-100 hover:bg-purple-50 dark:hover:bg-purple-900/40 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  My Pass
                </button>
                <Link
                  href={`/events/${event._id}`}
                  className="py-2.5 rounded-xl text-xs font-bold text-white btn-luxury-primary flex items-center justify-center"
                >
                  View Event
                </Link>
              </div>
            </EventCard>
          ))}
        </div>
      )}

      {pass && <VolunteerPass event={pass} user={user} onClose={() => setPass(null)} />}
    </div>
  );
}
