import { SIGHTS } from './astro/deep.ts';
import { render } from 'preact';
import { Game } from './game/game.ts';
import { MISSIONS } from './game/missions.ts';
import { App } from './ui/App.tsx';

const ui = document.getElementById('ui')!;
const stop = (title: string, text: string) => render(<div class="title pause"><header><h1>{title}</h1><p>{text}</p></header></div>, ui);

try {
  const g = new Game(document.getElementById('view') as HTMLCanvasElement, document.getElementById('marks') as HTMLCanvasElement);
  let hidden = false;
  render(<App g={g} />, ui);
  const loop = (t: number) => { requestAnimationFrame(loop); if (!hidden) g.frame(t); };
  requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; g.sound.suspend(hidden); if (hidden && g.screen === 'flight' && g.loading >= 1 && !g.pilot.on) g.go('pause'); });
  document.getElementById('view')!.addEventListener('webglcontextlost', () => stop('The graphics card stopped', 'Reload the page to continue. If this happens often, choose a lower picture quality in the settings.'));
  // for testing from the console
  Object.assign(window, { game: g, missions: MISSIONS, sights: SIGHTS });
} catch (e) {
  console.error(e);
  stop('This browser cannot show the game', 'It needs WebGL 2. Update your browser, or turn on hardware acceleration in its settings.');
}
