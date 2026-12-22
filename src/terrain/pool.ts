import type { FromWorker, InitWorld, PaintData, SlopeData, TileData, ToWorker } from './messages.ts';

type Job = { msg: ToWorker & { id: number }; priority: number; done: (d: TileData | PaintData | null) => void };

/** Shares the ground-building work between background threads, most urgent tile first. */
export class WorkerPool {
  private workers: { w: Worker; busy: number }[] = [];
  private queue = new Map<number, Job>();
  private running = new Map<number, { job: Job; worker: number }>();
  private nextId = 1;
  onSlopes: (d: SlopeData) => void = () => {};
  onError: (m: string) => void = () => {};

  constructor(url: string, count = Math.max(2, Math.min(5, (navigator.hardwareConcurrency || 4) - 1))) {
    for (let i = 0; i < count; i++) {
      const w = new Worker(url);
      const slot = { w, busy: 0 };
      w.onmessage = (e: MessageEvent<FromWorker>) => this.receive(e.data, slot);
      w.onerror = e => this.onError(e.message);
      this.workers.push(slot);
    }
  }

  addWorld(m: Omit<InitWorld, 'type' | 'slopes'>) {
    this.workers.forEach((s, i) => s.w.postMessage({ ...m, type: 'world', slopes: i === 0 } satisfies ToWorker));
  }
  dropWorld(body: number) { for (const s of this.workers) s.w.postMessage({ type: 'drop', body } satisfies ToWorker); }

  request(type: 'tile' | 'paint', body: number, face: number, level: number, x: number, y: number, priority: number, done: Job['done']): number {
    const id = this.nextId++;
    this.queue.set(id, { msg: { type, id, body, face, level, x, y }, priority, done });
    return id;
  }
  setPriority(id: number, p: number) { const j = this.queue.get(id); if (j) j.priority = p; }
  /** Forgets a job that has not started yet. Returns false if it is already being worked on. */
  cancel(id: number) { return this.queue.delete(id); }
  get waiting() { return this.queue.size + this.running.size; }

  /** Hands out work. Called once per frame. */
  pump() {
    if (!this.queue.size) return;
    let free = 0;
    for (const s of this.workers) free += Math.max(0, 3 - s.busy);
    if (!free) return;
    const next = [...this.queue.values()].sort((a, b) => a.priority - b.priority).slice(0, free);
    for (const job of next) {
      const s = this.workers.reduce((a, b) => (b.busy < a.busy ? b : a));
      s.busy++;
      this.queue.delete(job.msg.id);
      this.running.set(job.msg.id, { job, worker: this.workers.indexOf(s) });
      s.w.postMessage(job.msg);
    }
  }

  private receive(d: FromWorker, slot: { busy: number }) {
    if (d.type === 'slopes') return this.onSlopes(d);
    if (d.type === 'error') this.onError(d.message);
    const r = d.id !== undefined ? this.running.get(d.id) : undefined;
    if (!r) return;
    this.running.delete(d.id!);
    slot.busy--;
    r.job.done(d.type === 'error' ? null : d);
  }
}
