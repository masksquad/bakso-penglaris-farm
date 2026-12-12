// v2 KIT GABUNGAN (kit v2 kampung+rig Premium Light Full + legacy ep8/ep9/ep10/base/motion).
// ep10 Bakso Penglaris set: Kampung background + dua warung bakso berdampingan.
// LOCK: warung baik KIRI (banner hijau BAKSO 5 RIBU, etalase penuh, antre),
// warung julid KANAN (spanduk merah, etalase kosong, sepi; rame di s13).
// 44 props: gerobak x2, dandang kukus+uap x3, mangkok, sendok garpu, botol
// kecap/sambal/cuka, kerupuk kaleng, banner flutter x2, bangku, kursi, meja
// panjang x2, buku catatan readable, becak, etalase kosong/penuh, lampu
// gantung ayun, jemuran+celana dalam, pot bunga, motor, sepeda, galon,
// kompor, panci kuah, termos es teh, gelas, tisu, tusuk gigi, kipas angin,
// pohon, pagar, pos ronda, papan harga x2, celengan sedekah x2, nampan
// bakso, keranjang mie, ember cuci, sapu, kucing, uang 5rb, tikar lesehan,
// antrean tali, toples sambal.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
// KIT GABUNGAN v2: legacy ep9/ep10/ep8/base + motion helpers (MERGED-KIT.md)
import {PosRonda, PapanPengumuman, BenderaRT, LampuJalan, KucingTidur, TasIbu, KulkasBaru,
  TVTabung, GerobakSayur, Payung, Sandal, RakSepatu, DrumAir, KotakSampah, TanggaBambu,
  KeranjangBelanja, ToplesKue, GelasTeh, HP, Kalender, JamDinding, LampuTeras, PiringSendok,
  AmplopUang, CashStack, SpandukArisan} from '../../engine/kits/legacy/props-ep9';
import {UangLimaRibu, NampanBakso, KeranjangMie, SendokSayur, ToplesSambalMeja,
  TikarLesehan, AntreanTali, Jemuran10, MangkokBakso, DandangKukus} from '../../engine/kits/legacy/props-ep10';
import {Sack, Crate, PlateFish, Broom} from '../../engine/kits/legacy/props-ep8';
import {Tree, PalmTree, Sign as BaseSign, Scooter, FruitPile, Jerrycan, AcUnit} from '../../engine/kits/legacy/base';
import {idleSway, breath, cryShake, gestureEnv} from '../../engine/kits/legacy/motion';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_bakso_v2/mix.wav', bed: null};
export const useSetData = () => useMemo(() => ({}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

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
type V3 = [number, number, number];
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

const Steam: React.FC<{f: number; p: V3; n?: number; sc?: number}> = ({f, p, n = 5, sc = 1}) => (
  <group position={p}>{Array.from({length: n}, (_, i) => {
    const ph = ((f / 30 * 0.45 + i / n) % 1);
    return <Sp key={i} p={[Math.sin(ph * 5 + i * 2.1) * 0.12 * ph * sc, (0.1 + ph * 0.8) * sc, 0]}
      r={(0.07 + ph * 0.15) * sc} c="#ffffff" o={0.45 * (1 - ph) * Math.min(1, ph * 5)} s={[1, 0.82, 1]} />;
  })}</group>);

const Banner: React.FC<{f: number; p: V3; text: string; sub: string; bg: string; w?: number}> =
  ({f, p, text, sub, bg, w = 3.1}) => {
    const tex = signTex('banner' + text + sub, 1024, 256, (g, W, H) => {
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(14, 14, W - 28, H - 28);
      g.fillStyle = '#fff'; g.textAlign = 'center';
      g.font = `900 ${Math.min(118, 940 / (text.length * 0.62))}px Arial`;
      g.fillText(text, W / 2, 128);
      g.font = 'bold 46px Arial'; g.fillStyle = '#f2e3a0'; g.fillText(sub, W / 2, 202);
    });
    const wave = Math.sin(f / 30 * 2.05 - 0.55) * 0.022;
    return (<group position={p}>
      <Cy p={[-w / 2, 1.55, 0]} r={0.035} h={3.1} c="#8a5a34" />
      <Cy p={[w / 2, 1.55, 0]} r={0.035} h={3.1} c="#8a5a34" />
      <group position={[0, 2.78, 0]} rotation={[wave, 0, wave * 0.6]}>
        <SignCard tex={tex} p={[0, 0, 0]} w={w} h={w * 0.25} />
      </group>
    </group>);
  };

const Dandang: React.FC<{f: number; p: V3; sc?: number}> = ({f, p, sc = 1}) => (
  <group position={p} scale={sc}>
    <Cy p={[0, 0.3, 0]} r={0.34} h={0.6} c="#b8bcc2" />
    <Cy p={[0, 0.62, 0]} r={0.36} h={0.05} c="#9aa0a8" />
    <group position={[0.16, 0.68, 0]} rotation={[0, 0, -0.32]}>
      <mesh geometry={CONE} material={M('#c8ccd2')} position={[0, 0.06, 0]} scale={[0.34, 0.16, 0.34]} castShadow />
      <Sp p={[0, 0.17, 0]} r={0.045} c="#3a3f4a" />
    </group>
    <Steam f={f} p={[-0.08, 0.62, 0]} n={6} />
  </group>);

// proper gerobak bakso: kayu body + panel warna, etalase kaca berbingkai
// (bakso kelihatan), dandang mini, roda kecil ber-jari-jari + kaki penyangga,
// terpal miring di tiang, lampu gantung, papan nama kecil.
const Roda: React.FC<{p: V3; r?: number}> = ({p, r = 0.24}) => (
  <group position={p}>
    <To p={[0, 0, 0]} r={r} c="#22242a" />
    {[0, 1, 2].map((i) => (
      <Cy key={i} p={[0, 0, 0]} r={0.012} h={r * 1.9} c="#8a8f96" rot={[0, 0, i * Math.PI / 3]} />))}
    <Cy p={[0, 0, 0]} r={0.045} h={0.06} c="#5a5f66" rot={[Math.PI / 2, 0, 0]} />
  </group>);
const Gerobak: React.FC<{p: V3; c: string; ry?: number; nama: string}> = ({p, c, ry = 0, nama}) => {
  const tex = signTex('gerobak' + nama, 512, 128, (g, w, h) => {
    g.fillStyle = c; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#fff'; g.font = '900 62px Arial'; g.textAlign = 'center';
    g.fillText(nama, w / 2, 86);
  });
  return (
  <group position={p} rotation={[0, ry, 0]}>
    {/* body kayu + panel depan warna + lis */}
    <B p={[0, 0.6, 0]} s={[1.5, 0.68, 0.7]} c="#9a6a3e" />
    <B p={[0, 0.62, 0.36]} s={[1.42, 0.56, 0.03]} c={c} />
    <B p={[0, 0.97, 0]} s={[1.58, 0.06, 0.78]} c="#6e4a26" />
    <SignCard tex={tex} p={[0, 0.66, 0.385]} w={1.05} h={0.26} />
    {/* etalase kaca berbingkai kayu, bakso + mie di dalam */}
    <B p={[-0.4, 1.3, 0]} s={[0.66, 0.54, 0.58]} c="#cfe4dc" o={0.28} />
    {[[-0.72, -0.28], [-0.08, -0.28], [-0.72, 0.28], [-0.08, 0.28]].map(([x, z], i) => (
      <B key={i} p={[x, 1.3, z]} s={[0.045, 0.58, 0.045]} c="#6e4a26" />))}
    <B p={[-0.4, 1.6, 0]} s={[0.72, 0.05, 0.64]} c={c} />
    <B p={[-0.4, 1.06, 0]} s={[0.62, 0.04, 0.52]} c="#c8ccd2" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Sp key={i} p={[-0.58 + (i % 3) * 0.18, 1.14, -0.1 + Math.floor(i / 3) * 0.2]} r={0.07}
        c={['#a85a3a', '#8a4a2e', '#c96a3a'][i % 3]} />))}
    <Sp p={[-0.4, 1.36, 0.08]} r={0.13} c="#f2d98a" s={[1.25, 0.55, 1]} />
    {/* dandang mini di sisi kanan meja gerobak */}
    <Cy p={[0.42, 1.18, 0]} r={0.21} h={0.36} c="#b8bcc2" />
    <Cy p={[0.42, 1.38, 0]} r={0.22} h={0.035} c="#9aa0a8" />
    <group position={[0.52, 1.42, 0]} rotation={[0, 0, -0.3]}>
      <mesh geometry={CONE} material={M('#c8ccd2')} position={[0, 0.05, 0]} scale={[0.21, 0.1, 0.21]} castShadow />
      <Sp p={[0, 0.12, 0]} r={0.035} c="#3a3f4a" />
    </group>
    {/* roda kecil ber-jari-jari + kaki penyangga + gagang dorong */}
    <Roda p={[-0.5, 0.24, 0.38]} />
    <Roda p={[0.5, 0.24, 0.38]} />
    <Cy p={[-0.62, 0.16, -0.28]} r={0.028} h={0.34} c="#5a4630" rot={[0.15, 0, 0.1]} />
    <Cy p={[0.62, 0.16, -0.28]} r={0.028} h={0.34} c="#5a4630" rot={[0.15, 0, -0.1]} />
    <Cy p={[0.92, 0.72, -0.22]} r={0.024} h={0.5} c="#6a4a2c" rot={[0, 0, 1.15]} />
    <Cy p={[0.92, 0.72, 0.22]} r={0.024} h={0.5} c="#6a4a2c" rot={[0, 0, 1.15]} />
    {/* terpal miring di 4 tiang + lampu gantung */}
    {[[-0.72, -0.32], [0.72, -0.32], [-0.72, 0.32], [0.72, 0.32]].map(([x, z], i) => (
      <Cy key={i} p={[x, 1.45, z]} r={0.026} h={0.95} c="#6a4a2c" />))}
    <group position={[0, 1.98, 0]} rotation={[0.1, 0, 0.03]}>
      <B p={[0, 0, 0]} s={[1.72, 0.035, 0.95]} c={c} />
      <B p={[0, -0.045, 0.44]} s={[1.72, 0.07, 0.02]} c="#f2e3a0" />
    </group>
    <Cy p={[0.3, 1.78, 0.3]} r={0.01} h={0.22} c="#22242a" />
    <Sp p={[0.3, 1.64, 0.3]} r={0.05} c="#ffe9a8" />
  </group>);
};

