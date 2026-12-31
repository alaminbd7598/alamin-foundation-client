'use client';

import { Calendar, HeartHandshake, MapPin, Printer } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { formatEventDate } from '@/lib/dates';
import type { JoinedEvent } from '@/types/event';

interface VolunteerPassProps {
  event: JoinedEvent;
  user: { name: string; email: string };
  onClose: () => void;
}

// A pass the volunteer can show or print. Print styles in globals.css hide the rest of the page.
export function VolunteerPass({ event, user, onClose }: VolunteerPassProps) {
  return (
    <Modal title="Volunteer Pass" onClose={onClose}>
      <div className="print-pass rounded-2xl p-5 text-white bg-gradient-to-br from-[#7e22ce] via-[#a21caf] to-[#db2777]">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <HeartHandshake className="w-4 h-4" />
          Al Amin Foundation
        </p>
        <p className="mt-5 text-xs text-white/80">Volunteer</p>
        <p className="font-serif-display text-2xl font-extrabold leading-tight">{user.name}</p>
        <p className="text-xs text-white/80 break-all">{user.email}</p>
        <div className="mt-5 pt-4 border-t border-dashed border-white/50 space-y-2 text-sm">
          <p className="font-bold">{event.title}</p>
          <p className="flex items-center gap-2">
            <Calendar className="w-4 h-4 shrink-0" />
            {formatEventDate(event.eventDate)}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" />
            {event.location}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => window.print()}
        className="mt-5 w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary flex items-center justify-center gap-2 cursor-pointer"
      >
        <Printer className="w-4 h-4" />
        Print Pass
      </button>
    </Modal>
  );
}
