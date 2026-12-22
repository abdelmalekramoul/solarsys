import { J2000 } from './constants.ts';

/** Simulation time is kept as seconds since J2000 (1 Jan 2000, 12:00). */
export const jdFromDate = (d: Date) => d.getTime() / 86400000 + 2440587.5;
export const secondsFromDate = (d: Date) => (jdFromDate(d) - J2000) * 86400;
export const dateFromSeconds = (t: number) => new Date((t / 86400 + J2000 - 2440587.5) * 86400000);

export function formatDate(t: number): string {
  const d = dateFromSeconds(t);
  return Number.isNaN(d.getTime()) ? 'beyond the calendar' : d.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
}
