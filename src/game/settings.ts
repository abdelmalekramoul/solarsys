export interface Settings {
  quality: 'auto' | 'low' | 'medium' | 'high' | 'ultra';
  /** Share of the pixels that the picture quality asks for, 0.5 to 2. */
  sharp: number;
  /** Draw fewer pixels by itself when the picture gets slow. */
  adapt: boolean;
  showFps: boolean;
  volume: number;
  music: boolean;
  invertPitch: boolean;
  tough: boolean;
  onlineEarth: boolean;
  labels: boolean;
  constellations: boolean;
  fov: number;
  /** What the autopilot does when it arrives at a world. */
  autoOrbit: 'off' | 'moving' | 'fixed';
}
const KEY = 'petrel-settings', DONE = 'petrel-missions';
export const DEFAULTS: Settings = { quality: 'auto', sharp: 1, adapt: true, showFps: false, volume: 0.7, music: true, invertPitch: false, tough: false, onlineEarth: true, labels: true, constellations: false, fov: 62, autoOrbit: 'moving' };

const read = <T>(key: string, fallback: T): T => { try { const s = localStorage.getItem(key); return s ? { ...fallback, ...JSON.parse(s) } : fallback; } catch { return fallback; } };
const write = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private window: settings last until it closes */ } };

export const loadSettings = () => read(KEY, DEFAULTS);
export const saveSettings = (s: Settings) => write(KEY, s);
/** After the game was stopped by the phone: one step less picture quality, and a line that says so. */
export function stepDown(): string {
  const s = loadSettings(), order = ['low', 'medium', 'high', 'ultra'] as const, was = s.quality === 'auto' ? 1 : order.indexOf(s.quality);
  if (was <= 0) return '';
  s.quality = order[was - 1];
  saveSettings(s);
  return `The phone stopped the game last time, so the picture quality is now ${s.quality}. You can change it in Settings.`;
}
export const loadDone = () => read<Record<string, true>>(DONE, {});
export const markDone = (id: string) => write(DONE, { ...loadDone(), [id]: true });
