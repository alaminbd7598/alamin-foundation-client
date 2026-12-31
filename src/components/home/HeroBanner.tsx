import { ArrowRight, PlusCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { ActivitySlider } from './ActivitySlider';
import { ImpactStats } from './ImpactStats';
import { LiveClock } from './LiveClock';

export function HeroBanner() {
  return (
    <section className="relative pt-6 sm:pt-8 lg:pt-9 px-4 sm:px-8 lg:px-10 max-w-7xl mx-auto">
      {/* Framed Royal Purple & Gold Hero Container with Breathable Padding */}
      <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden border border-purple-300 dark:border-purple-500/40 bg-gradient-to-br from-[#F5EEFF] via-[#FAF7FF] to-[#FDF8F5] dark:from-[#210A42] dark:via-[#14062B] dark:to-[#0C031A] shadow-[0_24px_65px_-15px_rgba(88,28,135,0.5)] p-5 sm:p-9 lg:px-12 lg:py-10">
        <div className="pointer-events-none absolute inset-y-8 right-0 w-[2px] bg-gradient-to-b from-transparent via-amber-400/70 to-transparent" />
        <div className="pointer-events-none absolute inset-0 ambient-grid-pattern opacity-70" />

        {/* Soft Ambient Glows Inside Box (Clean, Uncluttered Freshness) */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl" />

        <LiveClock />

        {/* Main 2-Column Social Development Events Platform Banner */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 7 Columns: Platform Headline, Mission & Actions */}
          <div className="lg:col-span-7 text-left space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 dark:bg-[#230E3F]/90 border border-amber-500/40 dark:border-amber-400/40 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
              <span>
                <span className="text-amber-600 dark:text-amber-400">AL AMIN FOUNDATION</span> ·
                SOCIAL DEVELOPMENT EVENTS PLATFORM
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] uppercase text-slate-900 dark:text-white">
              UNITE FOR MIRPUR.{' '}
              <span className="text-royal-gradient block mt-1.5">LEAD SOCIAL CHANGE.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-purple-100/80 leading-relaxed max-w-xl">
              Create, discover, and join verified neighborhood social service initiatives across
              Mirpur and Dhaka. From winter clothes and blanket relief to tree plantations, lake
              cleanups, and free medical camps.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/upcoming-events"
                className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white btn-luxury-primary inline-flex items-center gap-2.5"
              >
                <span>Explore Upcoming Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/create-event"
                className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border border-purple-300 dark:border-purple-400/40 bg-white/90 dark:bg-[#1C0A38]/90 text-slate-900 dark:text-white hover:border-amber-400 dark:hover:border-amber-400/70 transition-all inline-flex items-center gap-2 shadow-sm"
              >
                <PlusCircle className="w-4 h-4 text-fuchsia-500 dark:text-amber-400" />
                <span>Create an Event</span>
              </Link>
            </div>
          </div>

          <ActivitySlider />
        </div>

        <ImpactStats />
      </div>
    </section>
  );
}
