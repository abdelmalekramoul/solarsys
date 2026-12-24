/** True on phones and tablets: the game is flown with thumbs, on a small screen, with little memory. */
export const TOUCH = typeof matchMedia === 'function' && (location.hostname === 'appassets.androidplatform.net' || matchMedia('(pointer: coarse)').matches);
/** Whole gigabytes of memory, as far as the browser tells. */
export const MEMORY = (typeof navigator !== 'undefined' && (navigator as { deviceMemory?: number }).deviceMemory) || 4;
