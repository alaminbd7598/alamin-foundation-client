'use client';

import { ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';
import { api } from '@/lib/api';
import type { EventInput } from '@/types/event';
import { EventForm } from './EventForm';

export function CreateEvent({ email }: { email: string }) {
  const { showToast } = useToast();
  const router = useRouter();

  const handleCreate = async (input: EventInput) => {
    await api.createEvent(input);
    showToast('Event created successfully!', 'success');
    router.push('/upcoming-events');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <Link
        href="/upcoming-events"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-200 hover:text-fuchsia-600 dark:hover:text-amber-300 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Upcoming Events
      </Link>

      <div className="bg-white dark:bg-[#16082E]/95 rounded-3xl border border-purple-200 dark:border-purple-500/35 p-5 sm:p-10 shadow-2xl">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            Launch Initiative
          </span>
          <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
            Create a <span className="text-royal-gradient">social event</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-200/75">
            Organize a local cleanup, winter relief drive, plantation, or community camp. It will be
            saved under <span className="font-semibold break-all">{email}</span>.
          </p>
        </div>
        <EventForm submitLabel="Publish Event" onSubmit={handleCreate} />
      </div>
    </div>
  );
}
