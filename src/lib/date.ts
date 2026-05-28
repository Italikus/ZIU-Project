import type { Status } from '../types/task';

/** Parse a `yyyy-mm-dd` (or full ISO) string into a local-midnight Date, avoiding timezone shifts. */
function toLocalDate(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Return a `yyyy-mm-dd` string offset from today by `days`. */
export function isoDaysFromToday(days: number): string {
  const d = startOfToday();
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function isToday(iso: string): boolean {
  return toLocalDate(iso).getTime() === startOfToday().getTime();
}

export function isUpcoming(iso: string): boolean {
  return toLocalDate(iso).getTime() > startOfToday().getTime();
}

/** Overdue = due before today and not completed. */
export function isOverdue(iso: string, status: Status): boolean {
  return status !== 'completed' && toLocalDate(iso).getTime() < startOfToday().getTime();
}

/** e.g. "Jan 28, 2026" */
export function formatDate(iso: string): string {
  return toLocalDate(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** e.g. "Jan 28" */
export function formatShort(iso: string): string {
  return toLocalDate(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
