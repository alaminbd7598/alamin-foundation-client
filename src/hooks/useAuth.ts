'use client';

import { authClient } from '@/lib/auth-client';
import { api, clearToken } from '@/lib/api';
import type { User } from '@/types/event';

function ensure(error: { message?: string } | null, fallback: string) {
  if (error) throw new Error(error.message || fallback);
}

export function useAuth() {
  const { data, isPending } = authClient.useSession();
  const user: User | null = data
    ? { name: data.user.name, email: data.user.email, photoURL: data.user.image || '' }
    : null;

  return {
    user,
    loading: isPending,

    async login(email: string, password: string) {
      const { error } = await authClient.signIn.email({ email, password });
      ensure(error, 'Invalid email or password.');
      clearToken();
    },

    async register(input: { name: string; email: string; photoURL: string; password: string }) {
      const { error } = await authClient.signUp.email({
        name: input.name,
        email: input.email,
        password: input.password,
        image: input.photoURL || undefined,
      });
      ensure(error, 'Registration failed.');
      clearToken();
    },

    async googleLogin(redirectTo: string) {
      const { error } = await authClient.signIn.social({
        provider: 'google',
        callbackURL: `${redirectTo}${redirectTo.includes('?') ? '&' : '?'}welcome=google`,
        errorCallbackURL: '/login',
      });
      ensure(error, 'Google login is not available right now.');
    },

    async updateProfile(input: { name: string; photoURL: string }) {
      const { error } = await authClient.updateUser({ name: input.name, image: input.photoURL });
      ensure(error, 'Could not update your profile.');
      clearToken();
      await api.syncProfile();
    },

    async logout() {
      const { error } = await authClient.signOut();
      ensure(error, 'Could not log out.');
      clearToken();
    },
  };
}
