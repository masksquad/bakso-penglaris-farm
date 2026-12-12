// v2 KIT GABUNGAN staging: cast library diperluas (grandma/shopper/man/woman/kid/sd/smp)
// + extra flags jumat/malu untuk legacy dressing. Basis ep10 staging: who stands where per shot (old frame = real frame, identity warp).
// LOCK: warung baik KIRI x<0, warung julid KANAN x>0; gosip flows kanan->kiri,
// reveal/kebaikan kiri->kanan. Paths eased (smoothstep), walk act while moving.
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

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = [];
  const pakBakso = (act: PersonP['act'], expr: PersonP['expr'], p: V3 = [-2.45, 0, 4.32]): PersonP =>
    ({who: 'pakbakso', p, act, expr, seed: 1});
  const pakJulid = (act: PersonP['act'], expr: PersonP['expr'], p: V3 = [2.55, 0, 4.32]): PersonP =>
    ({who: 'pakjulid', p, act, expr, seed: 2});
  switch (s.name) {
    case 's1': // hook: kiri antre rame, kanan sepi
      P.push({...pakBakso('present', 'grin'), gaze: 'cam'});
      P.push({who: 'custojol', p: [-1.25, 0, 5.15], act: 'wave', expr: 'happy', seed: 11});
      P.push({who: 'youngwoman', p: [-0.8, 0, 6.0], act: 'idle', expr: 'happy', seed: 12});
      P.push({who: 'youngman', p: [-0.3, 0, 6.9], act: 'cross', expr: 'smug', seed: 14});
      P.push({who: 'haji', p: [-3.3, 0, 6.95], act: 'idle', expr: 'happy', sit: true, seed: 13});
      P.push(pakJulid('cross', 'tired'));
      P.push({who: 'grandma', p: [-3.95, 0, 7.3], act: 'idle', expr: 'happy', seed: 31});
      P.push({who: 'shopper', p: [-3.55, 0, 8.5], act: 'wave', expr: 'grin', seed: 32});
      P.push({who: 'kid', p: [4.45, 0, 8.3], act: 'idle', expr: 'neutral', seed: 33});
      break;
    case 's2': { // antrean pagi sampai malam (golden)
      P.push({...pakBakso('present', 'happy'), talk: true});
      const a = go(lf, 6, 72, [0.35, 7.9], [-0.55, 5.3]);
      P.push({who: 'custojol', p: a.p, act: a.moving ? 'walk' : 'wave', expr: 'happy', seed: 11});
      const b = go(lf, 45, 105, [1.35, 8.5], [-0.05, 6.35]);
      P.push({who: 'youngwoman', p: b.p, act: b.moving ? 'walk' : 'idle', expr: 'happy', seed: 12});
      P.push({who: 'youngman', p: [-1.55, 0, 7.5], act: 'cheer', expr: 'grin', seed: 14, gaze: 'cam'});
      P.push({who: 'emak3', p: [1.95, 0, 8.6], act: 'talk', expr: 'happy', seed: 5});
      P.push({who: 'haji', p: [-3.3, 0, 6.95], act: 'idle', expr: 'happy', sit: true, seed: 13});
      P.push({who: 'grandma', p: [-4.35, 0, 7.6], act: 'cheer', expr: 'grin', seed: 31});
      P.push({who: 'man', p: [3.9, 0, 8.55], act: 'idle', expr: 'happy', seed: 34});
      break; }
    case 's3': // sebelah sepi, bisik-bisik
      P.push(pakBakso('idle', 'happy'));
      P.push({who: 'custojol', p: [-1.25, 0, 5.15], act: 'idle', expr: 'happy', seed: 11});
      P.push({who: 'pakjulid', p: [1.15, 0, 5.35], ...seq(lf, [[0, 'idle', 'smirk'], [80, 'talk', 'smug']]), seed: 2});
      P.push({who: 'emak1', p: [2.5, 0, 7.15], ...seq(lf, [[0, 'idle', 'neutral'], [100, 'idle', 'surprised']]), seed: 3});
      P.push({who: 'emak4', p: [2.95, 0, 7.3], ...seq(lf, [[0, 'idle', 'neutral'], [125, 'talk', 'worried']]), seed: 6});
      break;
    case 's4': // itu mah pakai penglaris; gosip gap lf~130 gasp freeze
      P.push(pakBakso('idle', 'happy'));
      P.push({who: 'pakjulid', p: [1.15, 0, 5.35], ...seq(lf, [[0, 'point', 'angry'], [132, 'cheer', 'shock']]), seed: 2});
      P.push({who: 'emak1', p: [1.95, 0, 5.55], ...seq(lf, [[0, 'talk', 'angry'], [134, 'cheer', 'shock']]), seed: 3});
      P.push({who: 'emak2', p: [2.75, 0, 7.15], ...seq(lf, [[0, 'talk', 'surprised'], [136, 'point', 'shock']]), seed: 4});
      P.push({who: 'emak3', p: [0.35, 0, 6.5], ...seq(lf, [[0, 'talk', 'worried'], [132, 'idle', 'shock']]), seed: 5});
      break;
    case 's5': // gosip nyebar, meludah di kuah: emak chain
      P.push(pakBakso('idle', 'smirk'));
      P.push({who: 'emak1', p: [-0.35, 0, 6.6], act: 'talk', expr: 'angry', seed: 3});
      P.push({who: 'emak2', p: [0.5, 0, 6.9], ...seq(lf, [[0, 'idle', 'surprised'], [36, 'talk', 'surprised']]), seed: 4});
      P.push({who: 'emak3', p: [1.35, 0, 7.15], ...seq(lf, [[0, 'idle', 'neutral'], [63, 'talk', 'shock']]), seed: 5});
      P.push({who: 'emak4', p: [2.2, 0, 6.95], ...seq(lf, [[0, 'idle', 'neutral'], [90, 'cheer', 'shock']]), seed: 6});
      P.push({who: 'emak5', p: [2.85, 0, 7.15], act: 'idle', expr: 'worried', seed: 7});
      P.push(pakJulid('cross', 'grin'));
      break;
    case 's6': // celana dalam; geruduk gap lf~84
      extra.push('celana');
      P.push(pakBakso('idle', 'neutral'));
      P.push({who: 'emak4', p: [1.6, 0, 7.15], act: 'point', expr: 'angry', seed: 6});
      P.push({who: 'emak1', p: [0.45, 0, 6.95], act: 'point', expr: 'surprised', seed: 3});
      P.push({who: 'emak5', p: [2.15, 0, 6.9], act: 'point', expr: 'angry', seed: 7});
      P.push({who: 'emak2', p: [-0.4, 0, 7.25], act: 'cheer', expr: 'shock', seed: 4});
      P.push({who: 'pakjulid', p: [2.95, 0, 7.15], ...seq(lf, [[0, 'idle', 'grin'], [42, 'present', 'smug']]), seed: 2});
      break;
    case 's7': { // GERUDUK warung kiri
      P.push({...pakBakso('idle', 'neutral'), ...seq(lf, [[0, 'idle', 'neutral'], [96, 'idle', 'happy']])});
      const crowd: [PersonP['who'], [number, number], [number, number], number, PersonP['act'], PersonP['expr'], number][] = [
        ['emak1', [1.8, 7.6], [-0.45, 5.6], 3, 'point', 'angry', 3],
        ['emak4', [2.6, 8.0], [0.35, 6.6], 6, 'point', 'angry', 6],
        ['emak2', [0.9, 8.4], [-3.6, 7.9], 0, 'point', 'angry', 4],
        ['emak3', [3.1, 8.6], [1.15, 7.3], 10, 'cheer', 'shock', 5],
        ['youngman', [-0.9, 9.0], [-3.45, 6.95], 34, 'point', 'angry', 14],
      ];
      for (const [who, A, Bp, dly, act, expr, seed] of crowd) {
        const g = go(lf, dly, dly + 57, A, Bp);
        P.push({who, p: g.p, act: g.moving ? 'walk' : act, expr, seed, pace: 1.35});
      }
      const j = go(lf, 15, 72, [4.3, 8.95], [1.55, 7.45]);
      P.push({who: 'pakjulid', p: j.p, act: j.moving ? 'walk' : 'cross', expr: 'grin', seed: 2});
      break; }
    case 's8': // senyum, buka buku catatan (reveal gap lf~113)
      P.push({who: 'pakbakso', p: [-2.2, 0, 5.55], ...seq(lf, [[0, 'idle', 'happy'], [36, 'present', 'happy']]), seed: 1});
      P.push({who: 'emak1', p: [-0.55, 0, 5.9], ...seq(lf, [[0, 'cross', 'angry'], [135, 'idle', 'surprised']]), seed: 3});
      P.push({who: 'emak4', p: [0.35, 0, 6.5], ...seq(lf, [[0, 'idle', 'angry'], [135, 'idle', 'shock']]), seed: 6});
      break;
    case 's9': { // PEAK Jumat: 100 porsi gratis anak yatim + tukang becak
      extra.push('jumat');
      P.push({...pakBakso('present', 'grin', [-2.2, 0, 5.55]), talk: true});
      P.push({who: 'anak1', p: [-1.35, 0, 6.95], act: 'cheer', expr: 'grin', seed: 21});
      const a2 = go(lf, 9, 60, [0.7, 7.9], [-0.55, 6.05]);
      P.push({who: 'anak2', p: a2.p, act: a2.moving ? 'walk' : 'idle', expr: 'grin', seed: 22});
      const a3 = go(lf, 18, 72, [1.3, 8.5], [0.05, 6.8]);
      P.push({who: 'anak3', p: a3.p, act: a3.moving ? 'walk' : 'wave', expr: 'happy', seed: 23});
      P.push({who: 'tukangbecak', p: [2.6, 0, 7.15], ...seq(lf, [[0, 'idle', 'happy'], [78, 'present', 'grin']]), seed: 24});
      P.push({who: 'emak3', p: [1.55, 0, 7.15], act: 'wave', expr: 'happy', seed: 5});
      P.push({who: 'sd', p: [-2.75, 0, 7.85], act: 'cheer', expr: 'grin', seed: 35});
      P.push({who: 'smp', p: [3.25, 0, 7.9], act: 'wave', expr: 'happy', seed: 36});
      P.push({who: 'grandma', p: [-4.2, 0, 8.2], act: 'idle', expr: 'happy', seed: 31});
      break; }
    case 's10': { // penglarisnya cuma itu; perut kenyang balik + ngajak teman
      P.push({...pakBakso('present', 'happy', [-2.2, 0, 5.55]), talk: true});
      P.push({who: 'custojol', p: [-1.25, 0, 5.15], act: 'wave', expr: 'happy', seed: 11});
      const m = go(lf, 84, 138, [1.1, 8.3], [-0.35, 6.4]);
      P.push({who: 'youngman', p: m.p, act: m.moving ? 'walk' : 'cheer', expr: 'grin', seed: 14});
      const w = go(lf, 93, 147, [1.9, 8.8], [0.55, 7.2]);
      P.push({who: 'youngwoman', p: w.p, act: w.moving ? 'walk' : 'idle', expr: 'happy', seed: 12});
      P.push({who: 'emak1', p: [1.5, 0, 7.15], act: 'slump', expr: 'sad', seed: 3});
      P.push(pakJulid('idle', 'worried'));
      P.push({who: 'shopper', p: [-3.9, 0, 8.3], act: 'wave', expr: 'happy', seed: 32});
      break; }
    case 's11': // emak-emak langsung diam; malu gap lf~68
      P.push(pakBakso('idle', 'happy'));
      P.push({who: 'emak1', p: [-0.55, 0, 6.25], ...seq(lf, [[0, 'idle', 'surprised'], [35, 'slump', 'sad']]), seed: 3});
      P.push({who: 'emak4', p: [0.3, 0, 6.6], ...seq(lf, [[0, 'cheer', 'shock'], [39, 'slump', 'sad']]), seed: 6});
      P.push({who: 'emak2', p: [-1.35, 0, 7.15], ...seq(lf, [[0, 'point', 'angry'], [44, 'slump', 'sad']]), seed: 4});
      P.push({who: 'emak3', p: [0.65, 0, 6.3], ...seq(lf, [[0, 'idle', 'shock'], [48, 'slump', 'sad']]), seed: 5});
      P.push({who: 'pakjulid', p: [2.2, 0, 7.15], ...seq(lf, [[0, 'idle', 'worried'], [68, 'idle', 'shock']]), seed: 2});
      break;
    case 's12': // paling malu pemilik sebelah
      extra.push('malu');
      P.push(pakBakso('idle', 'happy'));
      P.push({who: 'pakjulid', p: [0.55, 0, 5.6], ...seq(lf, [[0, 'slump', 'sad'], [66, 'slump', 'sad']]), sweat: lf > 60, seed: 2});
      P.push({who: 'emak1', p: [0.1, 0, 6.6], ...seq(lf, [[0, 'idle', 'angry'], [30, 'point', 'angry']]), seed: 3});
      P.push({who: 'emak4', p: [2.8, 0, 7.15], act: 'point', expr: 'angry', seed: 6});
      P.push({who: 'emak5', p: [-0.7, 0, 7.15], act: 'cross', expr: 'neutral', seed: 7});
      break;
    case 's13': // dua warung sama-sama rame, ikut sedekah
      extra.push('rightrame');
      P.push({...pakBakso('wave', 'grin'), gaze: 'cam'});
      P.push({who: 'pakjulid', p: [2.55, 0, 4.32], ...seq(lf, [[0, 'idle', 'happy'], [15, 'present', 'grin']]), seed: 2});
      P.push({who: 'custojol', p: [-1.25, 0, 5.15], act: 'idle', expr: 'happy', seed: 11});
      P.push({who: 'youngwoman', p: [-0.6, 0, 6.2], act: 'wave', expr: 'happy', seed: 12});
      P.push({who: 'youngman', p: [1.3, 0, 5.35], act: 'cheer', expr: 'grin', seed: 14});
      P.push({who: 'emak1', p: [0.95, 0, 7.35], act: 'wave', expr: 'grin', seed: 3});
      P.push({who: 'anak1', p: [-1.75, 0, 7.15], act: 'cheer', expr: 'grin', seed: 21});
      P.push({who: 'tukangbecak', p: [2.95, 0, 7.15], act: 'idle', expr: 'grin', seed: 24});
      P.push({who: 'emak3', p: [0.35, 0, 7.3], act: 'idle', expr: 'happy', seed: 5});
      P.push({who: 'grandma', p: [-3.95, 0, 7.75], act: 'wave', expr: 'grin', seed: 31});
      P.push({who: 'shopper2', p: [3.85, 0, 6.15], act: 'cheer', expr: 'grin', seed: 37});
      P.push({who: 'woman', p: [-3.95, 0, 6.15], act: 'idle', expr: 'happy', seed: 38});
      P.push({who: 'sd', p: [1.65, 0, 7.9], act: 'cheer', expr: 'grin', seed: 35});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