const Etalase: React.FC<{p: V3; penuh: boolean; c: string}> = ({p, penuh, c}) => (
  <group position={p}>
    <B p={[0, 0.45, 0]} s={[1.4, 0.9, 0.58]} c="#9a6a3e" />
    <B p={[0, 1.14, 0]} s={[1.4, 0.52, 0.54]} c="#dfe8e4" o={0.25} />
    <B p={[0, 1.43, 0]} s={[1.46, 0.06, 0.6]} c={c} />
    {penuh ? [-0.45, 0, 0.45].map((x, i) => (
      <group key={i} position={[x, 0.93, 0]}>
        <B p={[0, 0.02, 0]} s={[0.4, 0.04, 0.42]} c="#c8ccd2" />
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <Sp key={j} p={[-0.12 + (j % 3) * 0.12, 0.075, -0.09 + Math.floor(j / 3) * 0.18]} r={0.052}
            c={['#a85a3a', '#8a4a2e', '#c96a3a'][j % 3]} />
        ))}
      </group>))
      : <><B p={[-0.3, 0.96, 0]} s={[0.4, 0.03, 0.42]} c="#a8adb4" />
        <Sp p={[0.32, 0.98, 0.05]} r={0.06} c="#8a6a4a" s={[1.1, 0.6, 0.9]} /></>}
  </group>);

const Mangkok: React.FC<{f: number; p: V3}> = ({f, p}) => (
  <group position={p}>
    <Cy p={[0, 0.045, 0]} r={0.105} h={0.09} c="#f2ead8" />
    <Cy p={[0, 0.085, 0]} r={0.092} h={0.015} c="#d9a45a" />
    <Sp p={[-0.04, 0.105, 0.02]} r={0.035} c="#8a4a2e" />
    <Sp p={[0.035, 0.105, -0.03]} r={0.032} c="#a85a3a" />
    <Sp p={[-0.01, 0.1, -0.055]} r={0.03} c="#3f7a3a" s={[1.2, 0.5, 1]} />
    <Steam f={f} p={[0, 0.1, 0]} n={3} sc={0.5} />
  </group>);

const Botol: React.FC<{p: V3; c: string; label: string; cap: string}> = ({p, c, label, cap}) => {
  const tex = signTex('botol' + label, 128, 160, (g, w, h) => {
    g.fillStyle = '#f6efdc'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#a02c2c'; g.font = 'bold 30px Arial'; g.textAlign = 'center';
    g.fillText(label, w / 2, 82);
  });
  return (<group position={p}>
    <Cy p={[0, 0.11, 0]} r={0.042} h={0.22} c={c} />
    <mesh geometry={CONE} material={M(c)} position={[0, 0.245, 0]} scale={[0.042, 0.05, 0.042]} />
    <Cy p={[0, 0.285, 0]} r={0.02} h={0.035} c={cap} />
    <SignCard tex={tex} p={[0, 0.11, 0.044]} w={0.062} h={0.078} />
  </group>);
};

