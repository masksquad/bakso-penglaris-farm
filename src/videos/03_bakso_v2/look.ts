// ep10 light story: day, golden for antre-pagi-malam (s2), Jumat flashback (s9), ending (s13).
// Premium Light FULL (REMOTION_LOOK=full) per Sunpeb 2026-12-12 — no Lite comparison.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [3.88, 'golden'], [7.94, 'day'], [36.88, 'golden'], [42.7, 'day'], [57.46, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
/** Sunpeb caption style (engine Video.tsx): word-by-word UPPERCASE yellow, no punctuation */
export const CAPTION = 'sunpeb';
