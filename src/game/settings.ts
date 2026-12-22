export interface Settings {
  quality: 'auto' | 'low' | 'medium' | 'high' | 'ultra';
  volume: number;
  music: boolean;
  invertPitch: boolean;
  tough: boolean;
  onlineEarth: boolean;
  labels: boolean;
  constellations: boolean;
  fov: number;
}
const KEY = 'petrel-settings', DONE = 'petrel-missions';
export const DEFAULTS: Settings = { quality: 'auto', volume: 0.7, music: true, invertPitch: false, tough: false, onlineEarth: true, labels: true, constellations: false, fov: 62 };

const read = <T>(key: string, fallback: T): T => { try { const s = localStorage.getItem(key); return s ? { ...fallback, ...JSON.parse(s) } : fallback; } catch { return fallback; } };
const write = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private window: settings last until it closes */ } };

export const loadSettings = () => read(KEY, DEFAULTS);
export const saveSettings = (s: Settings) => write(KEY, s);
export const loadDone = () => read<Record<string, true>>(DONE, {});
export const markDone = (id: string) => write(DONE, { ...loadDone(), [id]: true });
