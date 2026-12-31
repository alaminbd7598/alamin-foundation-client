'use client';

import { Lock, Mail } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Field, fieldProps } from '@/components/ui/Field';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/hooks/useAuth';
import { validateEmail } from '@/lib/validation';
import { AuthCard } from './AuthCard';
import { PasswordInput } from './PasswordInput';

const GOOGLE_ERRORS: Record<string, string> = {
  account_not_linked:
    'This email already has an account with a password. Please log in with the password.',
  access_denied: 'Google login was cancelled.',
};

interface LoginFormProps {
  redirectTo: string;
  googleError?: string;
}

export function LoginForm({ redirectTo, googleError }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (googleError) {
      showToast(GOOGLE_ERRORS[googleError] ?? 'Google login failed. Please try again.', 'error');
    }
  }, [googleError, showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = {
      email: validateEmail(email),
      password: password ? undefined : 'Please enter your password.',
    };
    setErrors(found);
    if (found.email || found.password) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      showToast('Welcome back! You are now logged in.', 'success');
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      showToast((error as Error).message, 'error');
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title={
        <>
          Welcome <span className="text-royal-gradient">back</span>
        </>
      }
      subtitle="Log in to organize or join social development events"
      redirectTo={redirectTo}
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link
            href={`/register?redirect=${encodeURIComponent(redirectTo)}`}
            className="font-bold text-fuchsia-600 dark:text-amber-300 hover:underline"
          >
            Create an Account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field id="login-email" label="Email" icon={Mail} error={errors.email}>
          <input
            {...fieldProps('login-email', errors.email)}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
          />
        </Field>
        <Field id="login-password" label="Password" icon={Lock} error={errors.password}>
          <PasswordInput
            {...fieldProps('login-password', errors.password)}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </AuthCard>
  );
}
