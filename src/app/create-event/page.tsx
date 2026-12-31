import type { Metadata } from 'next';
import { CreateEvent } from '@/components/events/CreateEvent';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Create Event' };

export default async function CreateEventPage() {
  const user = await requireUser('/create-event');
  return <CreateEvent email={user.email} />;
}