const Bangku: React.FC<{p: V3; c: string; ry?: number; kursi?: boolean}> = ({p, c, ry = 0, kursi}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 0.42, 0]} s={[0.34, 0.04, 0.32]} c={c} />
    {[[-0.13, -0.12], [0.13, -0.12], [-0.13, 0.12], [0.13, 0.12]].map(([x, z], i) => (
      <B key={i} p={[x, 0.2, z]} s={[0.045, 0.42, 0.045]} c={c} />))}
    {kursi && <B p={[0, 0.72, -0.16]} s={[0.34, 0.5, 0.035]} c={c} r={[-0.1, 0, 0]} />}
  </group>);

const Meja: React.FC<{f: number; p: V3; bowls: number}> = ({f, p, bowls}) => (
  <group position={p}>
    <B p={[0, 0.72, 0]} s={[2.3, 0.06, 0.72]} c="#a87a4a" />
    {[[-1.0, -0.28], [1.0, -0.28], [-1.0, 0.28], [1.0, 0.28]].map(([x, z], i) => (
      <B key={i} p={[x, 0.35, z]} s={[0.07, 0.7, 0.07]} c="#6e4a26" />))}
    {Array.from({length: bowls}, (_, i) => (
      <group key={i}>
        <Mangkok f={f} p={[-0.85 + i * 0.55, 0.75, 0.08]} />
        <Cy p={[-0.68 + i * 0.55, 0.76, 0.2]} r={0.008} h={0.16} c="#a8adb4" rot={[Math.PI / 2, 0, 0.4]} />
        <group position={[-0.98 + i * 0.55, 0.75, -0.18]}>
          <Cy p={[0, 0.07, 0]} r={0.045} h={0.14} c="#dfe8e4" o={0.4} />
          <Cy p={[0, 0.06, 0]} r={0.04} h={0.11} c="#b45a1c" o={0.92} />
          <Cy p={[0.03, 0.16, 0]} r={0.006} h={0.16} c="#c2264a" rot={[0, 0, -0.25]} />
        </group>
      </group>))}
    <Botol p={[0.95, 0.75, -0.15]} c="#2a1608" label="KECAP" cap="#c2262c" />
    <Botol p={[1.08, 0.75, 0.05]} c="#c2262c" label="SAMBAL" cap="#e8b81c" />
    <Botol p={[0.82, 0.75, 0.14]} c="#dfe8d8" label="CUKA" cap="#2e7a3a" />
    <group position={[0.55, 0.75, -0.2]}>
      <Cy p={[0, 0.06, 0]} r={0.055} h={0.12} c="#dfe8e4" o={0.45} />
      <Cy p={[0, 0.05, 0]} r={0.048} h={0.09} c="#a81c1c" />
    </group>
    <B p={[-0.2, 0.8, -0.22]} s={[0.22, 0.09, 0.12]} c="#5a8ac9" />
    <B p={[-0.2, 0.87, -0.22]} s={[0.1, 0.05, 0.02]} c="#ffffff" r={[0, 0, 0.15]} />
    <group position={[0.3, 0.75, 0.22]}>
      <Cy p={[0, 0.04, 0]} r={0.032} h={0.08} c="#dfe8e4" o={0.5} />
      <Cy p={[0, 0.085, 0]} r={0.034} h={0.012} c="#c2262c" />
    </group>
    <group position={[-1.32, 0, 0.25]}>
      <B p={[0, 0.26, 0]} s={[0.34, 0.52, 0.34]} c="#2e6ea8" />
      <B p={[0, 0.26, 0.175]} s={[0.28, 0.44, 0.012]} c="#dfe8e4" o={0.35} />
      {[[0, 0.14], [-0.07, 0.3], [0.07, 0.32], [0, 0.44]].map(([x, y], i) => (
        <Sp key={i} p={[x, y, 0.1]} r={0.075} c="#f2e3c2" s={[1, 0.85, 0.55]} />))}
      <Cy p={[0, 0.545, 0]} r={0.13} h={0.045} c="#c2262c" />
    </group>
  </group>);

const Buku: React.FC<{p: V3; r?: V3; sc?: number}> = ({p, r = [0, 0, 0], sc = 1}) => {
  const tex = signTex('buku-catatan', 768, 960, (g, w, h) => {
    g.fillStyle = '#fdf8ea'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1c7a3a'; g.fillRect(0, 0, w, 120);
    g.fillStyle = '#fff'; g.font = 'bold 58px Arial'; g.textAlign = 'center';
    g.fillText('BUKU CATATAN', w / 2, 80);
    g.textAlign = 'left'; g.fillStyle = '#a02c2c'; g.font = 'bold 64px Arial';
    g.fillText('JUMAT: 100 PORSI', 48, 232); g.fillText('GRATIS', 48, 312);
    g.fillStyle = '#1c4a7a'; g.font = 'bold 56px Arial';
    g.fillText('ANAK YATIM +', 48, 416); g.fillText('TUKANG BECAK', 48, 488);
    g.fillStyle = '#333'; g.font = '40px Arial';
    ['Jumat lalu .... 100 ✓', 'Jumat ini ..... 100 ✓', 'Jumat depan ... 100', 'Sedekah, bukan', 'penglaris.'].forEach((s, i) => {
      g.fillText(s, 48, 592 + i * 68);
      g.strokeStyle = '#d8cbb0'; g.beginPath(); g.moveTo(40, 608 + i * 68); g.lineTo(w - 40, 608 + i * 68); g.stroke();
    });
  });
  return (<group position={p} rotation={r} scale={sc}>
    <B p={[0, 0, -0.012]} s={[0.52, 0.66, 0.03]} c="#1c7a3a" />
    <SignCard tex={tex} p={[0, 0, 0.006]} w={0.48} h={0.6} />
  </group>);
};

const Celengan: React.FC<{p: V3}> = ({p}) => {
  const tex = signTex('celengan', 256, 192, (g, w, h) => {
    g.fillStyle = '#1c7a3a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.font = 'bold 44px Arial'; g.textAlign = 'center';
    g.fillText('SEDEKAH', w / 2, 84); g.font = '32px Arial'; g.fillText('seikhlasnya', w / 2, 136);
  });
  return (<group position={p}>
    <B p={[0, 0.16, 0]} s={[0.3, 0.32, 0.24]} c="#14552a" />
    <B p={[0, 0.33, 0]} s={[0.16, 0.02, 0.035]} c="#0c2e16" />
    <SignCard tex={tex} p={[0, 0.16, 0.125]} w={0.26} h={0.195} />
    <Cy p={[0.05, 0.37, 0]} r={0.035} h={0.008} c="#e8c45a" rot={[Math.PI / 2.4, 0, 0]} />
  </group>);
};

