// Ojol Nenek set (kit gabungan + kit baru props-ojol/background-ojol).
// LOCK: motor kiri->kanan gang z~6.1, rumah kosong KANAN x=2.3 (pintu kiri
// x=1.35 handle KANAN, jendela gelap x=3.15, dinding z=3.0, teras, pagar
// besi z=4.25 gerbang ajar), kuburan KIRI x -3.6..-0.7 + pohon besar,
// lampu gang kanan x=4.5 lengan ke gang (ry=PI), papan GANG KENANGA kiri
// menghadap kamera, pos ronda x=6.9 (ojol kiri satpam kanan di stage).
// ORIENTATION AUDIT: semua papan/uang/HP/badge menghadap +z tidak mirrored;
// kursi plastik utara meja r=0 menghadap +z ke meja, selatan ry=PI menghadap
// -z ke meja; kursi teras menghadap keluar +z; bangku pos sandaran -z duduk
// menghadap kamera; gerobak/sejeda/motor parkir depan +x searah gang;
// jemuran/pot menghadap jalan. Layered depth tiap shot: foreground kabel/
// daun/jemuran tepi + midground gang/rumah/kuburan/pos + background warung
// jauh, deret rumah, tiang+kabel, pohon jauh, skyline, bukit, kabut, bulan.
// Prop instances ~210 (hero + gang dressing + pos + background arrays).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {PosRonda, PapanPengumuman, BenderaRT, LampuJalan, KucingTidur, TasIbu,
  Jemuran, PotBunga, MotorParkir, Sepeda, GerobakSayur, Panci,
  MejaKayu, KursiPlastik, BangkuPlastik, Tikar, FotoKeluarga, Kalender,
  LampuTeras, AmplopUang, CashStack, KwitansiRS, Sandal, RakSepatu, DrumAir,
  KotakSampah, TanggaBambu, KeranjangBelanja, ToplesKue, GelasTeh, Ember, Sapu,
  Galon, KipasAngin, Pagar, Payung, Termos, HP, KursiKayu} from '../../engine/kits/legacy/props-ep9';
import {MangkokBakso, SendokGarpu, BotolKecap, BotolSambal, KerupukKaleng,
  KeranjangMie, CelenganSedekah, UangLimaRibu, PohonRindang, Becak,
  KucingWarung, EmberCuci, Sapu10} from '../../engine/kits/legacy/props-ep10';
import {Tree, PalmTree, Sign as BaseSign} from '../../engine/kits/legacy/base';
import {idleSway} from '../../engine/kits/legacy/motion';
import {MotorMatic, HelmOjol, HPOrder, SpionClose, Uang1998, Dompet1998, SelendangNenek,
  TasSelempang, TongkatNenek, TasJinjing, SandalNenek, SenterSatpam, BadgeSatpam,
  PosRondaPlus, NisanKuburan, PagarKuburan, LampuGang, PapanGang, DaunLewat}
  from '../../engine/kits/legacy/props-ojol';
import {LayeredBackground} from '../../engine/kits/legacy/background-ojol';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_ojol_nenek/mix.wav', bed: null};
export const useSetData = () => useMemo(() => ({}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 16, 12);
const CONE = new THREE.CylinderGeometry(0.05, 1, 1, 16), TOR = new THREE.TorusGeometry(1, 0.14, 10, 24);
const matCache = new Map<string, THREE.Material>();
const M = (c: string, o = 1) => {
  const k = c + o;
  if (!matCache.has(k)) matCache.set(k, o < 1
    ? new THREE.MeshStandardMaterial({color: c, transparent: true, opacity: o, roughness: 0.4})
    : lookToon({color: c}));
  return matCache.get(k)!;
};
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; o?: number}> = ({p, s, c, r = [0, 0, 0], o}) => (
  <mesh geometry={BOX} material={M(c, o)} position={p} scale={s} rotation={r} castShadow receiveShadow />);
const Cy: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3; o?: number}> = ({p, r, h, c, rot = [0, 0, 0], o}) => (
  <mesh geometry={CYL} material={M(c, o)} position={p} scale={[r, h, r]} rotation={rot} castShadow receiveShadow />);
const Sp: React.FC<{p: V3; r: number; c: string; s?: V3; o?: number}> = ({p, r, c, s = [1, 1, 1], o}) => (
  <mesh geometry={SPH} material={M(c, o)} position={p} scale={[r * s[0], r * s[1], r * s[2]]} castShadow />);
