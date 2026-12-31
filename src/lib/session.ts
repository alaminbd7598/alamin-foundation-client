import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth } from './auth';

export async function getSession() {
  const requestHeaders = await headers();
  if (!requestHeaders.get('cookie')?.includes('better-auth.session_token')) return null;
  return (await getAuth()).api.getSession({ headers: requestHeaders });
}

// Private pages call this on the server, so a reload never flashes the login page.
export async function requireUser(path: string) {
  const session = await getSession();
  if (!session) redirect(`/login?redirect=${encodeURIComponent(path)}`);
  return session.user;
}

// Only addresses inside this site are allowed after login.
export function safeRedirect(value: string | string[] | undefined): string {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : '/upcoming-events';
}
