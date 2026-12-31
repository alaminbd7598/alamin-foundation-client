import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { getSession, safeRedirect } from '@/lib/session';

export const metadata: Metadata = { title: 'Register' };

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function RegisterPage({ searchParams }: PageProps) {
  const { redirect: target } = await searchParams;
  const redirectTo = safeRedirect(target);
  if (await getSession()) redirect(redirectTo);
  return <RegisterForm redirectTo={redirectTo} />;
}
