import type { Metadata } from 'next';
import { EventDetails } from '@/components/events/EventDetails';
import { api } from '@/lib/api';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const { event } = await api.event(id, false);
    return { title: event.title, description: event.description.slice(0, 160) };
  } catch {
    return { title: 'Event Details' };
  }
}

export default async function EventDetailsPage({ params }: PageProps) {
  const { id } = await params;
  return <EventDetails eventId={id} />;
}
