'use client';

import { Edit3, Eye, PlusCircle, Sparkles, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/context/ToastContext';
import { api } from '@/lib/api';
import type { EventInput, SocialEvent } from '@/types/event';
import { EventCard, EventSkeletonGrid } from './EventCard';
import { EventForm } from './EventForm';

const actionStyle =
  'py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer';

export function ManageEvents({ email }: { email: string }) {
  const [events, setEvents] = useState<SocialEvent[] | null>(null);
  const [editing, setEditing] = useState<SocialEvent | null>(null);
  const [deleting, setDeleting] = useState<SocialEvent | null>(null);
  const [busy, setBusy] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    api.myEvents().then(setEvents, (error: Error) => {
      setEvents([]);
      showToast(error.message, 'error');
    });
  }, [showToast]);

  const handleUpdate = async (input: EventInput) => {
    if (!editing) return;
    const updated = await api.updateEvent(editing._id, input);
    setEvents((prev) => prev && prev.map((item) => (item._id === updated._id ? updated : item)));
    setEditing(null);
    showToast('Event updated successfully!', 'success');
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setBusy(true);
    try {
      await api.deleteEvent(deleting._id);
      setEvents((prev) => prev && prev.filter((item) => item._id !== deleting._id));
      showToast(`Deleted "${deleting.title}".`, 'success');
      setDeleting(null);
    } catch (error) {
      showToast((error as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-purple-200 dark:border-purple-500/25">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            Creator Console
          </span>
          <h1 className="mt-1 font-serif-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
            MANAGE <span className="text-royal-gradient">MY EVENTS</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-200/75">
            Update details, dates, or remove initiatives created by{' '}
            <span className="font-semibold text-fuchsia-600 dark:text-amber-300">{email}</span>.
          </p>
        </div>

        <Link
          href="/create-event"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-luxury-primary text-white text-xs font-bold uppercase tracking-wider cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Create New Event
        </Link>
      </div>

      {!events ? (
        <EventSkeletonGrid count={3} />
      ) : events.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-purple-300 dark:border-purple-500/35 bg-white/60 dark:bg-[#16082E]/50">
          <h2 className="font-serif-display text-2xl font-bold text-slate-900 dark:text-white">
            You Haven&apos;t Created Any Events Yet
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/75 max-w-md mx-auto">
            Start a local cleanup, tree plantation, or winter clothes distribution drive and invite
            your neighborhood.
          </p>
          <Link
            href="/create-event"
            className="inline-block mt-6 px-6 py-3 rounded-full btn-luxury-primary text-white text-xs font-bold uppercase tracking-wider"
          >
            Create Your First Event
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event}>
              <div className="grid grid-cols-3 gap-2">
                <Link
                  href={`/events/${event._id}`}
                  className={`${actionStyle} border border-purple-200 dark:border-purple-500/35 text-slate-700 dark:text-purple-100 hover:bg-purple-50 dark:hover:bg-purple-900/40`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => setEditing(event)}
                  className={`${actionStyle} btn-luxury-primary text-white`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleting(event)}
                  className={`${actionStyle} border border-rose-300 dark:border-rose-800/70 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </EventCard>
          ))}
        </div>
      )}

      {editing && (
        <Modal title="Update Event" onClose={() => setEditing(null)}>
          <EventForm initial={editing} submitLabel="Save Changes" onSubmit={handleUpdate} />
        </Modal>
      )}

      {deleting && (
        <Modal title="Delete Event?" onClose={() => setDeleting(null)}>
          <p className="text-sm text-slate-600 dark:text-purple-200/75">
            Are you sure you want to permanently remove{' '}
            <strong className="text-slate-900 dark:text-amber-300">{deleting.title}</strong>? This
            cannot be undone.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDeleting(null)}
              className={`${actionStyle} border border-purple-200 dark:border-purple-500/35 text-slate-700 dark:text-purple-200`}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={handleDelete}
              className={`${actionStyle} bg-rose-600 hover:bg-rose-700 text-white disabled:opacity-60`}
            >
              {busy ? 'Deleting...' : 'Yes, Delete'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
