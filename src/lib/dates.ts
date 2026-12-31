// Events happen in Bangladesh, so every date is shown and saved in Dhaka time.
const TIME_ZONE = 'Asia/Dhaka';

export function formatEventDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: TIME_ZONE,
  });
}

// The value a date input needs: YYYY-MM-DD.
export function toDateInput(date: Date): string {
  return date.toLocaleDateString('en-CA', { timeZone: TIME_ZONE });
}

export function tomorrow(): string {
  return toDateInput(new Date(Date.now() + 24 * 60 * 60 * 1000));
}

// Events start at 9 AM Dhaka time.
export function fromDateInput(value: string): string {
  const date = new Date(`${value}T09:00:00+06:00`);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}
