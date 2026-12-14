// Ojol Nenek camera: one take per beat, push-in default, travel on the word,
// never hold still. Az 0 = camera +z looking -z (gang kiri->kanan, rumah
// kosong kanan, kuburan kiri, pos ronda kanan jauh).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hp: [[-4.3, 1.55, 6.55], [0.22, 0.36, 0.1]],
  uang: [[2.05, 1.32, 6.42], [0.48, 0.26, 0.1]],
  spion: [[1.78, 1.68, 6.62], [0.46, 0.36, 0.1]],
  rumah: [[2.3, 1.7, 3.1], [1.9, 1.8, 0.5]],
  kuburan: [[-2.1, 1.05, 4.5], [1.5, 0.85, 0.5]],
  pos: [[6.9, 1.45, 4.35], [1.45, 1.45, 0.6]],
  dompet: [[1.08, 1.18, 6.58], [0.55, 0.4, 0.1]],
  papan: [[-4.3, 1.8, 4.9], [0.85, 0.4, 0.1]],
  motor: [[-4.85, 0.85, 6.1], [0.95, 0.75, 0.3]],
};
export const TAKES: Take[] = [
  {name: 's1', why: 'hook ojol ngantuk + HP orderan jam 12', keys: [
    K(R.s1, ['custojol', 'prop:motor'], 'MS', -8, 6, 42, {push: 1.08}),
    K(T('s1', 'orderan'), ['custojol', 'prop:hp'], 'MS', 6, 5, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.1})]},
  {name: 's2', why: 'nenek kebaya muncul, ojol kaget', keys: [
    K(R.s2, ['grandma', 'custojol'], 'FS', 8, 6, 42, {push: 1.07}),
    K(T('s2', 'kebaya'), ['grandma'], 'MS', -10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.1})]},
  {name: 's3', why: 'ride masuk gang sepi kiri ke kanan', keys: [
    K(R.s3, ['custojol', 'grandma'], 'FS', -6, 6, 44, {push: 1.05}),
    K(T('s3', 'sepi'), ['custojol', 'grandma', 'prop:papan'], 'WS', 10, 7, 44, {move: 'pan', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 's4', why: 'nenek diam, spion jok kosong', keys: [
    K(R.s4, ['grandma', 'custojol'], 'MS', 6, 5, 42, {push: 1.08}),
    K(T('s4', 'diam'), ['prop:spion'], 'MCU', -8, 5, 40, {move: 'dolly', lead: 0.35, dur: 1.1, push: 1.12, ecu: true})]},
  {name: 's5', why: 'sampai, uang 1998 close-up readable', keys: [
    K(R.s5, ['grandma', 'custojol'], 'FS', -8, 6, 42, {push: 1.07}),
    K(T('s5', 'uang'), ['prop:uang'], 'MCU', 6, 5, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.14, ecu: true})]},
  {name: 's6', why: 'makasih ya nak mirip anak saya, dua wajah hangat', keys: [
    K(R.s6, ['grandma', 'custojol'], 'MS', 8, 5, 40, {push: 1.1}),
    K(T('s6', 'mirip'), ['grandma'], 'MCU', -6, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.1})]},
  {name: 's7', why: 'noleh nenek hilang, gang kosong', keys: [
    K(R.s7, ['custojol'], 'MS', -8, 6, 42, {push: 1.06}),
    K(T('s7', 'hilang'), ['custojol', 'prop:rumah'], 'WS', 12, 7, 44, {move: 'arc', lead: 0.4, dur: 1.1, push: 1.04})]},
  {name: 's8', why: 'rumah kosong samping kuburan satu frame', keys: [
    K(R.s8, ['prop:rumah', 'prop:kuburan', 'custojol'], 'WS', -6, 8, 46, {push: 1.05}),
    K(T('s8', 'kuburan'), ['prop:kuburan', 'custojol'], 'WS', 6, 7, 44, {move: 'pan', lead: 0.3, dur: 1.0, push: 1.04})]},
  {name: 's9', why: 'pos ronda siang ojol cerita satpam dengar', keys: [
    K(R.s9, ['custojol', 'cop', 'prop:pos'], 'FS', -6, 6, 42, {push: 1.08}),
    K(T('s9', 'ronda'), ['cop', 'custojol'], 'MS', 10, 5, 40, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.1})]},
  {name: 's10', why: 'satpam nangis megang uang, ibunya reveal', keys: [
    K(R.s10, ['cop', 'custojol'], 'MS', 8, 5, 40, {push: 1.09}),
    K(T('s10', 'meninggal'), ['cop'], 'MCU', -8, 5, 40, {move: 'dolly', lead: 0.35, dur: 1.2, push: 1.12})]},
  {name: 's11', why: 'flashback hangat ibu muda + anak di teras', keys: [
    K(R.s11, ['youngwoman', 'anak1', 'prop:rumah'], 'FS', -8, 6, 42, {push: 1.1}),
    K(T('s11', 'mereka'), ['youngwoman', 'anak1'], 'MS', 8, 5, 40, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.1})]},
  {name: 's12', why: 'montage orderan rame jam 12 gang ramah', keys: [
    K(R.s12, ['custojol'], 'FS', -8, 6, 44, {push: 1.06}),
    K(T('s12', 'rame'), ['custojol'], 'MS', 8, 5, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.1}),
    K(T('s12', 'rezeki'), ['custojol', 'haji'], 'FS', -10, 6, 42, {move: 'pan', lead: 0.3, dur: 1.0, push: 1.08})]},
  {name: 's13', why: 'dompet uang 1998 tersimpan, end card PENUMPANG TERAKHIR', keys: [
    K(R.s13, ['custojol', 'emak4'], 'FS', 8, 6, 42, {push: 1.07}),
    K(T('s13', 'dompet'), ['prop:dompet', 'custojol'], 'MCU', -6, 5, 40, {move: 'dolly', lead: 0.35, dur: 1.1, push: 1.12, ecu: true}),
    K(T('s13', 'belanjain'), ['custojol'], 'FS', 6, 6, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
];
export const KICKS: Kick[] = [
  {t: 4.28, a: 0.45, z: 0.35},   // orderan notif
  {t: 13.5, a: 0.55, z: 0.4},    // spion kosong sting
  {t: 26.15, a: 0.65, z: 0.45},  // nenek hilang whoosh
  {t: 30.62, a: 0.6, z: 0.45},   // kuburan dun-dun
  {t: 46.2, a: 0.28, z: 0.18},   // orderan rame barrage
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 6.35, a: 0.22}, {t: 26.15, a: 0.3}]; // lampu kedip + hilang