const To: React.FC<{p: V3; r: number; c: string; rot?: V3}> = ({p, r, c, rot = [0, 0, 0]}) => (
  <mesh geometry={TOR} material={M(c)} position={p} scale={[r, r, r]} rotation={rot} castShadow />);

const texCache = new Map<string, THREE.CanvasTexture>();
function signTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (!texCache.has(key)) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d')!, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    texCache.set(key, t);
  }
  return texCache.get(key)!;
}
const SignCard: React.FC<{tex: THREE.Texture; p: V3; w: number; h: number; r?: V3}> = ({tex, p, w, h, r = [0, 0, 0]}) => (
  <mesh geometry={PLANE} position={p} scale={[w, h, 1]} rotation={r}>
    <meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} />
  </mesh>);
const Papan: React.FC<{p: V3; text: string; sub?: string; bg: string; fg?: string; w?: number; ry?: number; tilt?: number}> =
  ({p, text, sub, bg, fg = '#ffffff', w = 1.9, ry = 0, tilt = 0}) => {
    const h = sub ? w * 0.34 : w * 0.26;
    const tex = signTex('papan' + text + (sub ?? '') + bg, 1024, sub ? 348 : 266, (g, W, H) => {
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(14, 14, W - 28, H - 28);
      g.fillStyle = fg; g.textAlign = 'center';
      g.font = `900 ${Math.min(150, 900 / (text.length * 0.72))}px Arial`;
      g.fillText(text, W / 2, sub ? H * 0.52 : H * 0.66);
      if (sub) { g.font = 'bold 58px Arial'; g.fillStyle = '#f2e3a0'; g.fillText(sub, W / 2, H * 0.85); }
    });
    return (<group position={p} rotation={[0, ry, tilt]}>
      <B p={[0, 0, -0.025]} s={[w + 0.06, h + 0.06, 0.04]} c="#4a3826" />
      <SignCard tex={tex} p={[0, 0, 0.001]} w={w} h={h} />
    </group>);
  };
const popK = (age: number) => age < 0 ? 0 : age < 0.14 ? 0.6 + (age / 0.14) * 0.55 : age < 0.24 ? 1.15 - ((age - 0.14) / 0.1) * 0.15 : 1;

const Umbul: React.FC<{f: number; z: number; y: number}> = ({f, z, y}) => (
  <group>{Array.from({length: 19}, (_, i) => {
    const x = -4.2 + i * 0.47, sag = Math.sin((i / 18) * Math.PI) * -0.45;
    const sway = idleSway(f / 30, 1.3 + i * 0.7) * 0.12;
    return (<group key={i} position={[x, y + sag, z]} rotation={[sway, 0, sway * 0.5]}>
      <B p={[0, -0.14, 0]} s={[0.32, 0.28, 0.015]} c={i % 2 ? '#f4efe2' : '#c2262c'} />
    </group>);
  })}</group>);
