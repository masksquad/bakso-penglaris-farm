// Ojol Nenek staging (old frame = real frame).
// LOCK: motor jalan KIRI->KANAN (depan +x) di gang z~6.1; rumah kosong KANAN
// (pusat x=2.3, pintu kiri rumah x=1.35 handle kanan, dinding depan z=3.0,
// teras z3.0-4.25, pagar besi z=4.25 gerbang ajar); pagar kuburan + nisan
// KIRI rumah (x -3.6..-0.7, z~3.4), pohon besar belakang kuburan x=-2.15;
// lampu gang kanan x=4.5 z=5.6 lengan ke gang; papan GANG KENANGA kiri
// x=-4.3 z=4.9 menghadap kamera; pos ronda x=6.9 z=4.05, ojol KIRI
// x=6.3 satpam KANAN x=7.5, kentongan tiang kanan, papan jadwal belakang.
// Cast: ojol=custojol (jaket hijau) + tas selempang overlay, nenek=grandma
// (sanggul abu) + selendang/kebaya overlay, satpam=cop + badge/senter,
// ibu muda flashback=youngwoman + anak1, warga emak1-5/haji/tukangbecak.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const sm = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const go = (lf: number, a: number, b: number, A: [number, number], B: [number, number]) => {
  const k = sm((lf - a) / (b - a));
  return {p: [A[0] + (B[0] - A[0]) * k, 0, A[1] + (B[1] - A[1]) * k] as V3, moving: lf > a && lf < b};
};
/** rider duduk di motor: hip di jok, view side menghadap +x (kanan) */
const rider = (who: PersonP['who'], x: number, z: number, expr: PersonP['expr'], seed: number): PersonP =>
  ({who, p: [x, 0.3, z], act: 'idle', expr, seed, sit: true, inCar: true, view: 'side', dir: 1});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = [];
  switch (s.name) {
    case 's1': // hook: ojol ngantuk di motor dekat warung, HP orderan bunyi (gap lf116)
      extra.push('malam', 'motor', 'hp');
      P.push({...rider('custojol', -5.0, 6.15, 'tired', 41), ...seq(lf, [[0, 'slump', 'tired'], [112, 'idle', 'shock'], [128, 'point', 'surprised']])});
      P.push({who: 'emak1', p: [-6.9, 0, 5.5], act: 'idle', expr: 'tired', seed: 3});
      P.push({who: 'tukangbecak', p: [-3.55, 0, 6.9], act: 'cross', expr: 'tired', seed: 24});
      P.push({who: 'anak3', p: [-6.15, 0, 6.85], act: 'idle', expr: 'neutral', seed: 23});
      break;
    case 's2': // nenek berkebaya muncul pinggir jalan, ojol noleh kaget, lampu kedip
      extra.push('malam', 'motor-park', 'kedip');
      P.push({who: 'custojol', p: [-4.55, 0, 6.05], ...seq(lf, [[0, 'idle', 'neutral'], [26, 'idle', 'shock'], [52, 'present', 'surprised']]), seed: 41, gaze: [-3.15, 1.2, 5.9]});
      { const n = go(lf, 4, 58, [-2.05, 5.75], [-3.15, 5.9]);
        P.push({who: 'grandma', p: n.p, act: n.moving ? 'walk' : 'wave', expr: n.moving ? 'neutral' : 'happy', seed: 31, gaze: [-4.55, 1.2, 6.05]}); }
      P.push({who: 'emak3', p: [-6.35, 0, 6.7], act: 'idle', expr: 'surprised', seed: 5});
      break;
    case 's3': { // naik motor masuk gang sepi kiri->kanan
      extra.push('malam', 'motor', 'ride');
      const x = -3.7 + sm(lf / 86) * 3.9; // -3.7 -> 0.2
      P.push(rider('custojol', x, 6.1, 'neutral', 41));
      P.push(rider('grandma', x - 0.64, 6.16, 'neutral', 31));
      P.push({who: 'emak2', p: [-1.9, 0, 5.15], act: 'idle', expr: 'worried', seed: 4});
      P.push({who: 'haji', p: [1.15, 0, 5.0], act: 'cross', expr: 'neutral', seed: 13});
      break; }
    case 's4': { // nenek diam aja, spion nunjuk jok kosong (gap lf68-92)
      extra.push('malam', 'motor', 'ride', 'spion');
      const x = 0.2 + sm(lf / 102) * 1.35; // 0.2 -> 1.55 pelan
      P.push({...rider('custojol', x, 6.1, 'neutral', 41), expr: lf > 60 ? 'worried' : 'neutral'});
      P.push(rider('grandma', x - 0.64, 6.16, 'closed', 31));
      break; }
    case 's5': // sampai, nenek turun ngasih uang 1998 close-up
      extra.push('malam', 'motor-park', 'uang');
      P.push({who: 'custojol', p: [1.45, 0, 6.0], ...seq(lf, [[0, 'idle', 'neutral'], [70, 'present', 'surprised'], [112, 'idle', 'shock']]), seed: 41, gaze: [2.6, 1.1, 5.8]});
      P.push({who: 'grandma', p: [2.6, 0, 5.8], act: 'present', expr: 'happy', seed: 31, gaze: [1.45, 1.2, 6.0]});
      break;
    case 's6': // makasih ya nak, kamu mirip anak saya (hangat)
      extra.push('malam', 'motor-park', 'hangat');
      P.push({who: 'custojol', p: [1.75, 0, 5.95], act: 'idle', expr: 'surprised', seed: 41, gaze: [2.62, 1.15, 5.82]});
      P.push({who: 'grandma', p: [2.62, 0, 5.82], ...seq(lf, [[0, 'talk', 'happy'], [70, 'wave', 'happy']]), seed: 31, talk: true, gaze: [1.75, 1.2, 5.95]});
      break;
    case 's7': { // ojol mau nanya, noleh: nenek HILANG (gap lf88-115)
      extra.push('malam', 'motor-park', 'hilang');
      const o = go(lf, 66, 96, [1.75, 5.95], [1.95, 6.15]);
      P.push({who: 'custojol', p: o.p, ...seq(lf, [[0, 'talk', 'neutral'], [58, 'idle', 'surprised'], [90, 'cheer', 'shock'], [112, 'slump', 'worried']]), seed: 41, gaze: [3.1, 1.0, 5.6]});
      break; }
    case 's8': { // mundur: rumah kosong + kuburan satu frame, ojol mundur selangkah
      extra.push('malam', 'motor-park', 'reveal');
      const o = go(lf, 30, 88, [1.95, 6.15], [0.85, 6.55]);
      P.push({who: 'custojol', p: o.p, act: o.moving ? 'walk' : 'slump', expr: lf > 96 ? 'shock' : 'worried', seed: 41, gaze: [2.3, 1.4, 3.2]});
      break; }
    case 's9': // besoknya pos ronda siang: ojol kiri cerita, satpam kanan dengerin
      extra.push('siang', 'pos', 'uang-meja');
      P.push({who: 'custojol', p: [6.3, 0.06, 4.78], act: 'talk', expr: 'worried', seed: 41, sit: true, talk: true, gaze: [7.5, 1.15, 4.78]});
      P.push({who: 'cop', p: [7.5, 0.06, 4.78], act: 'cross', expr: 'neutral', seed: 61, sit: true, gaze: [6.3, 1.15, 4.78]});
      P.push({who: 'emak2', p: [5.15, 0, 5.6], act: 'idle', expr: 'neutral', seed: 4});
      P.push({who: 'anak2', p: [8.55, 0, 5.9], act: 'idle', expr: 'neutral', seed: 22});
      break;
    case 's10': // satpam nangis megang uang (TANPA meme, musik turun) + ibunya reveal
      extra.push('siang', 'pos', 'nangis');
      P.push({who: 'custojol', p: [6.3, 0.06, 4.78], ...seq(lf, [[0, 'present', 'worried'], [60, 'slump', 'sad']]), seed: 41, sit: true, gaze: [7.5, 1.1, 4.78]});
      P.push({who: 'cop', p: [7.5, 0.06, 4.78], ...seq(lf, [[0, 'idle', 'shock'], [34, 'slump', 'sad'], [100, 'slump', 'sad']]), seed: 61, sit: true, gaze: [6.9, 0.85, 5.25]});
      P.push({who: 'emak5', p: [5.3, 0, 5.75], act: 'idle', expr: 'sad', seed: 7});
      break;
    case 's11': // flashback hangat: ibu muda + anak kecil di teras rumah itu
      extra.push('flash', 'hangat');
      P.push({who: 'youngwoman', p: [1.95, 0, 4.85], act: 'wave', expr: 'happy', seed: 12, gaze: 'cam'});
      P.push({who: 'anak1', p: [2.78, 0, 5.05], act: 'cheer', expr: 'grin', seed: 21});
      break;
    case 's12': { // montage malam berikutnya: orderan rame jam 12 (gap lf128-152), gang ramah
      extra.push('malam', 'motor', 'ride', 'rame', 'hp');
      const x = -2.9 + sm(lf / 253) * 4.5; // -2.9 -> 1.6
      P.push({...rider('custojol', x, 6.1, 'grin', 41), expr: lf > 120 ? 'grin' : 'happy'});
      P.push({who: 'emak1', p: [-2.3, 0, 5.05], act: 'wave', expr: 'happy', seed: 3});
      P.push({who: 'emak3', p: [2.05, 0, 5.0], act: 'cheer', expr: 'happy', seed: 5});
      P.push({who: 'haji', p: [2.6, 0, 5.1], act: 'wave', expr: 'happy', seed: 13});
      P.push({who: 'anak3', p: [-0.9, 0, 6.95], act: 'cheer', expr: 'grin', seed: 23});
      P.push({who: 'tukangbecak', p: [3.6, 0, 6.6], act: 'idle', expr: 'happy', seed: 24});
      break; }
    case 's13': // penutup: dompet, uang 1998 tersimpan, freeze loop ke hook
      extra.push('malam', 'motor-park', 'dompet');
      P.push({who: 'custojol', p: [0.55, 0, 6.05], ...seq(lf, [[0, 'present', 'happy'], [90, 'idle', 'neutral'], [170, 'idle', 'happy']]), seed: 41, gaze: [1.05, 1.1, 6.5]});
      P.push({who: 'emak4', p: [-1.85, 0, 5.35], act: 'wave', expr: 'happy', seed: 6});
      P.push({who: 'anak2', p: [2.9, 0, 6.7], act: 'idle', expr: 'happy', seed: 22});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0};
}
