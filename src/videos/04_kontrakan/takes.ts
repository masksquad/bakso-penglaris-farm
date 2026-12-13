// Kontrakan Kosong camera: one take per beat, push-in default, travel on the word,
// never hold still. Az 0 = camera +z looking -z (kontrakan kiri-tengah, gang kanan).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  jendela: [[0.45, 1.55, 3.0], [0.62, 0.68, 0.2]],
  kontrakan: [[-0.7, 1.6, 3.0], [2.05, 1.75, 0.4]],
  meja: [[0, 0.72, 5.9], [0.8, 0.45, 0.4]],
  jam: [[-2.38, 2.25, 3.05], [0.3, 0.3, 0.1]],
  kompor: [[1.2, 0.55, 3.72], [0.42, 0.42, 0.3]],
};
export const TAKES: Take[] = [
  {name: 's1', why: 'hook wide kontrakan kosong + warga takut', keys: [
    K(R.s1, ['prop:kontrakan', 'emak1', 'haji'], 'WS', -6, 7, 44, {push: 1.08}),
    K(T('s1', 'kosong'), ['prop:jendela', 'emak1'], 'FS', 8, 5, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's2', why: 'jam 12 lampu nyala, push ke jendela', keys: [
    K(R.s2, ['prop:jam', 'emak2'], 'FS', -10, 6, 42, {push: 1.06}),
    K(T('s2', 'nyala'), ['prop:jendela', 'man'], 'MS', 10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.1})]},
  {name: 's3', why: 'suara masak mie, uap jendela', keys: [
    K(R.s3, ['shopper', 'emak3'], 'MS', -8, 6, 42, {push: 1.08}),
    K(T('s3', 'masak'), ['prop:jendela', 'emak3'], 'FS', 12, 5, 42, {move: 'pan', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's4', why: 'warga mundur nggak berani lewat', keys: [
    K(R.s4, ['emak1', 'shopper2', 'tukangbecak'], 'WS', 6, 7, 44, {push: 1.08}),
    K(T('s4', 'gang'), ['emak1', 'grandma'], 'FS', -12, 5, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's5', why: 'emak gosip chain + gasp gap', keys: [
    K(R.s5, ['emak1', 'emak2', 'emak3'], 'FS', 6, 6, 42, {push: 1.05})]},
  {name: 's6', why: 'Pak RT + orang pintar datang', keys: [
    K(R.s6, ['haji', 'preacher'], 'FS', -8, 6, 42, {push: 1.08}),
    K(T('s6', 'pintar'), ['preacher', 'prop:jendela'], 'MS', 12, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 's7', why: 'mas muda ngintip jendela', keys: [
    K(R.s7, ['youngman'], 'FS', 10, 6, 42, {push: 1.06}),
    K(T('s7', 'ngintip'), ['youngman', 'prop:jendela'], 'FS', -5, 5, 42, {move: 'dolly', lead: 0.3, dur: 1.1, push: 1.12})]},
  {name: 's8', why: 'nangis close + wah gap', keys: [
    K(R.s8, ['youngman', 'emak1'], 'MS', -8, 5, 42, {push: 1.1}),
    K(T('s8', 'nangis'), 'youngman', 'WS', 10, 5, 42, {move: 'arc', lead: 0.5, dur: 1.2, push: 1.0})]},
  {name: 's9', why: 'REVEAL Dimas masak mie', keys: [
    K(R.s9, ['anak1', 'youngman'], 'WS', -8, 6, 42, {push: 1.06}),
    K(T('s9', 'Dimas'), ['anak1'], 'FS', -6, 5, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.14})]},
  {name: 's10', why: 'Dimas masuk jendela, tidur masak sisa', keys: [
    K(R.s10, ['anak1', 'youngwoman'], 'FS', 8, 6, 42, {push: 1.08}),
    K(T('s10', 'tidur'), ['anak1', 'prop:kompor'], 'FS', -5, 5, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 's11', why: 'warga diam semua + crickets gap', keys: [
    K(R.s11, ['emak1', 'haji', 'anak1'], 'WS', -6, 7, 44, {push: 1.06}),
    K(T('s11', 'diam'), ['emak4', 'emak1'], 'MS', 10, 5, 40, {move: 'pan', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 's12', why: 'patungan siang, meja amplop', keys: [
    K(R.s12, ['haji', 'emak1', 'anak1'], 'WS', 0, 7, 44, {push: 1.08}),
    K(T('s12', 'setahun'), ['prop:meja', 'haji'], 'FS', -10, 6, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.1})]},
  {name: 's13', why: 'ending hangat lampu nyala, end card', keys: [
    K(R.s13, ['anak1', 'emak1', 'haji'], 'WS', 0, 7, 44, {push: 1.06}),
    K(T('s13', 'takut'), ['anak1', 'emak3', 'sd'], 'FS', 0, 5, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
];
export const KICKS: Kick[] = [
  {t: 25.85, a: 0.5, z: 0.4},    // nangis wah
  {t: 29.58, a: 0.6, z: 0.45},   // bukan hantu scratch
  {t: 45.95, a: 0.45, z: 0.35},  // diam crickets
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 5.76, a: 0.28}]; // lampu nyala
