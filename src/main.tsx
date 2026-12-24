import { render } from 'preact';
import { TOUCH } from './core/device.ts';
import { Game } from './game/game.ts';
import { stepDown } from './game/settings.ts';
import { MISSIONS } from './game/missions.ts';
import { App } from './ui/App.tsx';

const ui = document.getElementById('ui')!;
document.documentElement.classList.toggle('touch', TOUCH);
if (TOUCH) {
  // a slow press is a long press to the phone, which then sends no click: send it when the finger leaves the button
  let held: Element | null = null;
  const button = (e: Event) => (e.target as Element).closest?.('button, label') ?? null;
  document.addEventListener('contextmenu', e => { e.preventDefault(); held = button(e); });
  document.addEventListener('pointerup', e => { if (held && held === button(e)) (held as HTMLElement).click(); held = null; });
  document.addEventListener('pointercancel', () => { held = null; });
}
const stop = (title: string, text: string) => render(<div class="title pause"><header><h1>{title}</h1><p>{text}</p></header><nav><button class="main" onClick={() => location.reload()}>Start again</button></nav></div>, ui);

try {
  // the Android app adds this mark when the phone had to stop the game
  const tired = location.hash === '#tired';
  if (tired) history.replaceState(null, '', location.pathname);
  const notice = tired ? stepDown() : '';
  const g = new Game(document.getElementById('view') as HTMLCanvasElement, document.getElementById('marks') as HTMLCanvasElement);
  g.notice = notice;
  let hidden = false;
  render(<App g={g} />, ui);
  const loop = (t: number) => { requestAnimationFrame(loop); if (!hidden) g.frame(t); };
  requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; g.sound.suspend(hidden); if (hidden && g.screen === 'flight' && g.loading >= 1 && !g.pilot.on) g.go('pause'); });
  document.getElementById('view')!.addEventListener('webglcontextlost', () => stop('The graphics card stopped', 'Start again to continue. If this happens often, choose a lower picture quality in the settings.'));
  // the back button of a phone; false means that there is nothing left to close
  const goBack = () => {
    if (g.screen === 'title') return false;
    if (g.screen === 'lost' || g.screen === 'won') g.toTitle();
    else if (g.screen === 'flight' && g.panel) { g.panel = null; g.refresh(); }
    else if (g.screen === 'flight' && g.view === 'scope') g.useScope(false);
    else g.act('menu');
    return true;
  };
  // `game` and `missions` are for testing from the console
  Object.assign(window, { game: g, missions: MISSIONS, goBack });
} catch (e) {
  console.error(e);
  stop('This browser cannot show the game', 'It needs WebGL 2. Update your browser, or turn on hardware acceleration in its settings.');
}
