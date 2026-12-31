'use client';

import { Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { validateEmail } from '@/lib/validation';

// Design only, as the brief asks: the address is not stored anywhere.
export function Newsletter() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateEmail(email);
    if (error) return showToast(error, 'error');
    showToast('Thank you for your interest in our events!', 'success');
    setEmail('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-3xl bg-gradient-to-br from-[#230A44] via-[#16062C] to-[#0D041A] border border-purple-500/40 text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/90 border border-amber-400/35 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
            Humanitarian Dispatch
          </span>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-4xl font-extrabold tracking-tight uppercase">
            SUBSCRIBE TO <span className="text-royal-gradient">CAUSE &amp; RELIEF ALERTS</span>
          </h2>
          <p className="mt-3 text-purple-200/80 text-sm sm:text-base leading-relaxed">
            Receive weekly updates when emergency winter blanket drives, medical camps, or
            neighborhood cleanups are scheduled in Mirpur and across Dhaka.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-purple-300/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Enter your email address"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#120424]/90 border border-purple-400/35 text-white placeholder:text-purple-300/50 text-sm focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3.5 rounded-xl btn-luxury-primary text-white font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60 shrink-0"
            >
              Subscribe
            </button>
          </form>

          <p className="mt-4 text-xs text-purple-300/60">
            Zero spam policy. Only community service news from Alamin Foundation.
          </p>
        </div>
      </div>
    </section>
  );
}
