// Kontrakan Kosong staging: who stands where per shot (old frame = real frame).
// LOCK: kontrakan KIRI-TENGAH (pintu x=-1.85, jendela nyala x=0.45, dinding depan z=3.0),
// teras z 3.0-4.25, pagar z=4.25 (gerbang x -0.55..0.75), gang warga z 5.0-7.6,
// pos ronda KANAN x 3.7-5.5. Dimas=anak1, mas muda=youngman, Pak RT=haji,
// orang pintar=preacher, emak-emak=emak1-5 (hijab beda warna).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const sm = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
/** eased travel A->B between local frames a..b; returns pos + moving flag */
const go = (lf: number, a: number, b: number, A: [number, number], B: [number, number]) => {
  const k = sm((lf - a) / (b - a));
  return {p: [A[0] + (B[0] - A[0]) * k, 0, A[1] + (B[1] - A[1]) * k] as V3, moving: lf > a && lf < b};
};
const WIN: V3 = [0.45, 1.55, 3.0];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = [];
  switch (s.name) {
    case 's1': // hook: kontrakan kosong, warga nunjuk takut, lampu MATI
      extra.push('malam');
      P.push({who: 'emak1', p: [-2.2, 0, 5.6], act: 'point', expr: 'worried', seed: 3, gaze: WIN});
      P.push({who: 'haji', p: [2.3, 0, 5.8], act: 'cross', expr: 'worried', seed: 13, gaze: WIN});
      P.push({who: 'youngman', p: [1.35, 0, 6.7], act: 'idle', expr: 'neutral', seed: 14});
      P.push({who: 'grandma', p: [-3.25, 0, 6.85], act: 'idle', expr: 'worried', seed: 31});
      P.push({who: 'sd', p: [3.0, 0, 7.25], act: 'idle', expr: 'surprised', seed: 35});
      P.push({who: 'woman', p: [0.55, 0, 7.4], act: 'idle', expr: 'worried', seed: 38});
      break;
    case 's2': // jam 12 lampu nyala sendiri
      extra.push('malam', 'lampu');
      P.push({who: 'emak2', p: [-1.6, 0, 5.5], ...seq(lf, [[0, 'idle', 'neutral'], [52, 'point', 'shock']]), seed: 4, gaze: WIN});
      P.push({who: 'man', p: [1.85, 0, 5.7], ...seq(lf, [[0, 'cross', 'neutral'], [55, 'cheer', 'shock']]), seed: 34, gaze: WIN});
      P.push({who: 'woman', p: [2.7, 0, 6.6], act: 'idle', expr: 'worried', seed: 38, gaze: WIN});
      P.push({who: 'anak3', p: [-2.75, 0, 6.65], act: 'idle', expr: 'surprised', seed: 23});
      P.push({who: 'haji', p: [-3.15, 0, 7.15], act: 'cross', expr: 'worried', seed: 13, gaze: WIN});
      break;
    case 's3': // suara masak mie dari dalam
      extra.push('malam', 'lampu', 'uap');
      P.push({who: 'shopper', p: [-1.25, 0, 5.3], act: 'think', expr: 'worried', seed: 32, gaze: WIN});
      P.push({who: 'emak3', p: [1.05, 0, 5.3], act: 'talk', expr: 'surprised', seed: 5, gaze: WIN});
      P.push({who: 'custojol', p: [2.35, 0, 6.15], act: 'cross', expr: 'worried', seed: 41, gaze: WIN});
      P.push({who: 'smp', p: [-2.45, 0, 6.4], act: 'idle', expr: 'surprised', seed: 36});
      P.push({who: 'grandma', p: [-0.2, 0, 7.2], act: 'idle', expr: 'worried', seed: 31});
      break;
    case 's4': { // warga nggak berani lewat gang, mundur
      extra.push('malam', 'lampu');
      const a = go(lf, 8, 78, [-0.85, 5.15], [-2.45, 6.45]);
      P.push({who: 'emak1', p: a.p, act: a.moving ? 'walk' : 'point', expr: 'worried', seed: 3});
      const b = go(lf, 14, 84, [1.0, 5.2], [2.55, 6.6]);
      P.push({who: 'shopper2', p: b.p, act: b.moving ? 'walk' : 'cross', expr: 'worried', seed: 37});
      P.push({who: 'grandma', p: [-3.35, 0, 7.05], act: 'slump', expr: 'worried', seed: 31});
      P.push({who: 'tukangbecak', p: [3.25, 0, 6.15], act: 'cross', expr: 'tired', seed: 24, gaze: WIN});
      P.push({who: 'sd', p: [1.75, 0, 7.5], act: 'tired', expr: 'worried', seed: 35});
      break; }
    case 's5': // emak-emak gosip penunggunya galak; gasp gap lf~77
      extra.push('malam', 'lampu');
      P.push({who: 'emak1', p: [-1.32, 0, 5.65], ...seq(lf, [[0, 'talk', 'angry'], [79, 'cheer', 'shock']]), seed: 3});
      P.push({who: 'emak2', p: [-0.6, 0, 6.6], ...seq(lf, [[0, 'talk', 'surprised'], [81, 'idle', 'shock']]), seed: 4});
      P.push({who: 'emak3', p: [0.55, 0, 6.65], ...seq(lf, [[0, 'idle', 'surprised'], [83, 'cheer', 'shock']]), seed: 5});
      P.push({who: 'emak4', p: [1.6, 0, 5.7], ...seq(lf, [[0, 'point', 'angry'], [80, 'point', 'shock']]), seed: 6, gaze: WIN});
      P.push({who: 'emak5', p: [2.5, 0, 6.65], act: 'cross', expr: 'worried', seed: 7});
      break;
    case 's6': { // Pak RT manggil orang pintar
      extra.push('malam', 'lampu', 'dukun');
      const d1 = go(lf, 0, 30, [2.9, 7.7], [1.4, 5.15]);
      const d2 = go(lf, 30, 54, [1.4, 5.15], [0.15, 5.25]);
      const d = lf < 30 ? d1 : d2;
      P.push({who: 'preacher', p: d.p, act: lf < 54 ? 'walk' : 'eureka', expr: lf < 54 ? 'neutral' : 'proud', seed: 51, gaze: WIN});
      P.push({who: 'haji', p: [-1.4, 0, 5.65], ...seq(lf, [[0, 'present', 'worried'], [52, 'point', 'worried']]), seed: 13});
      P.push({who: 'emak1', p: [2.4, 0, 5.5], act: 'idle', expr: 'worried', seed: 3});
      P.push({who: 'man', p: [3.3, 0, 6.2], act: 'cross', expr: 'neutral', seed: 34});
      P.push({who: 'anak3', p: [-2.6, 0, 6.7], act: 'idle', expr: 'surprised', seed: 23});
      break; }
    case 's7': { // anak muda nekat ngintip jendela
      extra.push('malam', 'lampu');
      const y = go(lf, 6, 72, [1.85, 6.85], [0.45, 3.9]);
      P.push({who: 'youngman', p: y.p, act: y.moving ? 'walk' : 'think', expr: y.moving ? 'worried' : 'surprised', seed: 14, gaze: WIN});
      P.push({who: 'sd', p: [-2.6, 0, 6.2], act: 'cheer', expr: 'shock', seed: 35});
      break; }
    case 's8': { // yang dia lihat bikin nangis; wah gap lf~82
      extra.push('malam', 'lampu');
      const y = go(lf, 0, 36, [0.45, 3.9], [0.35, 4.85]);
      P.push({who: 'youngman', p: y.p, ...seq(lf, [[0, 'idle', 'shock'], [38, 'slump', 'sad'], [84, 'slump', 'sad']]), seed: 14});
      P.push({who: 'emak1', p: [-1.75, 0, 5.85], ...seq(lf, [[0, 'idle', 'surprised'], [86, 'idle', 'sad']]), seed: 3});
      P.push({who: 'haji', p: [1.95, 0, 5.95], act: 'idle', expr: 'worried', seed: 13});
      P.push({who: 'grandma', p: [2.85, 0, 6.9], act: 'idle', expr: 'sad', seed: 31});
      break; }
    case 's9': // REVEAL: bukan hantu (scratch gap lf~76), tapi Dimas masak mie
      extra.push('malam', 'lampu', 'dalam');
      P.push({who: 'anak1', p: [0.28, 0, 4.68], ...seq(lf, [[0, 'present', 'sad'], [78, 'idle', 'surprised'], [104, 'wave', 'neutral'], [190, 'slump', 'sad']]), seed: 21});
      P.push({who: 'youngman', p: [-1.3, 0, 5.05], act: 'slump', expr: 'sad', seed: 14});
      P.push({who: 'emak3', p: [1.8, 0, 5.65], ...seq(lf, [[0, 'idle', 'shock'], [80, 'idle', 'sad']]), seed: 5});
      P.push({who: 'grandma', p: [2.8, 0, 6.6], act: 'idle', expr: 'sad', seed: 31});
      P.push({who: 'emak1', p: [-2.5, 0, 6.35], act: 'idle', expr: 'sad', seed: 3});
      break;
    case 's10': { // Dimas masuk jendela belakang, tidur + masak mie sisa
      extra.push('malam', 'lampu', 'dalam', 'tangga');
      const d1 = go(lf, 4, 38, [2.3, 5.25], [0.35, 4.85]);
      const d2 = go(lf, 38, 70, [0.35, 4.85], [0.28, 4.68]);
      const d = lf < 38 ? d1 : d2;
      P.push({who: 'anak1', p: d.p, ...(lf < 70 ? {act: 'walk' as const, expr: 'tired' as const} : seq(lf, [[70, 'point', 'tired'], [124, 'present', 'sad'], [174, 'slump', 'tired']])), seed: 21, gaze: WIN});
      P.push({who: 'youngwoman', p: [-2.05, 0, 6.05], act: 'idle', expr: 'sad', seed: 12});
      P.push({who: 'anak3', p: [-3.25, 0, 7.25], act: 'idle', expr: 'worried', seed: 23});
      P.push({who: 'emak5', p: [2.9, 0, 7.25], act: 'idle', expr: 'sad', seed: 7});
      break; }
    case 's11': // warga mau ngusir langsung diam; crickets gap lf~91
      extra.push('malam', 'lampu', 'dalam');
      P.push({who: 'anak1', p: [0.28, 0, 4.68], act: 'idle', expr: 'sad', seed: 21});
      P.push({who: 'emak1', p: [-1.65, 0, 5.75], ...seq(lf, [[0, 'point', 'angry'], [34, 'slump', 'sad']]), seed: 3});
      P.push({who: 'emak4', p: [-0.5, 0, 6.65], ...seq(lf, [[0, 'cheer', 'shock'], [40, 'slump', 'sad']]), seed: 6});
      P.push({who: 'haji', p: [1.45, 0, 5.85], ...seq(lf, [[0, 'present', 'angry'], [46, 'slump', 'sad']]), seed: 13});
      P.push({who: 'shopper2', p: [2.55, 0, 6.75], act: 'cross', expr: 'sad', seed: 37});
      P.push({who: 'youngman', p: [-2.65, 0, 6.7], act: 'slump', expr: 'sad', seed: 14});
      break;
    case 's12': // besoknya patungan setahun (SIANG)
      extra.push('patungan');
      P.push({who: 'anak1', p: [-1.05, 0, 6.4], ...seq(lf, [[0, 'idle', 'surprised'], [36, 'cheer', 'grin']]), seed: 21});
      P.push({who: 'haji', p: [-1.4, 0, 5.9], act: 'present', expr: 'grin', seed: 13, talk: true});
      P.push({who: 'emak1', p: [1.4, 0, 5.9], act: 'wave', expr: 'happy', seed: 3});
      P.push({who: 'emak3', p: [-1.85, 0, 7.1], act: 'cheer', expr: 'happy', seed: 5});
      P.push({who: 'youngman', p: [2.0, 0, 7.4], act: 'present', expr: 'happy', seed: 14});
      P.push({who: 'grandma', p: [-2.55, 0, 6.95], act: 'wave', expr: 'happy', seed: 31});
      P.push({who: 'sd', p: [2.45, 0, 6.95], act: 'cheer', expr: 'grin', seed: 35});
      P.push({who: 'tukangbecak', p: [3.3, 0, 6.05], act: 'idle', expr: 'happy', seed: 24});
      P.push({who: 'woman', p: [-3.4, 0, 6.0], act: 'wave', expr: 'happy', seed: 38});
      break;
    case 's13': // lampu tetap nyala, nggak ada yang takut (malam hangat)
      extra.push('malam', 'lampu', 'rame');
      P.push({who: 'anak1', p: [0.1, 0, 5.3], act: 'wave', expr: 'grin', seed: 21, gaze: 'cam'});
      P.push({who: 'emak1', p: [-1.55, 0, 5.8], act: 'wave', expr: 'happy', seed: 3});
      P.push({who: 'haji', p: [1.65, 0, 5.9], act: 'wave', expr: 'happy', seed: 13});
      P.push({who: 'youngman', p: [-2.65, 0, 6.75], act: 'cheer', expr: 'grin', seed: 14});
      P.push({who: 'emak3', p: [2.65, 0, 6.85], act: 'wave', expr: 'happy', seed: 5});
      P.push({who: 'anak3', p: [-0.85, 0, 6.85], act: 'cheer', expr: 'grin', seed: 23});
      P.push({who: 'sd', p: [0.95, 0, 7.05], act: 'wave', expr: 'happy', seed: 35});
      P.push({who: 'grandma', p: [3.4, 0, 6.15], act: 'idle', expr: 'happy', seed: 31});
      P.push({who: 'woman', p: [-3.55, 0, 6.1], act: 'wave', expr: 'happy', seed: 38});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0};
}
