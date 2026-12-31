'use client';

import { Calendar, MapPin, PlusCircle, Search, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { api } from '@/lib/api';
import { EVENT_TYPES, type EventType, type SocialEvent } from '@/types/event';
import { EventCard, EventSkeletonGrid } from './EventCard';

const ALL_AREAS = 'All Areas';
const AREAS = [ALL_AREAS, 'Mirpur', 'Mohammadpur', 'Dhanmondi', 'Uttara', 'Banani', 'Old Dhaka'];

export function UpcomingEvents() {
  const [events, setEvents] = useState<SocialEvent[] | null>(null);
  const [search, setSearch] = useState('');
  const [type, setType] = useState<EventType | ''>('');
  const [area, setArea] = useState(ALL_AREAS);
  const { showToast } = useToast();

  // Waits a moment after typing. An older answer that arrives late is ignored.
  useEffect(() => {
    let current = true;
    const timer = setTimeout(async () => {
      try {
        const result = await api.upcomingEvents({
          search: search.trim(),
          type,
          area: area === ALL_AREAS ? '' : area,
        });
        if (current) setEvents(result);
      } catch {
        if (!current) return;
        setEvents([]);
        showToast('Failed to load upcoming events.', 'error');
      }
    }, 220);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [search, type, area, showToast]);

  const clearFilters = () => {
    setSearch('');
    setType('');
    setArea(ALL_AREAS);
  };

  const hasActiveFilters = Boolean(search || type) || area !== ALL_AREAS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Framed Royal Page Header */}
      <div className="relative rounded-3xl overflow-hidden border border-purple-300 dark:border-purple-500/35 bg-gradient-to-br from-[#F6F0FF] via-white to-[#FDF8F5] dark:from-[#200940] dark:via-[#14062A] dark:to-[#0C031A] p-6 sm:p-10 mb-8 shadow-xl">
        <div className="pointer-events-none absolute inset-0 ambient-grid-pattern opacity-60" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/90 border border-amber-400/40 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-300 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-500" />
              Future Schedule
            </div>
            <h1 className="font-serif-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
              UPCOMING <span className="text-royal-gradient">SOCIAL EVENTS</span>
            </h1>
            <p className="mt-2.5 text-slate-600 dark:text-purple-200/80 max-w-2xl text-sm sm:text-base">
              Browse active humanitarian and environmental initiatives across Bangladesh. Past dates
              are automatically filtered out.
            </p>
          </div>

          <Link
            href="/create-event"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary self-start md:self-auto shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Event</span>
          </Link>
        </div>
      </div>

      {/* Royal Search & Multi-Filter Console */}
      <div className="bg-white dark:bg-[#16082E]/95 rounded-2xl border border-purple-200 dark:border-purple-500/35 p-5 mb-8 shadow-lg space-y-4">
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div
            className="flex sm:flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar -mx-1 px-1"
            role="group"
            aria-label="Filter events by category"
          >
            <button
              type="button"
              onClick={() => setType('')}
              className={`px-4 py-2.5 sm:py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                type === ''
                  ? 'btn-luxury-primary text-white shadow-sm'
                  : 'text-slate-600 dark:text-purple-200/80 hover:bg-purple-50 dark:hover:bg-purple-900/40'
              }`}
            >
              All
            </button>
            {EVENT_TYPES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setType(category)}
                className={`px-4 py-2.5 sm:py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  type === category
                    ? 'btn-luxury-primary text-white shadow-sm'
                    : 'text-slate-600 dark:text-purple-200/80 hover:bg-purple-50 dark:hover:bg-purple-900/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-fuchsia-500 dark:text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events or areas..."
              aria-label="Search events or areas"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-purple-50/60 dark:bg-[#0E041D] border border-purple-200 dark:border-purple-500/35 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-300/50 focus:outline-none focus:border-fuchsia-500 transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Location Quick Filter Bar */}
        <div className="pt-3 border-t border-purple-100 dark:border-purple-500/20 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 dark:text-amber-400 mr-1">
              <MapPin className="w-3.5 h-3.5" />
              Area Filter:
            </span>
            {AREAS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setArea(name)}
                className={`px-3 py-2 sm:py-1 rounded-lg whitespace-nowrap text-xs font-semibold transition-all cursor-pointer ${
                  area === name
                    ? 'bg-purple-900 text-amber-300 border border-amber-400/50'
                    : 'bg-purple-50 dark:bg-[#1E0B3B] text-slate-600 dark:text-purple-200/75 hover:text-fuchsia-500 dark:hover:text-amber-300'
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono-tabular font-semibold text-purple-700 dark:text-purple-300/80">
            {events
              ? `${events.length} upcoming ${events.length === 1 ? 'event' : 'events'}`
              : 'Loading…'}
          </span>
        </div>
      </div>

      {/* Results Grid */}
      {!events ? (
        <EventSkeletonGrid count={6} />
      ) : events.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-purple-300 dark:border-purple-500/35 bg-white/60 dark:bg-[#16082E]/50">
          <Calendar className="w-10 h-10 text-fuchsia-500 dark:text-amber-400 mx-auto mb-3" />
          <h2 className="font-serif-display text-2xl font-bold text-slate-900 dark:text-white">
            No Matching Initiatives Found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/75 max-w-md mx-auto">
            No upcoming drives matched your search or category filter. Reset your filters to view
            all active initiatives.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 px-6 py-2.5 rounded-full btn-luxury-primary text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
