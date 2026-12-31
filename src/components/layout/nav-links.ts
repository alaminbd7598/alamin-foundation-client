import { BookmarkCheck, FolderKanban, PlusCircle } from 'lucide-react';

export const PRIVATE_LINKS = [
  { href: '/create-event', label: 'Create Event', shortLabel: 'Create', icon: PlusCircle },
  { href: '/manage-events', label: 'Manage Events', shortLabel: 'Manage', icon: FolderKanban },
  { href: '/joined-events', label: 'Joined Events', shortLabel: 'Joined', icon: BookmarkCheck },
];