const LampuHias: React.FC<{f: number}> = ({f}) => (
  <group>{Array.from({length: 15}, (_, i) => {
    const x = -3.6 + i * 0.52, sag = Math.sin((i / 14) * Math.PI) * -0.34;
    const tw = 0.85 + Math.sin(f / 30 * 3 + i * 1.7) * 0.15;
    return (<group key={i} position={[x, 3.15 + sag, 4.85]}>
      <Cy p={[0, 0.07, 0]} r={0.008} h={0.14} c="#22242a" />
      <Sp p={[0, -0.03, 0]} r={0.05 * tw} c={['#ffd98a', '#ffb35e', '#ffe9a8'][i % 3]} />
    </group>);
  })}</group>);

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const t = f / 30, ex = st.extra, shot = shotAt(f).name;
  const malam = ex.includes('malam'), flash = ex.includes('flash'), rame = ex.includes('rame');
  const night = malam;
  const ojol = st.people.find((p) => p.who === 'custojol');
  const nenek = st.people.find((p) => p.who === 'grandma');
  const satpam = st.people.find((p) => p.who === 'cop');
  const sway = idleSway(t, 1.6) * 0.03;
  // lampu gang kedip di s2 (nenek muncul), nyala stabil selain itu
  const flick = ex.includes('kedip') && t > 6.1 && t < 7.0 ? (Math.sin(t * 43) > 0.15 ? 1 : 0.12) : 1;
  const winLit = flash || rame;
  const motorPark: Record<string, V3> = {
    s2: [-5.15, 0, 6.2], s5: [0.75, 0, 6.25], s6: [0.85, 0, 6.3], s7: [0.85, 0, 6.3],
    s8: [0.15, 0, 6.45], s13: [-0.35, 0, 6.35],
  };
  return (<>
    <Kampung tod={tod} />
    <LayeredBackground t={t} night={night} shot={shot} />

    {/* ===== RUMAH KOSONG kanan ===== */}
    <group>
      <B p={[2.3, 1.45, 2.0]} s={[3.6, 2.9, 2.0]} c={flash ? '#d8b98a' : '#a89a80'} />
      <B p={[2.3, 0.16, 2.0]} s={[3.74, 0.32, 2.14]} c="#7a6a52" />
      <B p={[2.3, 3.32, 2.72]} s={[4.3, 0.13, 1.85]} c="#74402c" r={[0.62, 0, 0]} />
      <B p={[2.3, 3.32, 1.28]} s={[4.3, 0.13, 1.85]} c="#683826" r={[-0.62, 0, 0]} />
      <Cy p={[2.3, 3.78, 2.0]} r={0.09} h={4.3} c="#6e3624" rot={[0, 0, Math.PI / 2]} />
      {/* teras: slab, tiang, atap miring */}
      <B p={[2.3, 0.07, 3.62]} s={[3.7, 0.14, 1.3]} c="#8a7a5e" />
      <Cy p={[0.7, 1.25, 4.12]} r={0.055} h={2.5} c="#6a4a2c" />
      <Cy p={[3.9, 1.25, 4.12]} r={0.055} h={2.5} c="#6a4a2c" />
      <B p={[2.3, 2.62, 3.62]} s={[3.95, 0.08, 1.55]} c="#7f5232" r={[0.24, 0, 0]} />
      {/* pintu KIRI rumah, handle KANAN pintu */}
      <B p={[1.35, 1.08, 3.02]} s={[1.02, 2.16, 0.1]} c="#e8dfca" />
      <B p={[1.35, 1.04, 3.06]} s={[0.88, 2.02, 0.07]} c="#5f4630" />
      <B p={[1.35, 1.55, 3.1]} s={[0.62, 0.72, 0.03]} c="#543e2a" />
      <B p={[1.35, 0.55, 3.1]} s={[0.62, 0.72, 0.03]} c="#543e2a" />
      <Sp p={[1.68, 1.04, 3.14]} r={0.045} c="#c8a83a" />
      <B p={[1.7, 0.84, 3.13]} s={[0.09, 0.12, 0.05]} c="#8a8f96" />
      <To p={[1.7, 0.94, 3.13]} r={0.04} c="#6a6f76" />
      {/* jendela gelap (nyala hangat hanya flashback/rame) */}
      <B p={[3.15, 1.55, 3.02]} s={[1.25, 1.32, 0.1]} c="#e8dfca" />
      <mesh geometry={PLANE} position={[3.15, 1.55, 3.08]} scale={[1.08, 1.15, 1]}>
        <meshBasicMaterial color={winLit ? '#ffd98a' : '#141c30'} toneMapped={false} />
      </mesh>
      <B p={[3.15, 1.55, 3.1]} s={[1.08, 0.055, 0.03]} c="#e8dfca" />
      <B p={[3.15, 1.55, 3.1]} s={[0.055, 1.15, 0.03]} c="#e8dfca" />
      <group position={[2.74, 2.08, 3.12]} rotation={[0, 0, sway]}>
        <B p={[0, -0.42, 0]} s={[0.28, 0.88, 0.025]} c={flash ? '#e87ab0' : '#7a6a72'} />
      </group>
      <group position={[3.56, 2.08, 3.12]} rotation={[0, 0, -sway]}>
        <B p={[0, -0.42, 0]} s={[0.28, 0.88, 0.025]} c={flash ? '#e87ab0' : '#7a6a72'} />
      </group>
      {winLit && <pointLight position={[3.15, 1.7, 3.8]} intensity={7} distance={7.5} color="#ffb35e" />}
      <LampuTeras p={[2.05, 2.32, 3.95]} t={t} on={winLit} />
      {/* kursi teras menghadap keluar (+z), meja kecil, pot kering/mekar */}
      <KursiKayu p={[3.55, 0.14, 3.7]} r={[0, 0.15, 0]} t={t} />
      <MejaKayu p={[2.85, 0.14, 3.78]} w={0.62} d={0.45} h={0.5} t={t} />
      <GelasTeh p={[2.78, 0.66, 3.74]} t={t} />
      <PotBunga p={[0.78, 0.14, 3.55]} flower={flash ? '#e87ab0' : '#8a7a4a'} t={t} />
      <PotBunga p={[3.95, 0.14, 3.45]} flower={flash ? '#c2264a' : '#7a6a3a'} t={t} />
      <RakSepatu p={[0.82, 0.14, 3.25]} t={t} />
      <Sandal p={[1.25, 0.15, 3.55]} r={[0, 0.25, 0]} t={t} />
      <Galon p={[4.0, 0.14, 3.95]} t={t} />
      <Ember p={[0.62, 0, 3.95]} c="#7a4a3a" t={t} />
      <Sapu p={[3.95, 0.1, 3.3]} r={[0.22, 0, 0.12]} t={t} />
      <DrumAir p={[4.45, 0, 3.1]} s={0.85} t={t} />
      {/* pagar besi setengah terbuka: kiri+kanan tetap, gerbang ajar ke dalam */}
      <Pagar p={[1.05, 0, 4.25]} w={1.15} t={t} />
      <Pagar p={[3.65, 0, 4.25]} w={1.05} t={t} />
      <group position={[1.68, 0, 4.25]} rotation={[0, -0.55, 0]}>
        <B p={[0.62, 0.78, 0]} s={[1.24, 0.05, 0.04]} c="#3a5a4a" />
        <B p={[0.62, 0.22, 0]} s={[1.24, 0.05, 0.04]} c="#3a5a4a" />
        {[0.06, 0.36, 0.66, 0.96, 1.2].map((x, i) => (
          <B key={i} p={[x, 0.5, 0]} s={[0.04, 0.85, 0.04]} c="#3a5a4a" />))}
      </group>
      {[3.55, 4.05, 4.6, 5.15].map((z, i) => (
        <B key={i} p={[1.85 + (i % 2) * 0.14, 0.025, z]} s={[0.85, 0.05, 0.42]} c="#9a8a70" />))}
      {/* daun kering + rumput liar halaman kosong */}
      {Array.from({length: 24}, (_, i) => {
        const x = 0.7 + ((i * 37) % 34) / 10, z = 3.5 + ((i * 23) % 15) / 10;
        return <B key={i} p={[x, 0.03, z]} s={[0.16, 0.015, 0.11]}
          c={['#a87a3a', '#8a5f2e', '#b8904a'][i % 3]} r={[0, i * 1.31, 0]} />;
      })}
      {Array.from({length: 12}, (_, i) => {
        const x = 0.65 + ((i * 41) % 35) / 10, z = 4.05 + ((i * 13) % 5) / 12;
        return (<mesh key={i} geometry={CONE} material={M('#3f6030')} position={[x, 0.09, z]}
          scale={[0.06, 0.18, 0.06]} rotation={[0.14 * Math.sin(i * 2.3), 0, 0.14 * Math.cos(i * 1.7)]} castShadow />);
      })}
      {flash && <>
        <Tikar p={[2.5, 0.16, 4.55]} w={1.7} d={0.95} t={t} />
        <Sp p={[3.3, 0.18, 4.9]} r={0.17} c="#c2262c" />
        <B p={[3.3, 0.18, 4.9]} s={[0.36, 0.07, 0.36]} c="#f4efe2" />
        <FotoKeluarga p={[2.05, 1.85, 3.06]} s={0.9} t={t} />
        <Kalender p={[1.35, 2.45, 3.06]} s={0.75} t={t} />
        <Jemuran p={[4.9, 0, 4.6]} r={[0, -0.3, 0]} w={2.0} t={t} />
      </>}
    </group>

    {/* ===== KUBURAN kiri rumah ===== */}
    <group>
      <B p={[-2.15, 0.03, 3.35]} s={[3.1, 0.06, 1.9]} c="#3d4a34" />
      <PagarKuburan p={[-2.15, 0, 4.22]} w={3.1} t={t} />
      <NisanKuburan p={[-3.15, 0, 3.15]} name="HJ AMINAH" t={t} />
      <NisanKuburan p={[-2.3, 0, 2.95]} name="PAK KARTO" t={t} />
      <NisanKuburan p={[-1.45, 0, 3.2]} name="BU SARI" t={t} />
      <NisanKuburan p={[-2.75, 0, 3.85]} s={0.82} name="WARGA" t={t} />
      <Tree pos={[-2.15, 0, 1.05]} s={0.62} />
      <PohonRindang p={[-3.9, 0, 2.2]} s={0.8} t={t} />
      {Array.from({length: 16}, (_, i) => {
        const x = -3.55 + ((i * 29) % 29) / 10, z = 2.65 + ((i * 17) % 14) / 10;
        return (<mesh key={i} geometry={CONE} material={M('#35542a')} position={[x, 0.1, z]}
          scale={[0.07, 0.2, 0.07]} rotation={[0.12 * Math.sin(i * 1.9), 0, 0.12 * Math.cos(i * 2.4)]} castShadow />);
      })}
      <KucingTidur p={[-0.95, 0.02, 4.6]} r={[0, 0.7, 0]} s={0.95} t={t} />
    </group>

    {/* ===== gang lived-in ===== */}
    <PapanGang p={[-4.3, 0, 4.9]} t={t} />
    <LampuGang p={[4.5, 0, 5.6]} r={[0, Math.PI, 0]} t={t} on={malam} flicker={flick} />
    <LampuJalan p={[-6.6, 0, 5.3]} r={[0, 0, 0]} s={0.9} t={t} on={malam} />
    <Jemuran p={[-5.9, 0, 4.35]} r={[0, 0.25, 0]} w={2.3} t={t} />
    <GerobakSayur p={[5.6, 0, 5.15]} r={[0, -0.4, 0]} s={0.92} t={t} />
    <Sepeda p={[-6.95, 0, 4.95]} r={[0, 0.35, 0]} t={t} />
    <MotorParkir p={[-7.15, 0, 6.6]} r={[0, 0.15, 0]} c="#7a2e3a" t={t} />
    <Becak p={[8.9, 0, 6.3]} r={[0, -0.3, 0]} t={t} />
    <PalmTree pos={[5.9, 0, 2.4]} s={0.8} />
    <Tree pos={[-5.6, 0, 2.6]} s={0.48} />
    <PotBunga p={[-4.85, 0, 5.5]} flower="#e87ab0" t={t} />
    <PotBunga p={[-3.3, 0, 4.65]} flower="#f2b234" t={t} />
    <PotBunga p={[4.95, 0, 4.7]} flower="#c2264a" t={t} />
    <PotBunga p={[5.35, 0, 6.15]} flower="#e87ab0" t={t} />
    <PotBunga p={[-6.2, 0, 6.3]} flower="#f2b234" t={t} />
    <BangkuPlastik p={[-4.95, 0, 5.05]} c="#c2262c" t={t} />
    <KotakSampah p={[4.15, 0, 4.6]} t={t} />
    <TasIbu p={[-2.6, 0, 5.2]} r={[0, 0.4, 0]} t={t} />
    <KeranjangBelanja p={[3.3, 0, 5.0]} s={0.85} t={t} />
    <Payung p={[4.3, 0.05, 4.35]} r={[0.3, 0, 0.18]} t={t} />
    <EmberCuci p={[-5.45, 0, 4.85]} t={t} />
    <Sapu10 p={[-5.15, 0.05, 4.7]} r={[0.2, 0, 0.15]} t={t} />
    <KucingWarung p={[-6.55, 0, 5.0]} t={t} />
    <PapanPengumuman p={[5.05, 0, 4.15]} r={[0, -0.25, 0]} s={0.85} t={t} />
    <BenderaRT p={[4.7, 0, 3.7]} t={t} />
    {/* meja + kursi menghadap meja (audit orientasi) */}
    <MejaKayu p={[-6.35, 0, 5.95]} w={0.95} d={0.62} t={t} />
    <KursiPlastik p={[-6.35, 0, 5.42]} r={[0, 0, 0]} c="#2e6ea8" t={t} />
    <KursiPlastik p={[-6.35, 0, 6.5]} r={[0, Math.PI, 0]} c="#3a8a4a" t={t} />
    <GelasTeh p={[-6.5, 0.66, 5.9]} t={t} />
    <ToplesKue p={[-6.15, 0.66, 6.02]} s={0.85} t={t} />
    <MangkokBakso p={[-6.35, 0.68, 6.08]} s={0.9} t={t} />
    <SendokGarpu p={[-6.35, 0.7, 5.82]} t={t} />
    <BotolKecap p={[-6.05, 0.66, 5.82]} s={0.75} t={t} />
    <BotolSambal p={[-6.6, 0.66, 5.8]} s={0.75} t={t} />
    {/* kabel melintang gang di atas (midground depth) */}
    {Array.from({length: 12}, (_, i) => {
      const u0 = i / 12, u1 = (i + 1) / 12;
      const x0 = -5.5 + u0 * 11, x1 = -5.5 + u1 * 11;
      const y0 = 4.35 - Math.sin(u0 * Math.PI) * 0.5, y1 = 4.35 - Math.sin(u1 * Math.PI) * 0.5;
      const len = Math.hypot(x1 - x0, y1 - y0);
      return <B key={i} p={[(x0 + x1) / 2, (y0 + y1) / 2, 4.55]} s={[len + 0.02, 0.022, 0.022]} c="#14161c"
        r={[0, 0, Math.atan2(y1 - y0, x1 - x0)]} />;
    })}
    {(rame || flash) && <><Umbul f={f} z={4.7} y={3.3} /><LampuHias f={f} /></>}

    {/* ===== POS RONDA kanan jauh ===== */}
    <group>
      <PosRondaPlus p={[6.9, 0, 4.05]} t={t} />
      <BaseSign lines={['POS', 'RONDA']} pos={[6.9, 2.18, 4.8]} w={1.35} h={0.34} rotY={0} bg="#14555a" fg="#ffffff" />
      {/* meja kecil depan bangku: termos, gelas, toples, senter */}
      <MejaKayu p={[6.9, 0, 5.35]} w={1.05} d={0.55} h={0.55} t={t} />
      <Termos p={[6.55, 0.58, 5.3]} t={t} />
      <GelasTeh p={[6.85, 0.58, 5.42]} t={t} />
      <GelasTeh p={[7.12, 0.58, 5.28]} t={t} />
      <ToplesKue p={[7.32, 0.58, 5.45]} s={0.8} t={t} />
      <SenterSatpam p={[7.45, 0.62, 5.2]} r={[0, -0.5, 0]} t={t} />
      <KursiPlastik p={[6.15, 0, 5.95]} r={[0, Math.PI, 0]} c="#2e6ea8" t={t} />
      <BangkuPlastik p={[7.85, 0, 5.7]} c="#3a8a4a" t={t} />
      <KipasAngin p={[5.95, 0, 4.6]} r={[0, 0.7, 0]} s={0.8} t={t} />
      <CelenganSedekah p={[6.35, 0.58, 5.5]} s={0.85} t={t} />
      <KerupukKaleng p={[7.05, 0.58, 5.18]} s={0.75} t={t} />
      <MotorParkir p={[8.35, 0, 4.9]} r={[0, Math.PI, 0]} c="#1c9a3a" t={t} />
      <PotBunga p={[5.8, 0, 5.15]} flower="#c2264a" t={t} />
      <PotBunga p={[8.05, 0, 5.35]} flower="#f2b234" t={t} />
      {ex.includes('uang-meja') && <Uang1998 p={[6.9, 0.72, 5.38]} r={[-0.5, 0.15, 0]} s={0.62} />}
      {ex.includes('nangis') && <Uang1998 p={[7.18, 1.02, 5.22]} r={[-0.25, -0.2, 0.06]} s={0.72} />}
    </group>

    {/* practical key light subjek (wajah kebaca di malam) */}
    {st.people[0] && <pointLight position={[st.people[0].p[0] + 0.7, 2.0, st.people[0].p[2] + 2.2]}
      intensity={malam ? 4.2 : 2.0} distance={7} color="#ffd9a0" />}
    {nenek && malam && <pointLight position={[nenek.p[0] + 0.5, 1.9, nenek.p[2] + 2.0]}
      intensity={3.2} distance={6} color="#ffd9a0" />}

    {/* ===== motor ojol: ride tracking / parkir per shot ===== */}
    {ex.includes('motor') && ojol && (
      <MotorMatic p={[ojol.p[0] + 0.15, 0, ojol.p[2] - 0.04]} t={t}
        spin={ojol.p[0] * 3.4} lamp={malam} helm={false} />)}
    {ex.includes('motor-park') && motorPark[shot] && (
      <MotorMatic p={motorPark[shot]} t={t} lamp={malam} helm={false} />)}

    {/* ===== overlay cast: selendang nenek, tas ojol, badge satpam ===== */}
    {nenek && <SelendangNenek p={[nenek.p[0], nenek.p[1] > 0.1 ? 0.34 : 0.08, nenek.p[2]]} t={t} />}
    {nenek && (shot === 's2' || shot === 's5' || shot === 's6') && <>
      <TongkatNenek p={[nenek.p[0] + 0.44, 0, nenek.p[2] + 0.18]} t={t} />
      <TasJinjing p={[nenek.p[0] - 0.46, 0.08, nenek.p[2] + 0.15]} t={t} />
      <SandalNenek p={[nenek.p[0], 0, nenek.p[2]]} t={t} />
    </>}
    {ojol && <TasSelempang p={[ojol.p[0], ojol.p[1] > 0.1 ? 0.32 : 0.3, ojol.p[2]]} t={t} />}
    {/* helm NEMPEL kepala ojol di semua shot (fix r2: dulu Y 1.34/1.05
        dari p.y -> ngambang). Origin helm = pusat kepala rig terhitung:
        berdiri hipY .395+NECK .49+HC .205 = 1.09 x skala .99 = p.y+1.08;
        DUDUK (rider side + pos ronda front) hipY dipaksa SEAT_HIP .5 di
        rig -> pusat = p.y + .99*(.5+.695) = p.y+1.18. Side visor ke +x
        HANYA pas ride (s1/s3/s4/s12), bukan motor-park. Bob ikut napas. */}
    {ojol && (() => {
      const ride = shot === 's1' || shot === 's3' || shot === 's4' || shot === 's12';
      const dudukPos = shot === 's9' || shot === 's10';
      const headY = ojol.p[1] + (ride || dudukPos ? 1.18 : 1.08)
        + Math.sin(t * 2.1) * 0.006;
      return <HelmOjol p={[ojol.p[0] + (ride ? 0.02 : 0), headY, ojol.p[2] + 0.04]}
        r={[0, ride ? Math.PI / 2 : 0, 0]} s={0.92} t={t} />;
    })()}
    {satpam && <BadgeSatpam p={[satpam.p[0], satpam.p[1] + 1.16, satpam.p[2] + 0.3]} t={t} />}

    {/* ===== HP orderan pop (hook + rame) ===== */}
    {shot === 's1' && t > 2.0 && (
      <HPOrder p={[-4.3, 1.55 + Math.sin(t * 9) * (t > 3.85 && t < 4.7 ? 0.035 : 0.008), 6.55]}
        r={[0, -0.12, Math.sin(t * 11) * (t > 3.85 && t < 4.7 ? 0.06 : 0.015)]}
        pop={popK(t - 2.0)} t={t} />)}
    {shot === 's12' && ojol && t > 44.6 && [-0.85, 0, 0.85].map((dx, i) => (
      <HPOrder key={i} p={[ojol.p[0] + dx, 2.05 + (i === 1 ? 0.35 : 0) + Math.sin(t * 8 + i * 2) * 0.04, 6.6]}
        r={[0, dx * -0.18, dx * 0.12]} pop={popK(t - 44.6 - i * 0.22) * 0.82} t={t} />))}

    {/* ===== spion kosong close (s4) ===== */}
    {ex.includes('spion') && ojol && t > 12.45 && t < 14.15 && (
      <SpionClose p={[ojol.p[0] + 0.72, 1.68, 6.62]} r={[0, -0.1, 0]}
        pop={popK(t - 12.45) * (t > 13.9 ? Math.max(0.01, 1 - (t - 13.9) / 0.25) : 1)} t={t} />)}

    {/* ===== uang 1998 close-up (s5) ===== */}
    {ex.includes('uang') && t > 15.25 && (
      <group position={[2.05, 1.32 + Math.sin(t * 2.2) * 0.015, 6.42]} rotation={[0, -0.06, Math.sin(t * 1.8) * 0.03]}>
        <group scale={popK(t - 15.25)}>
          <Uang1998 t={t} />
          <Sp p={[-0.48, -0.12, 0.03]} r={0.07} c="#f8e9dc" s={[0.8, 1.1, 0.6]} />
          <Sp p={[0.48, -0.14, 0.03]} r={0.07} c="#e8b98a" s={[0.8, 1.1, 0.6]} />
        </group>
      </group>)}

    {/* ===== hilang: daun lewat + selendang tertinggal di pagar ===== */}
    {ex.includes('hilang') && <>
      <DaunLewat t={t} p={[2.2, 0.4, 5.7]} />
      <group position={[2.62, 0.82, 4.32]} rotation={[0.25, 0.1, 0.35]}>
        <B p={[0, -0.22, 0]} s={[0.17, 0.55, 0.03]} c="#8c5a7a" />
        <B p={[0, -0.22, 0.02]} s={[0.05, 0.55, 0.015]} c="#e8c45a" />
      </group>
    </>}
    {ex.includes('reveal') && <DaunLewat t={t * 0.6} p={[0.6, 0.3, 5.9]} />}

    {/* ===== dompet penutup (s13) ===== */}
    {ex.includes('dompet') && t > 51.3 && (
      <group position={[1.08, (t > 55.8 ? Math.max(0.92, 1.18 - (t - 55.8) * 0.22) : 1.18) + Math.sin(t * 1.9) * 0.012, 6.58]} rotation={[0, -0.08, 0]}>
        <group scale={popK(t - 51.3)}>
          <Dompet1998 open={t > 55.6 ? Math.max(0.25, 1 - (t - 55.6) / 0.9) : 1} t={t} />
          <Sp p={[-0.52, -0.3, 0.05]} r={0.075} c="#e8b98a" s={[0.85, 1.1, 0.6]} />
          <Sp p={[0.52, -0.3, 0.05]} r={0.075} c="#e8b98a" s={[0.85, 1.1, 0.6]} />
        </group>
      </group>)}
    {/* amplop/cash/kwitansi dressing pos siang */}
    {ex.includes('pos') && <>
      <AmplopUang p={[6.42, 0.6, 5.22]} r={[-0.4, 0.3, 0]} s={1.05} t={t} />
      <CashStack p={[7.5, 0.58, 5.42]} s={0.8} t={t} />
      <KwitansiRS p={[6.68, 0.78, 5.16]} r={[-0.45, 0.1, 0]} s={0.55} t={t} />
      <UangLimaRibu p={[7.22, 0.6, 5.52]} r={[-1.15, 0.3, 0]} s={0.95} t={t} />
      <Panci p={[5.75, 0, 4.35]} s={0.85} t={t} />
      <KeranjangMie p={[8.15, 0, 4.45]} s={0.85} t={t} />
      <TanggaBambu p={[5.72, 0.05, 3.95]} r={[0, 0.15, 0]} s={0.9} t={t} />
    </>}
  </>);
};
export const SetAfter: React.FC<P> = () => null;

