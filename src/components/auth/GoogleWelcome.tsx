'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useToast } from '@/context/ToastContext';

// Google sends the visitor back with ?welcome=google. This shows the message once.
export function GoogleWelcome() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();
  const arrived = params.get('welcome') === 'google';

  useEffect(() => {
    if (!arrived) return;
    showToast('Logged in with Google. Welcome!', 'success');
    router.replace(pathname);
  }, [arrived, pathname, router, showToast]);

  return null;
}
