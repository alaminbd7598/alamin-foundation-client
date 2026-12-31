import type { Metadata } from 'next';
import { ManageEvents } from '@/components/events/ManageEvents';
import { requireUser } from '@/lib/session';

export const metadata: Metadata = { title: 'Manage Events' };

export default async function ManageEventsPage() {
  const user = await requireUser('/manage-events');
  return <ManageEvents email={user.email} />;
}