// hook/end cards overlay (first 3.4s + end PENUMPANG TERAKHIR)
export const Overlay: React.FC<{rt: number; width: number; height: number}> = ({rt, width, height}) => {
  const k = width / 1080;
  const card = rt < 1.6 ? ['ORDERAN JAM 12', 'PENUMPANG NENEK'] : rt < 3.44 ? ['DIBAYAR UANG', 'TAHUN 1998']
    : rt > 55.85 ? ['PENUMPANG', 'TERAKHIR'] : null;
  if (!card) return null;
  const age = rt < 1.6 ? rt : rt < 3.44 ? rt - 1.6 : rt - 55.85;
  const pop = age < 0.12 ? 0.8 + (age / 0.12) * 0.28 : age < 0.2 ? 1.08 - ((age - 0.12) / 0.08) * 0.08 : 1;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.16, transform: `translateY(-50%) scale(${pop})`, textAlign: 'center', pointerEvents: 'none'}}>
      <div style={{display: 'inline-block', background: '#f6f1e0', border: `${6 * k}px solid #26262e`, borderRadius: 18 * k,
        padding: `${26 * k}px ${44 * k}px`, boxShadow: `0 ${10 * k}px ${24 * k}px rgba(0,0,0,.45)`}}>
        <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: Math.min(76, 900 / (card[0].length * 0.74)) * k, lineHeight: 1.05, color: '#26262e', whiteSpace: 'nowrap'}}>{card[0]}</div>
        <div style={{height: 8 * k, background: '#c2262e', margin: `${14 * k}px 0`}} />
        <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: Math.min(76, 900 / (card[1].length * 0.74)) * k, lineHeight: 1.05, color: '#8c1f28', whiteSpace: 'nowrap'}}>{card[1]}</div>
      </div>
    </div>
  );
};
