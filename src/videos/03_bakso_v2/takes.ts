// ep10 camera: one take per beat, push-in default, travel on the word,
// never hold still (push/arc on every key). Az 0 = camera +z looking -z
// (warung baik KIRI, julid KANAN in frame).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  buku: [[-1.32, 1.02, 6.05], [0.42, 0.52, 0.18]],
  gerobakkiri: [[-2.45, 1.0, 4.95], [0.85, 1.0, 0.45]],
  becak: [[-5.9, 0.9, 8.6], [1.05, 0.95, 0.65]],
  jemuran: [[5.15, 1.3, 4.6], [1.25, 1.0, 0.3]],
};
export const TAKES: Take[] = [
  {name: 's1', why: 'hook wide dua warung, push ke antrean kiri', keys: [
    K(R.s1, ['pakbakso', 'pakjulid', 'custojol'], 'WS', 6, 7, 44, {push: 1.08}),
    K(T('s1', 'lima'), ['pakbakso', 'custojol'], 'FS', -8, 5, 42, {move: 'arc', lead: 0.35, dur: 0.9, push: 1.06})]},
  {name: 's2', why: 'antrean nggak pernah sepi, golden', keys: [
    K(R.s2, ['pakbakso', 'custojol', 'youngwoman'], 'FS', -10, 6, 42, {push: 1.1}),
    K(T('s2', 'malam'), ['pakbakso', 'haji', 'custojol'], 'MS', 8, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's3', why: 'sebelah sepi, bisik-bisik', keys: [
    K(R.s3, ['pakjulid', 'emak1'], 'MS', 10, 6, 42, {push: 1.08}),
    K(T('s3', 'bisik-bisik'), ['pakjulid', 'emak1', 'emak4'], 'MCU', -12, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 's4', why: 'itu mah pakai penglaris + gasp gap', keys: [
    K(R.s4, ['pakjulid', 'emak1', 'emak3'], 'WS', -8, 6, 42, {push: 1.06})]},
  {name: 's5', why: 'gosip nyebar emak chain', keys: [
    K(R.s5, ['emak1', 'emak2', 'emak3'], 'MS', 8, 6, 42, {push: 1.06}),
    K(T('s5', 'meludah'), ['emak3', 'emak4', 'emak5'], 'MS', -10, 5, 40, {move: 'pan', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's6', why: 'celana dalam gag di jemuran kanan', keys: [
    K(R.s6, ['emak4', 'emak1', 'pakjulid'], 'MS', 10, 6, 42, {push: 1.08}),
    K(T('s6', 'celana'), ['prop:jemuran', 'emak4'], 'FS', 20, 6, 45, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.0, sx: 0.12})]},
  {name: 's7', why: 'geruduk: crowd masuk dari kanan ke warung kiri', keys: [
    K(R.s7, ['pakbakso', 'emak1', 'emak4'], 'WS', 8, 8, 44, {push: 1.1}),
    K(T('s7', 'ngaku'), ['pakbakso', 'emak1'], 'MS', -10, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 's8', why: 'senyum buka buku catatan, push ke buku readable', keys: [
    K(R.s8, ['pakbakso', 'emak1'], 'MS', -8, 6, 42, {push: 1.06}),
    K(T('s8', 'buku'), ['prop:buku', 'pakbakso'], 'WS', 6, 10, 40, {move: 'dolly', lead: 0.35, dur: 1.1, push: 1.15})]},
  {name: 's9', why: 'PEAK Jumat gratis yatim + becak, golden', keys: [
    K(R.s9, ['pakbakso', 'anak1', 'anak2'], 'FS', -8, 6, 42, {push: 1.08}),
    K(T('s9', 'becak'), ['tukangbecak', 'anak3'], 'MS', 12, 5, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 's10', why: 'penglarisnya cuma itu, balik ngajak teman', keys: [
    K(R.s10, ['pakbakso', 'custojol'], 'MS', -8, 6, 42, {push: 1.08}),
    K(T('s10', 'temannya'), ['youngman', 'youngwoman', 'pakbakso'], 'FS', 10, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's11', why: 'emak-emak langsung diam', keys: [
    K(R.s11, ['emak1', 'emak4', 'emak2'], 'WS', 6, 6, 42, {push: 1.06})]},
  {name: 's12', why: 'paling malu pemilik sebelah', keys: [
    K(R.s12, ['pakjulid', 'emak1'], 'MS', 10, 6, 42, {push: 1.1}),
    K(T('s12', 'fitnahnya'), 'pakjulid', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 's13', why: 'dua warung sama-sama rame, end card', keys: [
    K(R.s13, ['pakbakso', 'pakjulid', 'custojol', 'youngman'], 'WS', 0, 7, 44, {push: 1.06}),
    K(T('s13', 'sedekah'), ['pakbakso', 'pakjulid'], 'FS', 0, 5, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
];
export const KICKS: Kick[] = [
  {t: 18.1, a: 0.5, z: 0.4},   // gosip gasp
  {t: 26.55, a: 0.7, z: 0.5},  // geruduk surge
  {t: 35.72, a: 0.6, z: 0.4},  // buku reveal
  {t: 51.68, a: 0.5, z: 0.4},  // malu
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 35.7, a: 0.35}];
