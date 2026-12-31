'use client';

import {
  CheckCircle2,
  Image as ImageIcon,
  Lock,
  Mail,
  User as UserIcon,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Field, fieldProps } from '@/components/ui/Field';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/hooks/useAuth';
import { validatePassword, validateRegistration, type FieldErrors } from '@/lib/validation';
import { AuthCard } from './AuthCard';
import { PasswordInput } from './PasswordInput';

const EMPTY = { name: '', email: '', photoURL: '', password: '' };

export function RegisterForm({ redirectTo }: { redirectTo: string }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<typeof EMPTY>>({});
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  const password = validatePassword(form.password);
  const rules = [
    { met: password.hasUppercase, text: 'At least one uppercase letter (A-Z)' },
    { met: password.hasLowercase, text: 'At least one lowercase letter (a-z)' },
    { met: password.hasMinLength, text: 'At least 6 characters' },
  ];

  const bind = (name: keyof typeof EMPTY) => ({
    ...fieldProps(`register-${name}`, errors[name]),
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateRegistration(form);
    setErrors(found);
    const firstError = Object.values(found)[0];
    if (firstError) {
      showToast(firstError, 'error');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        photoURL: form.photoURL.trim(),
        password: form.password,
      });
      showToast('Account created! Welcome to Alamin Foundation.', 'success');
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
          Create <span className="text-royal-gradient">account</span>
        </>
      }
      subtitle="Join the community and start driving social change"
      redirectTo={redirectTo}
      footer={
        <>
          Already have an account?{' '}
          <Link
            href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
            className="font-bold text-fuchsia-600 dark:text-amber-300 hover:underline"
          >
            Login here
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field id="register-name" label="Name" icon={UserIcon} error={errors.name}>
          <input {...bind('name')} type="text" autoComplete="name" placeholder="Your full name" />
        </Field>
        <Field id="register-email" label="Email" icon={Mail} error={errors.email}>
          <input
            {...bind('email')}
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
          />
        </Field>
        <Field id="register-photoURL" label="Photo URL" icon={ImageIcon} error={errors.photoURL}>
          <input {...bind('photoURL')} type="url" placeholder="https://..." />
        </Field>
        <Field id="register-password" label="Password" icon={Lock} error={errors.password}>
          <PasswordInput {...bind('password')} autoComplete="new-password" />
        </Field>

        <ul className="p-3.5 rounded-xl bg-purple-50/60 dark:bg-[#0E041D] border border-purple-200 dark:border-purple-500/30 space-y-1.5 text-xs">
          {rules.map(({ met, text }) => (
            <li
              key={text}
              className={`flex items-center gap-2 ${
                met
                  ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                  : 'text-slate-500 dark:text-purple-300/70'
              }`}
            >
              {met ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
              {text}
            </li>
          ))}
        </ul>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary cursor-pointer disabled:opacity-60"
        >
          {submitting ? 'Creating Account...' : 'Register'}
        </button>
      </form>
    </AuthCard>
  );
}
