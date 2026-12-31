import { EVENT_TYPES, type EventInput } from '../types/event';

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/**
 * Password rules: an uppercase letter, a lowercase letter and at least 6 characters.
 */
export function validatePassword(password: string) {
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasMinLength = password.length >= 6;
  let message: string | undefined;
  if (!hasMinLength) message = 'Password must be at least 6 characters long.';
  else if (!hasUppercase) message = 'Password must contain at least one uppercase letter (A-Z).';
  else if (!hasLowercase) message = 'Password must contain at least one lowercase letter (a-z).';
  return { hasUppercase, hasLowercase, hasMinLength, message };
}

export function validateEmail(email: string): string | undefined {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? undefined
    : 'Please enter a valid email address.';
}

export function validateName(name: string): string | undefined {
  const { length } = name.trim();
  return length >= 2 && length <= 60 ? undefined : 'Name must be between 2 and 60 characters.';
}

function isWebAddress(value: string): boolean {
  try {
    return ['http:', 'https:'].includes(new URL(value.trim()).protocol);
  } catch {
    return false;
  }
}

export function validatePhoto(url: string): string | undefined {
  return isWebAddress(url) ? undefined : 'Please enter a full photo URL that starts with https://';
}

export function validateRegistration(input: {
  name: string;
  email: string;
  photoURL: string;
  password: string;
}): FieldErrors<typeof input> {
  return clean({
    name: validateName(input.name),
    email: validateEmail(input.email),
    photoURL: validatePhoto(input.photoURL),
    password: validatePassword(input.password).message,
  });
}

export function validateEventInput(
  input: EventInput,
  now: Date = new Date()
): FieldErrors<EventInput> {
  const title = input.title.trim().length;
  const description = input.description.trim().length;
  const location = input.location.trim().length;
  const ownPhoto = /^\/images\/[\w.-]+$/.test(input.thumbnailUrl);
  return clean({
    title: title < 5 || title > 120 ? 'Title must be between 5 and 120 characters.' : undefined,
    eventType: EVENT_TYPES.includes(input.eventType) ? undefined : 'Please select an event type.',
    // An empty or broken date is never later than now, so it fails here too.
    eventDate:
      new Date(input.eventDate) > now
        ? undefined
        : 'Please choose a future date. Past dates are not allowed.',
    location:
      location < 3 || location > 120
        ? 'Please write the location, e.g. Mirpur 10, Dhaka.'
        : undefined,
    thumbnailUrl:
      ownPhoto || isWebAddress(input.thumbnailUrl)
        ? undefined
        : 'Please enter a full image URL that starts with https://',
    description:
      description < 20 || description > 3000
        ? 'Description must be between 20 and 3000 characters.'
        : undefined,
  });
}

function clean<T extends object>(errors: T): T {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as T;
}
