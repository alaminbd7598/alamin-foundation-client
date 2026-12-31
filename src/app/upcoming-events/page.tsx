import type { Metadata } from 'next';
import { UpcomingEvents } from '@/components/events/UpcomingEvents';

export const metadata: Metadata = { title: 'Upcoming Events' };

export default function UpcomingEventsPage() {
  return <UpcomingEvents />;
}
