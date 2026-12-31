export const EVENT_TYPES = [
  'Donation',
  'Cleanup',
  'Plantation',
  'Winter Relief',
  'Food Drive',
  'Health Camp',
  'Education',
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

export interface EventInput {
  title: string;
  description: string;
  eventType: EventType;
  thumbnailUrl: string;
  location: string;
  eventDate: string; // ISO date string
}

export interface SocialEvent extends EventInput {
  _id: string;
  creatorName: string;
  creatorPhoto: string;
  participantCount: number;
}

export interface Participant {
  _id: string;
  userName: string;
  userPhoto: string;
}

export interface EventDetailsData {
  event: SocialEvent & { participants: Participant[] };
  hasJoined: boolean;
  isOwner: boolean;
}

export interface JoinedEvent extends SocialEvent {
  joinedAt: string;
}

export interface Stats {
  upcomingEvents: number;
  volunteers: number;
  areas: number;
  organizers: number;
}
