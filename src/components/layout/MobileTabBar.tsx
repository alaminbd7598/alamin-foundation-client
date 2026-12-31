'use client';

import { Calendar, Home, LogIn, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { PRIVATE_LINKS } from './nav-links';

const PUBLIC_TABS = [
  { href: '/', shortLabel: 'Home', icon: Home },
  { href: '/upcoming-events', shortLabel: 'Events', icon: Calendar },
];
const GUEST_TABS = [
  { href: '/create-event', shortLabel: 'Create', icon: PlusCircle },
  { href: '/login', shortLabel: 'Login', icon: LogIn },
];

// Fixed menu at the bottom of the screen on phones, within reach of the thumb.
export function MobileTabBar() {
  const { user } = useAuth();
  const pathname = usePathname();

  return (
    <nav
      aria-label="Bottom navigation"
      className="dock z-40 md:hidden border-t border-purple-200 dark:border-purple-500/25 bg-white/95 dark:bg-[#130626]/95 backdrop-blur-xl text-slate-500 dark:text-purple-300/70"
    >
      {[...PUBLIC_TABS, ...(user ? PRIVATE_LINKS : GUEST_TABS)].map(
        ({ href, shortLabel, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={active ? 'dock-active text-fuchsia-600 dark:text-amber-300' : ''}
            >
              <Icon className="w-5 h-5" />
              <span className="dock-label font-semibold">{shortLabel}</span>
            </Link>
          );
        }
      )}
    </nav>
  );
}
