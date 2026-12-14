// Ojol Nenek light: night gang (golden sky + blue-night MOOD 0.78, readable),
// day for pos ronda besoknya (s9-s10), warm flashback (s11, MOOD 0.22),
// warm night montage + ending (s12-s13). Premium Light FULL (REMOTION_LOOK=full).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden'], [31.4, 'day'], [39.08, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** mood k: 0 warm day, 1 blue night (engine Lights/Post/FX). f = old frame = real*30. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 31.4) return 0.78;
  if (t < 39.08) return 0;
  if (t < 41.54) return 0.22;
  if (t < 49.98) return 0.68;
  return 0.5;
};
/** Sunpeb caption style (engine Video.tsx): word-by-word UPPERCASE yellow, no punctuation */
export const CAPTION = 'sunpeb';
