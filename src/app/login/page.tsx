import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/auth/LoginForm';
import { getSession, safeRedirect } from '@/lib/session';

export const metadata: Metadata = { title: 'Login' };

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function LoginPage({ searchParams }: PageProps) {
  const { redirect: target, error } = await searchParams;
  const redirectTo = safeRedirect(target);
  if (await getSession()) redirect(redirectTo);
  return (
    <LoginForm
      redirectTo={redirectTo}
      googleError={typeof error === 'string' ? error : undefined}
    />
  );
}
