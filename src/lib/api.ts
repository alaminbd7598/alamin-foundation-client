import type { EventDetailsData, EventInput, JoinedEvent, SocialEvent, Stats } from '@/types/event';
import { authClient } from './auth-client';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '');

let saved: { token: string; expiresAt: number } | null = null;

export function clearToken() {
  saved = null;
}

// Gets a JWT for the logged-in user and keeps it until shortly before it expires.
async function getToken(): Promise<string | null> {
  if (saved && saved.expiresAt > Date.now() + 30_000) return saved.token;
  const { data } = await authClient.token();
  if (!data?.token) return null;
  const { exp } = JSON.parse(atob(data.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  saved = { token: data.token, expiresAt: exp * 1000 };
  return saved.token;
}

async function request<T>(
  path: string,
  { auth = false, ...init }: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set('Content-Type', 'application/json');
  if (auth) {
    const token = await getToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }
  const response = await fetch(`${API_URL}/api${path}`, { ...init, headers });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    if (response.status === 401) clearToken();
    throw new Error(data?.message || 'The server did not respond. Please try again.');
  }
  return data as T;
}

export const api = {
  recentEvents: () =>
    request<{ events: SocialEvent[] }>('/events/recent').then((data) => data.events),

  upcomingEvents(filters: { search: string; type: string; area: string }) {
    const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
    return request<{ events: SocialEvent[] }>(`/events?${query}`).then((data) => data.events);
  },

  event: (id: string, loggedIn: boolean) =>
    request<EventDetailsData>(`/events/${encodeURIComponent(id)}`, { auth: loggedIn }),

  createEvent: (input: EventInput) =>
    request('/events', { method: 'POST', body: JSON.stringify(input), auth: true }),

  updateEvent: (id: string, input: EventInput) =>
    request<{ event: SocialEvent }>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(input),
      auth: true,
    }).then((data) => data.event),

  deleteEvent: (id: string) => request(`/events/${id}`, { method: 'DELETE', auth: true }),

  joinEvent: (id: string) => request(`/events/${id}/join`, { method: 'POST', auth: true }),

  leaveEvent: (id: string) => request(`/events/${id}/join`, { method: 'DELETE', auth: true }),

  myEvents: () =>
    request<{ events: SocialEvent[] }>('/me/events', { auth: true }).then((data) => data.events),

  joinedEvents: () =>
    request<{ events: JoinedEvent[] }>('/me/joined', { auth: true }).then((data) => data.events),

  syncProfile: () => request('/me/profile', { method: 'PATCH', auth: true }),

  stats: () => request<{ stats: Stats }>('/stats').then((data) => data.stats),
};
