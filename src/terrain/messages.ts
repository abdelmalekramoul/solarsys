/** Messages between the game and its ground-building workers. */
export interface InitWorld {
  type: 'world';
  body: number;
  id: string;
  radius: number;
  rough: number;
  craters: number;
  mapRes: number;
  assets: string;
  height?: string;
  patches: string[];
  live: boolean;
  /** Only one worker needs to prepare the whole-globe slope map. */
  slopes: boolean;
  slopeStep: number;
}
export interface BuildTile { type: 'tile'; id: number; body: number; face: number; level: number; x: number; y: number }
export interface PaintTile { type: 'paint'; id: number; body: number; face: number; level: number; x: number; y: number }
export interface DropWorld { type: 'drop'; body: number }
export type ToWorker = InitWorld | BuildTile | PaintTile | DropWorld;

export interface TileData {
  type: 'tile';
  id: number;
  /** Centre of the tile in body axes, metres. */
  center: [number, number, number];
  bound: number;
  positions: Float32Array;
  morph: Float32Array;
  /** Half floats: slope east, slope north, height (Earth) or fresh-crater glow, unused. */
  shade: Uint16Array;
  heights: Float32Array;
  min: number;
  max: number;
  /** True when live heights were wanted but could not be fetched. */
  partial: boolean;
}
export interface SlopeData { type: 'slopes'; body: number; w: number; h: number; data: Uint8Array; min: number; max: number }
export interface PaintData { type: 'paint'; id: number; size: number; data: Uint8Array | null; offline: boolean }
export interface WorkerError { type: 'error'; message: string; id?: number }
export type FromWorker = TileData | SlopeData | PaintData | WorkerError;