const PapanHarga: React.FC<{p: V3; ry?: number; gratis?: boolean}> = ({p, ry = 0, gratis}) => {
  const tex = signTex('harga' + gratis, 512, 640, (g, w, h) => {
    g.fillStyle = '#20242e'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#f2e3a0'; g.lineWidth = 4; g.strokeRect(16, 16, w - 32, h - 32);
    g.fillStyle = '#f2e3a0'; g.textAlign = 'center'; g.font = 'bold 60px Arial';
    g.fillText('DAFTAR HARGA', w / 2, 96);
    g.fillStyle = '#fff'; g.font = '46px Arial';
    [['Bakso biasa', '5rb'], ['Bakso urat', '8rb'], ['Es teh', '3rb'], ['Kerupuk', '1rb']].forEach(([a, b], i) => {
      g.textAlign = 'left'; g.fillText(a, 48, 200 + i * 82);
      g.textAlign = 'right'; g.fillText(b, w - 48, 200 + i * 82);
    });
    if (gratis) { g.fillStyle = '#7ae89a'; g.font = 'bold 52px Arial'; g.textAlign = 'center'; g.fillText('JUMAT GRATIS!', w / 2, 580); }
  });
  return (<group position={p} rotation={[0, ry, 0]}>
    <B p={[-0.34, 0.5, -0.03]} s={[0.06, 1.0, 0.06]} c="#6e4a26" />
    <B p={[0.34, 0.5, -0.03]} s={[0.06, 1.0, 0.06]} c="#6e4a26" />
    <B p={[0, 1.05, 0]} s={[0.92, 1.15, 0.05]} c="#8a5a34" />
    <SignCard tex={tex} p={[0, 1.05, 0.032]} w={0.84} h={1.05} />
  </group>);
};

// becak penumpang: jok + sandaran empuk, bak kaki, roda ber-jari-jari,
// kap terpal miring ber-rumbai, sadel + setang pengayuh di belakang.
const Becak: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <B p={[0, 0.38, 0.18]} s={[0.95, 0.34, 0.62]} c="#2e6ea8" />
    <B p={[0, 0.6, 0.28]} s={[0.98, 0.13, 0.5]} c="#a83a32" />
    <B p={[0, 0.92, 0.5]} s={[0.98, 0.52, 0.13]} c="#a83a32" r={[0.1, 0, 0]} />
    <B p={[0, 0.92, 0.44]} s={[0.86, 0.4, 0.04]} c="#c2544a" r={[0.1, 0, 0]} />
    <B p={[-0.5, 0.72, 0.3]} s={[0.07, 0.3, 0.5]} c="#8a3a2e" />
    <B p={[0.5, 0.72, 0.3]} s={[0.07, 0.3, 0.5]} c="#8a3a2e" />
    <B p={[0, 0.22, -0.18]} s={[0.8, 0.05, 0.3]} c="#3a3f4a" />
    {[-0.52, 0.52].map((x, i) => (
      <group key={i} position={[x, 0.3, 0.28]} rotation={[0, Math.PI / 2, 0]}>
        <To p={[0, 0, 0]} r={0.29} c="#22242a" />
        {[0, 1, 2].map((j) => (
          <Cy key={j} p={[0, 0, 0]} r={0.011} h={0.55} c="#8a8f96" rot={[0, 0, j * Math.PI / 3]} />))}
        <Cy p={[0, 0, 0]} r={0.04} h={0.06} c="#5a5f66" rot={[Math.PI / 2, 0, 0]} />
      </group>))}
    <group position={[0, 0.3, 1.28]} rotation={[0, Math.PI / 2, 0]}>
      <To p={[0, 0, 0]} r={0.29} c="#22242a" />
      {[0, 1, 2].map((j) => (
        <Cy key={j} p={[0, 0, 0]} r={0.011} h={0.55} c="#8a8f96" rot={[0, 0, j * Math.PI / 3]} />))}
      <Cy p={[0, 0, 0]} r={0.04} h={0.06} c="#5a5f66" rot={[Math.PI / 2, 0, 0]} />
    </group>
    <Cy p={[0, 0.58, 1.02]} r={0.028} h={0.66} c="#3a3f4a" rot={[-0.5, 0, 0]} />
    <Cy p={[0, 0.94, 0.82]} r={0.02} h={0.52} c="#22242a" rot={[0, 0, Math.PI / 2]} />
    <B p={[0, 0.76, 1.0]} s={[0.4, 0.07, 0.28]} c="#22242a" />
    <Cy p={[0, 0.62, 1.0]} r={0.025} h={0.24} c="#3a3f4a" />
    <group position={[0, 1.58, 0.34]} rotation={[0.3, 0, 0]}>
      <B p={[0, 0, 0]} s={[1.12, 0.04, 0.82]} c="#e8b81c" />
      <B p={[0, -0.05, -0.4]} s={[1.12, 0.08, 0.02]} c="#c2262c" />
      {[-0.45, -0.27, -0.09, 0.09, 0.27, 0.45].map((x, i) => (
        <Sp key={i} p={[x, -0.1, -0.4]} r={0.035} c="#f2e3a0" s={[1, 1.25, 0.6]} />))}
    </group>
    <Cy p={[-0.48, 1.18, 0.54]} r={0.024} h={0.9} c="#6a4a2c" rot={[0.18, 0, 0]} />
    <Cy p={[0.48, 1.18, 0.54]} r={0.024} h={0.9} c="#6a4a2c" rot={[0.18, 0, 0]} />
    <Sp p={[0, 0.52, -0.42]} r={0.055} c="#f2e3a0" />
  </group>);

const Stall: React.FC<{x: number; wall: string; roof: string; children?: React.ReactNode}> = ({x, wall, roof, children}) => (
  <group position={[x, 0, 3.5]}>
    <B p={[0, 1.35, -0.95]} s={[3.1, 2.7, 0.16]} c={wall} />
    <B p={[-1.52, 1.35, 0]} s={[0.14, 2.7, 1.9]} c={wall} />
    <B p={[1.52, 1.35, 0]} s={[0.14, 2.7, 1.9]} c={wall} />
    {[-1.45, 1.45].map((px, i) => <Cy key={i} p={[px, 1.47, 0.92]} r={0.06} h={2.95} c="#6a4a2c" />)}
    <B p={[0, 3.12, -0.1]} s={[3.7, 0.09, 2.9]} c={roof} r={[-0.14, 0, 0]} />
    <group position={[-0.85, 1.95, -0.85]}>
      <B p={[0, 0, 0]} s={[0.95, 1.05, 0.06]} c="#efe6d2" />
      <B p={[0, 0, 0.04]} s={[0.8, 0.9, 0.02]} c="#9fc4e0" />
    </group>
    {children}
  </group>);

