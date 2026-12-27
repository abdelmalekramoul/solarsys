/** Actions and the physical keys that trigger them. Names are positions on a US keyboard, so W/A/S/D works as Z/Q/S/D on a French one. */
export const KEYS = {
  faster: 'KeyW', slower: 'KeyS', yawLeft: 'KeyA', yawRight: 'KeyD', rollLeft: 'KeyQ', rollRight: 'KeyE',
  noseUp: 'ArrowDown', noseDown: 'ArrowUp', turnLeft: 'ArrowLeft', turnRight: 'ArrowRight',
  up: 'Space', down: 'KeyC', slideLeft: 'KeyZ', slideRight: 'KeyR', boost: 'ShiftLeft', cut: 'KeyX',
  hover: 'KeyH', cruise: 'KeyJ', gear: 'KeyG', land: 'KeyL', autopilot: 'KeyP', hold: 'KeyF', view: 'KeyV', map: 'KeyM', next: 'KeyT',
  engine1: 'Digit1', engine2: 'Digit2', engine3: 'Digit3', engine4: 'Digit4', engine5: 'Digit5', engine6: 'Digit6',
  scope: 'KeyB', infrared: 'KeyI', orbit: 'KeyO', pauseTime: 'KeyK', warpUp: 'Period', warpDown: 'Comma', help: 'F1',
} as const;
export type Action = keyof typeof KEYS;

/** What is printed on this keyboard's keys. */
export const labels = new Map<string, string>([['Space', 'Space'], ['ShiftLeft', 'Shift'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowLeft', '←'], ['ArrowRight', '→'], ['Period', '.'], ['Comma', ','], ['F1', 'F1'], ...[1, 2, 3, 4, 5, 6].map(n => [`Digit${n}`, String(n)] as [string, string])]);
export async function readLayout() {
  const kb = (navigator as { keyboard?: { getLayoutMap(): Promise<Map<string, string>> } }).keyboard;
  try { const m = await kb?.getLayoutMap(); m?.forEach((v, k) => { if (/^(Key|Period|Comma)/.test(k)) labels.set(k, v.toUpperCase()); }); } catch { /* the browser keeps it private: show US names */ }
}
export const label = (a: Action) => labels.get(KEYS[a]) ?? KEYS[a].replace('Key', '');

export class Input {
  private down = new Set<string>();
  /** On-screen stick and buttons add to these. */
  readonly touch = { pitch: 0, yaw: 0, up: 0, faster: 0, boost: false };
  /** Movement since the last picture, where the mouse is, and a click that has not been used yet. */
  readonly look: { x: number; y: number; zoom: number; dragging: boolean; at: { x: number; y: number }; tap: { x: number; y: number } | null } = { x: 0, y: 0, zoom: 0, dragging: false, at: { x: 0, y: 0 }, tap: null };
  private travelled = 0;
  onAction: (a: Action | 'levelUp' | 'levelDown' | 'menu' | `level${number}`) => void = () => {};
  enabled = false;
  private pads: Gamepad[] = [];
  private pressed = new Set<number>();

  constructor(canvas: HTMLElement) {
    const typing = (e: Event) => e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement;
    addEventListener('keydown', e => {
      if (typing(e)) return;
      if (e.code === 'Escape') { this.onAction('menu'); return; }
      if (!this.enabled) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const code = e.code === 'ShiftRight' ? 'ShiftLeft' : e.code;
      // plus and minus live in different places on different keyboards: accept the sign, the number pad and the usual keys
      if (e.key === '+' || code === 'NumpadAdd' || (code === 'Equal' && e.key !== '-')) { this.onAction('levelUp'); e.preventDefault(); return; }
      if (e.key === '-' || code === 'NumpadSubtract' || code === 'Minus') { this.onAction('levelDown'); e.preventDefault(); return; }
      const a = (Object.keys(KEYS) as Action[]).find(k => KEYS[k] === code);
      if (!a) return;
      e.preventDefault();
      if (!e.repeat || a === 'warpUp' || a === 'warpDown') { this.down.add(code); this.onAction(a); }
    });
    addEventListener('keyup', e => this.down.delete(e.code === 'ShiftRight' ? 'ShiftLeft' : e.code));
    addEventListener('blur', () => this.clear());
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    canvas.addEventListener('pointerdown', e => { this.look.dragging = true; this.travelled = 0; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointerup', e => { if (this.look.dragging && this.travelled < 6) this.look.tap = { x: e.clientX, y: e.clientY }; this.look.dragging = false; });
    canvas.addEventListener('pointercancel', () => { this.look.dragging = false; });
    canvas.addEventListener('pointermove', e => { this.look.at.x = e.clientX; this.look.at.y = e.clientY; if (this.look.dragging) { this.look.x += e.movementX; this.look.y += e.movementY; this.travelled += Math.abs(e.movementX) + Math.abs(e.movementY); } });
    canvas.addEventListener('wheel', e => { e.preventDefault(); this.look.zoom += Math.sign(e.deltaY); }, { passive: false });
  }
  clear() { this.down.clear(); }
  held(a: Action) { return this.enabled && this.down.has(KEYS[a]); }
  axis(minus: Action, plus: Action) { return (this.held(plus) ? 1 : 0) - (this.held(minus) ? 1 : 0); }

  /** Game controller, standard layout. */
  pad(): { x: number; y: number; rx: number; ry: number; lt: number; rt: number; lb: boolean; rb: boolean; b: (n: number) => boolean } | null {
    this.pads = navigator.getGamepads ? navigator.getGamepads().filter((p): p is Gamepad => !!p && p.mapping === 'standard') : [];
    const p = this.pads[0];
    if (!p || !this.enabled) return null;
    const dz = (v: number) => (Math.abs(v) < 0.12 ? 0 : (v - Math.sign(v) * 0.12) / 0.88);
    const map: [number, Action | 'levelUp' | 'levelDown' | 'menu'][] = [[0, 'autopilot'], [1, 'cut'], [2, 'hover'], [3, 'cruise'], [8, 'map'], [9, 'menu'], [10, 'gear'], [11, 'view'], [12, 'levelUp'], [13, 'levelDown'], [14, 'land'], [15, 'next']];
    for (const [n, a] of map) { const on = p.buttons[n]?.pressed; if (on && !this.pressed.has(n)) { this.pressed.add(n); this.onAction(a); } else if (!on) this.pressed.delete(n); }
    return { x: dz(p.axes[0]), y: dz(p.axes[1]), rx: dz(p.axes[2]), ry: dz(p.axes[3]), lt: p.buttons[6].value, rt: p.buttons[7].value, lb: p.buttons[4].pressed, rb: p.buttons[5].pressed, b: n => p.buttons[n].pressed };
  }
}
