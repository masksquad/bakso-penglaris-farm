// Kontrakan Kosong light: night gang (golden sky + blue-night MOOD 0.78, readable),
// day for patungan (s12, besoknya), warm night ending (s13, MOOD 0.42).
// Premium Light FULL (REMOTION_LOOK=full).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden'], [46.96, 'day'], [50.82, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** mood k: 0 warm day, 1 blue night (engine Lights/Post/FX). f = old frame = real*30. */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 46.96) return 0.78;
  if (t < 50.82) return 0;
  return 0.42;
};
/** Sunpeb caption style (engine Video.tsx): word-by-word UPPERCASE yellow, no punctuation */
export const CAPTION = 'sunpeb';