const Lampu: React.FC<{f: number; p: V3; on: boolean}> = ({f, p, on}) => {
  const sway = Math.sin(f / 30 * 2.05 - 0.4) * 0.07;
  return (<group position={p} rotation={[sway, 0, sway * 0.7]}>
    <Cy p={[0, -0.3, 0]} r={0.012} h={0.6} c="#22242a" />
    <mesh geometry={CONE} material={M('#2e7a3a')} position={[0, -0.62, 0]} scale={[0.16, 0.14, 0.16]} rotation={[Math.PI, 0, 0]} />
    <Sp p={[0, -0.72, 0]} r={0.055} c={on ? '#ffe9a8' : '#9aa0a8'} />
    {on && <pointLight position={[0, -0.75, 0.1]} intensity={2.2} distance={4.5} color="#ffd9a0" />}
  </group>);
};


// ---- legacy dressing: lived-in kampung layer (peripheral, never blocks subjects) ----
const LegacyDressing: React.FC<{f: number; extra: string[]}> = ({f, extra}) => {
  const t = f / 30;
  const jumat = extra.includes('jumat'), malu = extra.includes('malu');
  return (<>
    {/* background kampung: pos ronda, papan RT, bendera, pohon, spanduk arisan jauh */}
    <PosRonda p={[-6.4, 0, 3.4]} r={[0, 0.5, 0]} s={0.85} t={t} />
    <PapanPengumuman p={[-4.75, 0, 4.05]} r={[0, 0.42, 0]} s={0.9} t={t} />
    <BenderaRT p={[0.05, 0, 2.35]} s={0.95} t={t} />
    <SpandukArisan p={[-5.9, 0.4, 1.9]} r={[0, 0.35, 0]} w={3.0} t={t} />
    <Tree pos={[6.7, 0, 1.9]} s={0.55} />
    <PalmTree pos={[-6.5, 0, 1.9]} s={0.7} />
    <BaseSign lines={['RT 05', 'RW 02']} pos={[-4.55, 1.15, 3.1]} w={0.95} h={0.55} rotY={0.4} bg="#1c7a3a" fg="#ffffff" />
    <LampuJalan p={[-4.5, 0, 5.75]} r={[0, -1.15, 0]} s={0.92} t={t} />
    <LampuJalan p={[5.75, 0, 3.3]} r={[0, -1.85, 0]} s={0.92} t={t} on />
    <Jemuran10 p={[6.35, 0, 4.15]} r={[0, -0.2, 0]} w={2.1} t={t} />
    <GerobakSayur p={[6.45, 0, 6.1]} r={[0, -0.32, 0]} s={0.92} t={t} />
    <Scooter pos={[-5.85, 0, 7.7]} rotY={0.2} />
    <FruitPile pos={[6.85, 0, 5.35]} n={10} />
    {/* warung kiri (rame): kulkas, kalender+jam di dinding, rak sepatu, karung, crate */}
    <KulkasBaru p={[-3.28, 0, 2.95]} r={[0, 0.22, 0]} s={0.78} t={t} />
    <Kalender p={[-1.15, 1.85, 2.62]} s={0.85} t={t} />
    <JamDinding p={[-2.85, 2.15, 2.62]} s={0.8} t={t} />
    <LampuTeras p={[-0.55, 2.35, 2.7]} t={t} on />
    <AcUnit pos={[3.35, 2.3, 2.68]} rotY={0} on />
    <RakSepatu p={[-4.15, 0, 4.85]} r={[0, 0.5, 0]} s={0.9} t={t} />
    <Sack pos={[-4.35, 0, 5.55]} s={0.95} />
    <Sack pos={[-4.05, 0, 5.85]} s={0.8} color="#8a7a52" />
    <Crate pos={[4.4, 0, 5.25]} s={0.95} rotY={-0.4} />
    <PlateFish pos={[4.4, 0.52, 5.25]} />
    <DrumAir p={[4.65, 0, 4.35]} s={0.9} t={t} />
    <KotakSampah p={[-4.55, 0, 6.75]} s={0.95} t={t} />
    <Jerrycan pos={[4.15, 0, 6.35]} rotY={-0.4} s={0.9} />
    <TanggaBambu p={[3.95, 0, 3.15]} r={[0, -0.35, 0]} s={0.9} t={t} />
    <Broom pos={[3.62, 0, 4.55]} sweep={Math.sin(t * 1.4) * 0.25} />
    {/* meja/gerobak detail legacy */}
    <ToplesKue p={[-1.55, 0.75, 6.32]} s={0.9} t={t} />
    <GelasTeh p={[-2.85, 0.75, 6.0]} s={0.95} t={t} />
    <PiringSendok p={[2.75, 0.75, 6.05]} s={0.95} t={t} />
    <HP p={[1.85, 0.78, 6.3]} r={[-1.2, 0.3, 0]} s={0.9} t={t} />
    <UangLimaRibu p={[-1.95, 1.06, 5.32]} r={[-0.5, 0.25, 0]} s={1.15} t={t} />
    <NampanBakso p={[-3.15, 0.75, 6.25]} r={[0, 0.35, 0]} s={0.95} t={t} />
    <KeranjangMie p={[-3.55, 0, 5.65]} s={0.95} t={t} />
    <SendokSayur p={[-2.02, 1.32, 5.02]} r={[0.5, 0, -0.7]} s={1.0} t={t} />
    <ToplesSambalMeja p={[-1.35, 0.75, 5.98]} s={0.95} t={t} />
    <TasIbu p={[-2.15, 0.46, 7.02]} r={[0, -0.3, 0]} s={0.85} c="#7a4a9a" t={t} />
    <KeranjangBelanja p={[0.95, 0, 7.85]} r={[0, 0.4, 0]} s={0.95} t={t} />
    <Sandal p={[-0.95, 0.02, 7.45]} r={[0, -2.54, 0]} c="#c2262c" t={t} />
    <Sandal p={[1.15, 0.02, 6.75]} r={[0, 2.24, 0]} c="#2e6ea8" t={t} />
    <TikarLesehan p={[-1.6, 0.015, 8.75]} r={[0, 0.12, 0]} w={2.4} d={1.4} t={t} />
    <AntreanTali p={[-0.15, 0, 5.05]} r={[0, 1.25, 0]} w={1.7} t={t} />
    {/* warung kanan sepi: TV sinetron nyala, payung nganggur (idle sway motion.ts) */}
    <TVTabung p={[2.95, 0.42, 2.95]} r={[0, -0.18, 0]} s={0.85} t={t} />
    <group position={[1.15, 0, 3.15]} rotation={[idleSway(t, 3) * 0.03, 0, idleSway(t, 5) * 0.04]}>
      <Payung p={[0, 0, 0]} c="#c2264a" t={t} />
    </group>
    <KucingTidur p={[0.35, 0.02, 8.55]} r={[0, 0.7, 0]} s={1.05} t={t} />
    {/* Jumat peak: amplop + tumpukan uang sedekah + mangkok ekstra di tikar */}
    {jumat && (<>
      <AmplopUang p={[-1.15, 0.78, 6.35]} r={[-0.4, 0.3, 0]} s={1.25} t={t} />
      <CashStack p={[-2.9, 1.04, 5.3]} s={0.95} t={t} />
      <MangkokBakso p={[-1.9, 0.05, 8.6]} s={1.15} t={t} />
      <MangkokBakso p={[-1.25, 0.05, 8.85]} s={1.15} t={t} />
      <DandangKukus p={[-3.65, 0, 6.9]} s={0.85} t={t} />
    </>)}
    {/* malu: air mata + keringat pakjulid, goyang cryShake (drawBaru cry language) */}
    {malu && (<group position={[0.55 + cryShake(t, 0) * 0.02, 1.52 + breath(t, 2) * 0.012, 5.72]}>
      {[-0.17, 0.17].map((x, i) => (
        <Sp key={i} p={[x, -0.06 - ((t * 0.9 + i * 0.5) % 0.55), 0.05]} r={0.032} c="#7ab8e8" o={0.9} s={[0.8, 1.35, 0.8]} />))}
      <Sp p={[0.3, 0.22, 0]} r={0.04} c="#a8d4f0" o={0.9} s={[0.8, 1.3, 0.8]} />
    </group>)}
    {/* gesture pop: bintang sedekah di celengan kiri tiap ~4 dtk */}
    <group position={[-3.05, 1.55 + gestureEnv(t % 4, 0.2) * 0.14, 5.2]} rotation={[0, t * 1.2, 0]}>
      <Sp p={[0, 0, 0]} r={0.055} c="#f2c94c" s={[1, 1.5, 0.45]} />
    </group>
  </>);
};

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const rightRame = st.extra.includes('rightrame');
  const celana = st.extra.includes('celana');
  return (<>
    <Kampung tod={tod} />
    <LegacyDressing f={f} extra={st.extra} />
    <Stall x={-2.0} wall="#a87a4a" roof="#8a4a32">
      <Banner f={f} p={[0, 0.15, 1.05]} text="BAKSO 5 RIBU" sub="KENYANG • MURAH • RAME" bg="#1c7a3a" />
      <Etalase p={[-0.72, 0, 0.15]} penuh c="#2e7a3a" />
      <group position={[0.85, 0, -0.55]}>
        <B p={[0, 0.14, 0]} s={[0.42, 0.28, 0.42]} c="#3a6e5a" />
        <mesh geometry={CONE} material={M('#4a8ae8', 0.85)} position={[0, 0.36, 0]} scale={[0.11, 0.12, 0.11]} />
      </group>
      <Dandang f={f} p={[0.85, 0.32, -0.55]} sc={0.92} />
      <group position={[0.2, 0.55, -0.7]}>
        <Cy p={[0, 0.17, 0]} r={0.24} h={0.34} c="#a8adb4" />
        <Cy p={[0, 0.345, 0]} r={0.22} h={0.015} c="#c98a3a" />
        <Cy p={[0.14, 0.48, 0]} r={0.014} h={0.34} c="#8a8f96" rot={[0, 0, -0.5]} />
        <Steam f={f} p={[0, 0.36, 0]} n={4} sc={0.8} />
      </group>
      <B p={[0.2, 0.27, -0.7]} s={[0.7, 0.55, 0.6]} c="#8a6844" />
      <group position={[-0.75, 1.5, 0.1]}>
        <B p={[0, 0.025, 0]} s={[0.52, 0.05, 0.38]} c="#c8ccd2" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Sp key={i} p={[-0.18 + (i % 4) * 0.12, 0.085, -0.09 + Math.floor(i / 4) * 0.18]} r={0.052} c={i % 2 ? '#a85a3a' : '#8a4a2e'} />))}
      </group>
      <group position={[1.2, 0, 0.4]}>
        <Cy p={[0, 0.13, 0]} r={0.2} h={0.26} c="#c9a86a" />
        <Sp p={[0, 0.28, 0]} r={0.17} c="#f2d98a" s={[1, 0.45, 1]} />
      </group>
      <group position={[-1.25, 0, -0.6]}>
        <Cy p={[0, 0.24, 0]} r={0.16} h={0.48} c="#7ab8d9" o={0.85} />
        <Cy p={[0, 0.59, 0]} r={0.045} h={0.06} c="#2e6ea8" />
      </group>
      <Lampu f={f} p={[-0.7, 3.0, 0.6]} on />
      <Lampu f={f} p={[0.8, 3.0, 0.6]} on />
      <group position={[1.32, 0, -0.1]} rotation={[0, -0.5, 0]}>
        <Cy p={[0, 0.03, 0]} r={0.2} h={0.06} c="#3a3f4a" />
        <Cy p={[0, 0.55, 0]} r={0.03} h={1.0} c="#6a6f76" />
        <group position={[0, 1.18, 0]} rotation={[0, Math.sin(f / 30 * 0.7) * 0.45, 0]}>
          <To p={[0, 0, 0.02]} r={0.3} c="#8a8f96" />
          <group rotation={[0, 0, f / 30 * 14]}>
            {[0, 1, 2].map((i) => (
              <Sp key={i} p={[Math.cos(i * 2.09) * 0.15, Math.sin(i * 2.09) * 0.15, 0]} r={0.13} c="#c8d4dc" o={0.8} s={[1, 0.62, 0.18]} />))}
          </group>
        </group>
      </group>
    </Stall>
    <Gerobak p={[-2.45, 0, 4.95]} c="#2e7a3a" ry={0.1} nama="BAKSO 5 RIBU" />
    <Dandang f={f} p={[-2.0, 1.03, 5.0]} sc={0.8} />
    <Celengan p={[-3.05, 1.03, 5.15]} />
    <PapanHarga p={[-3.85, 0, 5.3]} ry={0.35} gratis />
    <Meja f={f} p={[-2.15, 0, 6.15]} bowls={3} />
    <Bangku p={[-3.3, 0, 6.95]} c="#2e6ea8" ry={0.3} />
    <Bangku p={[-2.15, 0, 7.0]} c="#c2262c" ry={-0.2} />
    <Bangku p={[-0.85, 0, 6.95]} c="#3a8a4a" ry={2.96} kursi />
    <group position={[-0.75, 0, 5.6]} rotation={[0, 1.15, 0]}>
      {[-0.85, 0.85].map((x, i) => (
        <group key={i}><Cy p={[x, 0.45, 0]} r={0.03} h={0.9} c="#8a8f96" /><Sp p={[x, 0.93, 0]} r={0.05} c="#c9a227" />
          <Cy p={[x, 0.03, 0]} r={0.14} h={0.06} c="#3a3f4a" /></group>))}
      <Cy p={[0, 0.8, 0]} r={0.022} h={1.7} c="#c2262c" rot={[0, 0, Math.PI / 2]} />
    </group>
    <group position={[-3.5, 0, 6.4]}>
      <Cy p={[0, 0.19, 0]} r={0.23} h={0.38} c="#2e6ea8" />
      <Cy p={[0, 0.35, 0]} r={0.21} h={0.02} c="#a8d4e8" o={0.9} />
      <Cy p={[-0.07, 0.4, 0.03]} r={0.09} h={0.07} c="#f2ead8" />
    </group>
    <group position={[-1.15, 0, 5.3]}>
      <Cy p={[0, 0.3, 0]} r={0.21} h={0.6} c="#d98a2e" o={0.9} />
      <Cy p={[0, 0.63, 0]} r={0.22} h={0.06} c="#c2262c" />
      <B p={[0, 0.12, 0.22]} s={[0.07, 0.09, 0.06]} c="#f2ead8" />
    </group>
    <group position={[-3.3, 0, 7.6]} rotation={[0, 0.7, 0]}>
      <Sp p={[0, 0.11, 0]} r={0.19} c="#e86a17" s={[1.25, 0.62, 0.95]} />
      <Sp p={[0.2, 0.13, 0.05]} r={0.11} c="#e86a17" />
      <mesh geometry={CONE} material={M('#e86a17')} position={[0.15, 0.25, 0]} scale={[0.04, 0.08, 0.04]} />
      <mesh geometry={CONE} material={M('#e86a17')} position={[0.25, 0.25, 0.1]} scale={[0.04, 0.08, 0.04]} />
    </group>
    <Stall x={2.0} wall="#96683c" roof="#7a3a2e">
      <Banner f={f} p={[0, 0.15, 1.05]} text="BAKSO PAK JULID"
        sub={rightRame ? 'JUMAT GRATIS JUGA!' : 'SEJAK DULU • TETAP ENAK'} bg="#a83a32" />
      <Etalase p={[0.72, 0, 0.15]} penuh={rightRame} c="#a83a32" />
      <B p={[-0.85, 0.14, -0.55]} s={[0.42, 0.28, 0.42]} c="#3a6e5a" />
      <Dandang f={f} p={[-0.85, 0.32, -0.55]} sc={0.92} />
      <group position={[1.25, 0, -0.6]}>
        <Cy p={[0, 0.24, 0]} r={0.16} h={0.48} c="#7ab8d9" o={0.85} />
        <Cy p={[0, 0.59, 0]} r={0.045} h={0.06} c="#2e6ea8" />
      </group>
      <Lampu f={f} p={[0, 3.0, 0.6]} on={rightRame} />
      <group position={[1.32, 0, 0.5]}>
        <Cy p={[0, 0.62, 0]} r={0.016} h={1.05} c="#a87a4a" rot={[0, 0, 0.18]} />
        <mesh geometry={CONE} material={M('#d9b45a')} position={[-0.1, 0.14, 0]} scale={[0.11, 0.34, 0.06]} rotation={[0, 0, 0.18]} />
      </group>
    </Stall>
    <Gerobak p={[2.55, 0, 4.95]} c="#a83a32" ry={-0.08} nama="BAKSO JULID" />
    {rightRame && <Celengan p={[1.95, 1.03, 5.15]} />}
    <PapanHarga p={[3.95, 0, 5.3]} ry={-0.35} gratis={rightRame} />
    <Meja f={f} p={[2.2, 0, 6.15]} bowls={rightRame ? 3 : 0} />
    <Bangku p={[1.45, 0, 6.95]} c="#8a8f96" ry={0.9} />
    <Bangku p={[2.2, 0, 7.02]} c="#5a7a8a" ry={-0.7} />
    <Bangku p={[2.95, 0, 6.95]} c="#7a6a5a" ry={3.32} kursi />
    <Buku p={[-1.32, 1.02, 6.05]} r={[-0.42, 0.15, 0]} sc={1.5} />
    <B p={[-2.75, 0.76, 6.35]} s={[0.3, 0.012, 0.15]} c="#c9a86a" r={[0, 0.4, 0]} />
    <Becak p={[-5.4, 0, 8.6]} ry={-1.35} />
    <group position={[-4.15, 0, 7.9]} rotation={[0, -0.3, 0]}>
      <To p={[-0.52, 0.3, 0]} r={0.29} c="#22242a" /><To p={[0.55, 0.3, 0]} r={0.29} c="#22242a" />
      <B p={[-0.05, 0.52, 0]} s={[0.85, 0.16, 0.24]} c="#7a2e2e" r={[0, 0, 0.06]} />
      <B p={[-0.28, 0.68, 0]} s={[0.55, 0.09, 0.26]} c="#22242a" />
      <B p={[0.38, 0.62, 0]} s={[0.3, 0.34, 0.2]} c="#7a2e2e" r={[0, 0, -0.25]} />
      <Sp p={[0.56, 0.82, 0]} r={0.07} c="#f2e3a0" s={[0.7, 1, 1]} />
    </group>
    <group position={[4.5, 0, 5.9]} rotation={[0, 0.12, 0]}>
      <To p={[-0.42, 0.34, 0]} r={0.33} c="#22242a" /><To p={[0.42, 0.34, 0]} r={0.33} c="#22242a" />
      <Cy p={[0, 0.55, 0]} r={0.022} h={0.72} c="#a83a32" rot={[0, 0, Math.PI / 2 - 0.18]} />
      <B p={[-0.3, 0.82, 0]} s={[0.26, 0.06, 0.16]} c="#5a4630" />
      <B p={[0.55, 0.72, 0]} s={[0.24, 0.2, 0.3]} c="#c9a86a" />
    </group>
    <group position={[5.15, 0, 4.6]} rotation={[0, -0.18, 0]}>
      <Cy p={[-1.2, 0.95, 0]} r={0.03} h={1.9} c="#8a5a34" />
      <Cy p={[1.2, 0.95, 0]} r={0.03} h={1.9} c="#8a5a34" />
      <Cy p={[0, 1.82, 0]} r={0.008} h={2.4} c="#5a5a5a" rot={[0, 0, Math.PI / 2]} />
      {[[-0.85, '#e86a17'], [-0.3, '#5a8ac9'], [0.3, '#efe0c0'], [0.85, '#3f7a3a']].map(([x, c], i) => (
        <group key={i} position={[x as number, 1.82, 0]} rotation={[Math.sin(f / 30 * 2.05 - i) * 0.09, 0, 0]}>
          <B p={[0, -0.3, 0]} s={[0.45, 0.6, 0.02]} c={c as string} />
        </group>))}
      {celana && (
        <group position={[-0.02, 1.86, 0.3]} scale={1.4} rotation={[Math.sin(f / 30 * 2.4) * 0.12, 0, Math.sin(f / 30 * 1.9) * 0.05]}>
          <B p={[0, -0.24, 0]} s={[0.56, 0.44, 0.03]} c="#ffffff" />
          <B p={[0, -0.055, 0.02]} s={[0.56, 0.09, 0.01]} c="#c2262c" />
          <B p={[-0.15, -0.53, 0]} s={[0.2, 0.16, 0.03]} c="#ffffff" />
          <B p={[0.15, -0.53, 0]} s={[0.2, 0.16, 0.03]} c="#ffffff" />
          <B p={[-0.22, 0.03, 0]} s={[0.045, 0.1, 0.045]} c="#e8b81c" />
          <B p={[0.22, 0.03, 0]} s={[0.045, 0.1, 0.045]} c="#e8b81c" />
        </group>)}
    </group>
    {[[-0.15, 4.55, '#e86a17'], [0.3, 4.5, '#c2264a'], [-3.9, 4.5, '#e8b81c'], [3.95, 4.55, '#e87ab0']].map(([x, z, c], i) => (
      <group key={i} position={[x as number, 0, z as number]}>
        <Cy p={[0, 0.14, 0]} r={0.17} h={0.28} c="#b45a32" />
        <Sp p={[0, 0.52, 0]} r={0.24} c="#3f7a3a" s={[1, 0.85, 1]} />
        <Sp p={[0.14, 0.62, 0.08]} r={0.15} c="#4a8a42" />
        <Sp p={[0.16, 0.66, 0.14]} r={0.045} c={c as string} />
        <Sp p={[-0.1, 0.72, 0.1]} r={0.045} c={c as string} />
      </group>))}
    <mesh geometry={PLANE} rotation={[-Math.PI / 2, 0, 0]} position={[0.1, 0.03, 7.9]} scale={[2.0, 1.3, 1]} receiveShadow>
      <meshStandardMaterial color="#c96a3a" roughness={0.95} />
    </mesh>
    <group position={[-5.1, 0, 5.2]} rotation={[0, 0.6, 0]} scale={0.9}>
      {[[-0.8, -0.6], [0.8, -0.6], [-0.8, 0.6], [0.8, 0.6]].map(([x, z], i) => (
        <B key={i} p={[x, 1.1, z]} s={[0.09, 2.2, 0.09]} c="#6e4a26" />))}
      <B p={[0, 0.55, -0.55]} s={[1.7, 0.08, 0.4]} c="#8a5a34" />
      <B p={[0, 0.3, 0.45]} s={[1.7, 0.07, 0.35]} c="#8a5a34" />
      <B p={[0, 2.45, 0]} s={[2.2, 0.09, 1.9]} c="#7a3a2e" r={[0.18, 0, 0]} />
    </group>
    <group position={[5.3, 0, 6.2]} rotation={[0, -0.55, 0]}>
      <B p={[0, 0.62, 0]} s={[2.6, 0.05, 0.04]} c="#3a5a4a" />
      <B p={[0, 0.18, 0]} s={[2.6, 0.05, 0.04]} c="#3a5a4a" />
      {Array.from({length: 10}, (_, i) => (
        <B key={i} p={[-1.3 + i * 0.29, 0.4, 0]} s={[0.045, 0.8, 0.045]} c="#3a5a4a" />))}
    </group>
    <group position={[-4.9, 0, 3.2]}>
      <Cy p={[0, 1.1, 0]} r={0.17} h={2.2} c="#6a4526" />
      <group rotation={[Math.sin(f / 30 * 1.4) * 0.012, 0, Math.sin(f / 30 * 1.4) * 0.012]}>
        <Sp p={[0, 3.1, 0]} r={1.25} c="#3a6e34" s={[1, 0.85, 1]} />
        <Sp p={[0.85, 2.75, 0.2]} r={0.8} c="#42663a" />
        <Sp p={[-0.85, 2.8, -0.15]} r={0.75} c="#35703a" />
      </group>
    </group>
  </>);
};
export const SetAfter: React.FC<P> = () => null;

