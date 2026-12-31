import type { Metadata } from 'next';
import { JoinedEvents } from '@/components/events/JoinedEvents';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Joined Events' };

export default async function JoinedEventsPage() {
  const user = await requireUser('/joined-events');
  return <JoinedEvents user={{ name: user.name, email: user.email }} />;
}
