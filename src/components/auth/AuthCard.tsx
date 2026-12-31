'use client';

import { HeartHandshake } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/hooks/useAuth';

interface AuthCardProps {
  title: React.ReactNode;
  subtitle: string;
  redirectTo: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

// Shared frame of the Login and Register pages, with the Google button.
export function AuthCard({ title, subtitle, redirectTo, children, footer }: AuthCardProps) {
  const [opening, setOpening] = useState(false);
  const { googleLogin } = useAuth();
  const { showToast } = useToast();

  const handleGoogle = async () => {
    setOpening(true);
    try {
      await googleLogin(redirectTo);
    } catch (error) {
      showToast((error as Error).message, 'error');
      setOpening(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-md bg-white dark:bg-[#16082E]/95 rounded-3xl border border-purple-200 dark:border-purple-500/40 p-6 sm:p-8 shadow-2xl">
        <div className="text-center mb-7">
          <div className="w-12 h-12 rounded-xl btn-luxury-primary flex items-center justify-center text-white mx-auto mb-3 shadow-md">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h1 className="font-serif-display text-3xl font-extrabold text-slate-900 dark:text-white uppercase">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-200/75">{subtitle}</p>
        </div>

        {children}

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-purple-200 dark:bg-purple-500/25" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300/60">
            Or continue with
          </span>
          <div className="h-px flex-1 bg-purple-200 dark:bg-purple-500/25" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={opening}
          className="w-full py-3 px-4 rounded-xl border border-purple-200 dark:border-purple-500/35 bg-purple-50/40 dark:bg-[#0E041D] hover:bg-purple-100/50 dark:hover:bg-purple-950/60 text-sm font-semibold text-slate-800 dark:text-white flex items-center justify-center gap-3 transition-colors cursor-pointer disabled:opacity-60"
        >
          <svg className="w-4 h-4" viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
          </svg>
          {opening ? 'Opening Google...' : 'Continue with Google'}
        </button>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-purple-200/75">{footer}</p>
      </div>
    </div>
  );
}