// hook/end cards overlay (first 3s + end), no twist spoiler
export const Overlay: React.FC<{rt: number; width: number; height: number}> = ({rt, width, height}) => {
  const k = width / 1080;
  const card = rt < 1.7 ? ['BAKSO 5 RIBU', 'ANTRE TERUS'] : rt < 3.88 ? ['PAKAI', 'PENGLARIS?']
    : rt > 61.6 ? ['RAHASIANYA', 'BEDA'] : null;
  if (!card) return null;
  const age = rt < 1.7 ? rt : rt < 3.88 ? rt - 1.7 : rt - 61.6;
  const pop = age < 0.12 ? 0.8 + (age / 0.12) * 0.28 : age < 0.2 ? 1.08 - ((age - 0.12) / 0.08) * 0.08 : 1;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.16, transform: `translateY(-50%) scale(${pop})`, textAlign: 'center', pointerEvents: 'none'}}>
      <div style={{display: 'inline-block', background: '#f6f1e0', border: `${6 * k}px solid #26262e`, borderRadius: 18 * k,
        padding: `${26 * k}px ${44 * k}px`, boxShadow: `0 ${10 * k}px ${24 * k}px rgba(0,0,0,.45)`}}>
        <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 84 * k, lineHeight: 1.05, color: '#26262e'}}>{card[0]}</div>
        <div style={{height: 8 * k, background: '#c2262e', margin: `${14 * k}px 0`}} />
        <div style={{fontFamily: '"Archivo Black", Impact, sans-serif', fontSize: 84 * k, lineHeight: 1.05, color: '#8c1f28'}}>{card[1]}</div>
      </div>
    </div>
  );
};
