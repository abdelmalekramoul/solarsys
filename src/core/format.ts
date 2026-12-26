import { AU, C } from './constants.ts';

const LIGHT_YEAR = 9.4607304725808e15;

const n = (v: number, digits = 0) => v.toLocaleString('en', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function distance(m: number): string {
  const a = Math.abs(m);
  if (!Number.isFinite(m)) return 'open';
  if (a < 1000) return `${n(m, a < 10 ? 1 : 0)} m`;
  if (a < 1e5) return `${n(m / 1000, 1)} km`;
  if (a < 1e9) return `${n(m / 1000)} km`;
  if (a < 0.1 * AU) return `${n(m / 1e9, 2)} million km`;
  if (a < 1000 * AU) return `${n(m / AU, 2)} AU`;
  if (a < 0.1 * LIGHT_YEAR) return `${n(m / AU)} AU`;
  return `${n(m / LIGHT_YEAR, 2)} light-years`;
}

export function speed(v: number): string {
  const a = Math.abs(v);
  if (a < 1000) return `${n(v, a < 20 ? 1 : 0)} m/s`;
  if (a < 0.01 * C) return `${n(v / 1000, a < 1e5 ? 2 : 0)} km/s`;
  if (a >= 1e6 * C) return `${n(v / C / 1e6, 2)} million c`;
  return `${n(v / C, a < C ? 3 : a < 1e4 * C ? 2 : 0)} c`;
}

export function duration(s: number): string {
  if (!Number.isFinite(s)) return 'never';
  s = Math.max(0, Math.round(s));
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
  if (s < 172800) return `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, '0')} min`;
  if (s < 800 * 86400) return `${n(s / 86400, 1)} days`;
  return `${n(s / 31557600, 1)} years`;
}

export const latLon = (lat: number, lon: number) =>
  `${Math.abs(lat).toFixed(2)}°${lat < 0 ? 'S' : 'N'} ${Math.abs(lon).toFixed(2)}°${lon < 0 ? 'W' : 'E'}`;
