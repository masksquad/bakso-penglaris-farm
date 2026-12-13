// Kontrakan Kosong set (kit gabungan: kampung + rig Premium Light Full + legacy ep9/ep10/base/motion).
// LOCK: kontrakan kiri-tengah, pintu x=-1.85 (handle kanan), jendela nyala x=0.45,
// dinding depan z=3.0, teras z 3.0-4.25, pagar z=4.25 gerbang x -0.55..0.75,
// gang warga z 5.0-7.6, pos ronda kanan. Semua papan teks menghadap +z (kamera),
// tidak mirrored. Kursi: sandaran lokal -z, jadi kursi utara meja r=0 (menghadap +z
// ke meja), kursi selatan meja ry=PI (menghadap -z ke meja). Motor depan lokal +x,
// diparkir ry=PI menghadap gang (-x). Lampu jalan: lengan lokal +x, yang kanan
// ry=PI supaya lengan ke gang.
// Props (55+): kontrakan+genteng+teras+pagar+gerbang, papan DIKONTRAKKAN, papan
// KOSONG di pintu+gembok, jam dinding 12.00, meteran token, jendela+gorden+glow,
// lampu teras, pos ronda, papan pengumuman, bendera RT, papan GANG MELATI,
// lampu jalan x2, jemuran tetangga, jemuran kosong, motor, sepeda, skuter,
// gerobak sayur, pohon, palem, pot bunga x5, kucing tidur, meja+kursi plastik x2
// (menghadap meja), bangku plastik, drum air, kotak sampah, ember, sapu, galon,
// rak sepatu, sandal, tas ibu, keranjang belanja, payung, daun kering, rumput
// liar, paving gang, bulan+bintang, kompor wajan, panci+uap, mangkok mie,
// sendok garpu, botol kecap/sambal, kerupuk kaleng, keranjang mie, tikar,
// bantal+selimut, foto keluarga, kalender, tas sekolah, kipas angin, tangga
// bambu, sesajen+kemenyan, meja patungan, amplop uang x3, cash stack, celengan
// sedekah, kwitansi, uang 5rb, toples kue, gelas teh x2, umbul-umbul, lampu hias.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {Kampung} from '../../engine/kits/kampung/kampung';
import {PosRonda, PapanPengumuman, BenderaRT, LampuJalan, KucingTidur, TasIbu,
  Jemuran, PotBunga, MotorParkir, Sepeda, GerobakSayur, Panci,
  MejaKayu, KursiPlastik, BangkuPlastik, Tikar, FotoKeluarga, Kalender,
  LampuTeras, AmplopUang, CashStack, KwitansiRS, Sandal, RakSepatu, DrumAir,
  KotakSampah, TanggaBambu, KeranjangBelanja, ToplesKue, GelasTeh, Ember, Sapu,
  Galon, KipasAngin, Pagar, Payung} from '../../engine/kits/legacy/props-ep9';
import {MangkokBakso, SendokGarpu, BotolKecap, BotolSambal, KerupukKaleng,
  KeranjangMie, CelenganSedekah, UangLimaRibu} from '../../engine/kits/legacy/props-ep10';
import {Tree, PalmTree, Sign as BaseSign} from '../../engine/kits/legacy/base';
import {idleSway} from '../../engine/kits/legacy/motion';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_kontrakan/mix.wav', bed: null};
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

const Steam: React.FC<{f: number; p: V3; n?: number; sc?: number; c?: string}> = ({f, p, n = 5, sc = 1, c = '#ffffff'}) => (
  <group position={p}>{Array.from({length: n}, (_, i) => {
    const ph = ((f / 30 * 0.45 + i / n) % 1);
    return <Sp key={i} p={[Math.sin(ph * 5 + i * 2.1) * 0.12 * ph * sc, (0.1 + ph * 0.8) * sc, 0]}
      r={(0.07 + ph * 0.15) * sc} c={c} o={0.45 * (1 - ph) * Math.min(1, ph * 5)} s={[1, 0.82, 1]} />;
  })}</group>);

/** papan teks readable menghadap +z */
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

/** jam dinding jarum tepat 12.00 */
const Jam12: React.FC<{p: V3}> = ({p}) => {
  const tex = signTex('jam12', 384, 384, (g, W, H) => {
    g.fillStyle = '#fdf6e0'; g.beginPath(); g.arc(192, 192, 184, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#7a2e3a'; g.lineWidth = 16; g.beginPath(); g.arc(192, 192, 176, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#22242a'; g.font = '900 64px Arial'; g.textAlign = 'center';
    g.fillText('12', 192, 84); g.fillText('6', 192, 352); g.fillText('3', 326, 214); g.fillText('9', 58, 214);
    g.strokeStyle = '#22242a'; g.lineCap = 'round';
    g.lineWidth = 17; g.beginPath(); g.moveTo(192, 192); g.lineTo(192, 96); g.stroke();
    g.lineWidth = 12; g.beginPath(); g.moveTo(192, 192); g.lineTo(192, 58); g.stroke();
    g.fillStyle = '#c2262c'; g.beginPath(); g.arc(192, 192, 15, 0, Math.PI * 2); g.fill();
  });
  return (<group position={p}>
    <Cy p={[0, 0, -0.03]} r={0.29} h={0.06} c="#7a2e3a" rot={[Math.PI / 2, 0, 0]} />
    <SignCard tex={tex} p={[0, 0, 0.005]} w={0.56} h={0.56} />
  </group>);
};

/** langit malam: gradien biru gelap + bintang + bulan, di belakang rumah kampung */
const NightSky: React.FC = () => {
  const tex = signTex('nightsky', 2048, 640, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#0d1533'); gr.addColorStop(0.55, '#1b2a5e'); gr.addColorStop(1, '#33477e');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    let seed = 42; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = `rgba(255,255,240,${0.35 + rnd() * 0.65})`;
      const r = rnd() < 0.08 ? 3.2 : 1.7;
      g.beginPath(); g.arc(rnd() * W, rnd() * H * 0.82, r, 0, Math.PI * 2); g.fill();
    }
    // bulan sabit kanan atas
    g.fillStyle = '#f6ead0'; g.beginPath(); g.arc(W * 0.8, H * 0.2, 52, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#16224c'; g.beginPath(); g.arc(W * 0.8 + 34, H * 0.2 - 14, 46, 0, Math.PI * 2); g.fill();
  });
  return (<mesh geometry={PLANE} position={[0, 8.5, -10]} scale={[76, 23, 1]}>
    <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
  </mesh>);
};

/** umbul-umbul merah-putih melintasi gang (patungan/rame) */
const Umbul: React.FC<{f: number; z: number; y: number}> = ({f, z, y}) => (
  <group>{Array.from({length: 17}, (_, i) => {
    const x = -3.4 + i * 0.425, sag = Math.sin((i / 16) * Math.PI) * -0.42;
    const sway = idleSway(f / 30, 1.3, i * 0.7) * 0.12;
    return (<group key={i} position={[x, y + sag, z]} rotation={[sway, 0, sway * 0.5]}>
      <B p={[0, -0.14, 0]} s={[0.3, 0.28, 0.015]} c={i % 2 ? '#f4efe2' : '#c2262c'} />
    </group>);
  })}</group>);

/** lampu hias gantung teras (rame) */
const LampuHias: React.FC<{f: number}> = ({f}) => (
  <group>{Array.from({length: 11}, (_, i) => {
    const x = -2.6 + i * 0.4, sag = Math.sin((i / 10) * Math.PI) * -0.3;
    const tw = 0.85 + Math.sin(f / 30 * 3 + i * 1.7) * 0.15;
    return (<group key={i} position={[x, 2.95 + sag, 4.05]}>
      <Cy p={[0, 0.07, 0]} r={0.008} h={0.14} c="#22242a" />
      <Sp p={[0, -0.03, 0]} r={0.045 * tw} c={['#ffd98a', '#ffb35e', '#ffe9a8'][i % 3]} />
    </group>);
  })}</group>);

export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const t = f / 30, ex = st.extra;
  const malam = ex.includes('malam'), dalam = ex.includes('dalam');
  // lampu kontrakan: mati s1, kedip 5.30-5.76, nyala penuh setelah kata "nyala"
  const lampK = !ex.includes('lampu') ? 0 : t < 5.3 ? 0 : t < 5.76
    ? (Math.sin(t * 47) > 0.1 ? 0.85 : 0.08) : 1;
  const glassC = lampK > 0.4 ? '#ffd98a' : '#1c2438';
  const sway = idleSway(t, 1.1, 0.5) * 0.03;
  return (<>
    <Kampung tod={tod} />
    {malam && <NightSky />}

    {/* ===== KONTRAKAN hero ===== */}
    <group>
      <B p={[-0.7, 1.45, 2.0]} s={[4.0, 2.9, 2.0]} c="#b3a284" />
      <B p={[-0.7, 0.16, 2.0]} s={[4.14, 0.32, 2.14]} c="#7a6a52" />
      {/* genteng dua lereng + bubungan */}
      <B p={[-0.7, 3.32, 2.72]} s={[4.7, 0.13, 1.85]} c="#74402c" r={[0.62, 0, 0]} />
      <B p={[-0.7, 3.32, 1.28]} s={[4.7, 0.13, 1.85]} c="#683826" r={[-0.62, 0, 0]} />
      <Cy p={[-0.7, 3.78, 2.0]} r={0.09} h={4.7} c="#6e3624" rot={[0, 0, Math.PI / 2]} />
      {/* teras: slab, tiang, atap miring */}
      <B p={[-0.7, 0.07, 3.62]} s={[4.1, 0.14, 1.3]} c="#8a7a5e" />
      <Cy p={[-2.55, 1.25, 4.12]} r={0.055} h={2.5} c="#6a4a2c" />
      <Cy p={[1.15, 1.25, 4.12]} r={0.055} h={2.5} c="#6a4a2c" />
      <B p={[-0.7, 2.62, 3.62]} s={[4.35, 0.08, 1.55]} c="#7f5232" r={[0.24, 0, 0]} />
      {/* pintu kiri, handle kanan, papan KOSONG miring + gembok */}
      <B p={[-1.85, 1.08, 3.02]} s={[1.02, 2.16, 0.1]} c="#f0e6d2" />
      <B p={[-1.85, 1.04, 3.06]} s={[0.88, 2.02, 0.07]} c="#5f4630" />
      <B p={[-1.85, 1.55, 3.1]} s={[0.62, 0.72, 0.03]} c="#543e2a" />
      <B p={[-1.85, 0.55, 3.1]} s={[0.62, 0.72, 0.03]} c="#543e2a" />
      <Sp p={[-1.52, 1.04, 3.14]} r={0.045} c="#c8a83a" />
      <Papan p={[-1.85, 1.72, 3.16]} text="KOSONG" bg="#f6efdc" fg="#8c1f28" w={0.72} tilt={-0.07} />
      <B p={[-1.5, 0.86, 3.13]} s={[0.09, 0.12, 0.05]} c="#8a8f96" />
      <To p={[-1.5, 0.96, 3.13]} r={0.04} c="#6a6f76" />
      {/* jendela kanan: bingkai, kaca nyala/mati, gorden, glow, cahaya */}
      <B p={[0.45, 1.55, 3.02]} s={[1.3, 1.36, 0.1]} c="#e8dfca" />
      <mesh geometry={PLANE} position={[0.45, 1.55, 3.08]} scale={[1.12, 1.18, 1]}>
        <meshBasicMaterial color={glassC} toneMapped={false} />
      </mesh>
      <B p={[0.45, 1.55, 3.1]} s={[1.12, 0.055, 0.03]} c="#e8dfca" />
      <B p={[0.45, 1.55, 3.1]} s={[0.055, 1.18, 0.03]} c="#e8dfca" />
      <group position={[0.02, 2.08, 3.12]} rotation={[0, 0, sway]}>
        <B p={[0, -0.42, 0]} s={[0.3, 0.88, 0.025]} c="#a8433a" />
      </group>
      <group position={[0.88, 2.08, 3.12]} rotation={[0, 0, -sway]}>
        <B p={[0, -0.42, 0]} s={[0.3, 0.88, 0.025]} c="#a8433a" />
      </group>
      {lampK > 0.05 && <>
        <mesh geometry={PLANE} position={[0.45, 1.55, 3.22]} scale={[2.3, 2.3, 1]}>
          <meshBasicMaterial color="#ffb35e" transparent opacity={0.3 * lampK}
            blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
        <pointLight position={[0.45, 1.7, 3.75]} intensity={7.5 * lampK} distance={7.5} decay={1.5} color="#ffb35e" />
      </>}
      {(ex.includes('uap') || dalam) && <Steam f={f} p={[0.45, 2.02, 3.45]} n={5} sc={0.68} c="#e8ecf4" />}
      {/* papan DIKONTRAKKAN + jam 12 + meteran token + kabel */}
      <Cy p={[-2.55, 0.55, 4.62]} r={0.035} h={1.1} c="#5a4630" />
      <Cy p={[-1.45, 0.55, 4.62]} r={0.035} h={1.1} c="#5a4630" />
      <Papan p={[-2.0, 1.32, 4.64]} text="DIKONTRAKKAN" sub="HUBUNGI PAK RT" bg="#1c5a3a" w={1.7} ry={0.06} />
      <Jam12 p={[-2.42, 1.9, 3.06]} />
      <B p={[-1.12, 1.72, 3.06]} s={[0.24, 0.34, 0.1]} c="#d8d4c8" />
      <B p={[-1.12, 1.78, 3.12]} s={[0.15, 0.09, 0.02]} c="#2a3a4a" />
      <Sp p={[-1.05, 1.62, 3.12]} r={0.018} c={lampK > 0.4 ? '#3aff7a' : '#7a2e2e'} />
      <Cy p={[-1.12, 2.35, 3.04]} r={0.014} h={0.95} c="#22242a" />
      <LampuTeras p={[-0.55, 2.32, 3.95]} t={t} on={lampK > 0.4} />
      {/* pagar + gerbang ajar */}
      <Pagar p={[-1.72, 0, 4.25]} w={2.3} t={t} />
      <Pagar p={[1.35, 0, 4.25]} w={0.38} t={t} />
      <group position={[-0.55, 0, 4.25]} rotation={[0, -0.3, 0]}>
        <B p={[0.55, 0.78, 0]} s={[1.1, 0.05, 0.04]} c="#3a5a4a" />
        <B p={[0.55, 0.22, 0]} s={[1.1, 0.05, 0.04]} c="#3a5a4a" />
        {[0.06, 0.32, 0.58, 0.84, 1.06].map((x, i) => (
          <B key={i} p={[x, 0.5, 0]} s={[0.04, 0.85, 0.04]} c="#3a5a4a" />))}
      </group>
      {/* paving pintu -> gerbang -> gang */}
      {[3.55, 4.05, 4.6, 5.15].map((z, i) => (
        <B key={i} p={[-0.35 + (i % 2) * 0.14, 0.025, z]} s={[0.85, 0.05, 0.42]} c="#9a8a70" />))}
      {/* dressing teras kosong: pot kering, rak sepatu, sandal, galon, ember, sapu */}
      <PotBunga p={[-2.5, 0.14, 3.55]} flower="#8a7a4a" t={t} />
      <PotBunga p={[1.25, 0.14, 3.5]} flower="#c2264a" t={t} />
      <RakSepatu p={[-2.42, 0.14, 3.28]} t={t} />
      <Sandal p={[-1.68, 0.15, 3.5]} r={[0, 0.25, 0]} t={t} />
      <Galon p={[-2.52, 0.14, 3.95]} t={t} />
      <Ember p={[1.62, 0, 3.85]} c="#7a4a3a" t={t} />
      <Sapu p={[1.42, 0.1, 3.3]} r={[0.22, 0, 0.12]} t={t} />
      <DrumAir p={[2.1, 0, 3.05]} s={0.85} t={t} />
      {/* jemuran kosong kiri (tali tanpa baju = kosong) */}
      <Cy p={[-3.55, 0.9, 3.6]} r={0.035} h={1.8} c="#8a5a34" />
      <Cy p={[-2.95, 0.9, 3.6]} r={0.035} h={1.8} c="#8a5a34" />
      <Cy p={[-3.25, 1.72, 3.6]} r={0.008} h={0.66} c="#c8c2b2" rot={[0, 0, Math.PI / 2]} />
      {/* daun kering + rumput liar */}
      {Array.from({length: 26}, (_, i) => {
        const x = -3.1 + ((i * 37) % 61) / 10, z = 3.45 + ((i * 23) % 17) / 10;
        return <B key={i} p={[x, 0.03, z]} s={[0.16, 0.015, 0.11]}
          c={['#a87a3a', '#8a5f2e', '#b8904a'][i % 3]} r={[0, i * 1.31, 0]} />;
      })}
      {Array.from({length: 14}, (_, i) => {
        const x = -3.3 + ((i * 41) % 66) / 10, z = 4.02 + ((i * 13) % 5) / 12;
        return (<mesh key={i} geometry={CONE} material={M('#3f6030')} position={[x, 0.09, z]}
          scale={[0.06, 0.18, 0.06]} rotation={[0.14 * Math.sin(i * 2.3), 0, 0.14 * Math.cos(i * 1.7)]} castShadow />);
      })}
    </group>

    {/* ===== gang lived-in ===== */}
    <PosRonda p={[4.6, 0, 3.5]} r={[0, -0.35, 0]} s={0.92} t={t} />
    <PapanPengumuman p={[3.12, 0, 4.4]} r={[0, 0.3, 0]} s={0.88} t={t} />
    <BenderaRT p={[2.85, 0, 3.55]} t={t} />
    <group position={[3.08, 0, 4.78]} rotation={[0, 0.12, 0]}>
      <Cy p={[0, 1.05, 0]} r={0.04} h={2.1} c="#5a4630" />
      <Papan p={[0, 1.95, 0.03]} text="GANG MELATI" sub="RT 05 RW 02" bg="#1c5a3a" w={1.35} />
    </group>
    <BaseSign lines={['POS', 'RONDA']} pos={[4.35, 1.62, 4.32]} w={0.72} h={0.46} rotY={-0.3} bg="#8c5a1c" fg="#ffffff" />
    <LampuJalan p={[3.4, 0, 5.55]} r={[0, Math.PI, 0]} s={0.92} t={t} on={malam} />
    <LampuJalan p={[-4.35, 0, 5.95]} r={[0, 0, 0]} s={0.92} t={t} on={malam} />
    <Jemuran p={[5.95, 0, 4.75]} r={[0, -0.35, 0]} w={2.2} t={t} />
    <MotorParkir p={[4.55, 0, 6.45]} r={[0, Math.PI, 0]} c="#7a2e3a" t={t} />
    <Sepeda p={[-4.2, 0, 6.95]} r={[0, 0.45, 0]} t={t} />
    <GerobakSayur p={[5.35, 0, 5.35]} r={[0, -0.55, 0]} s={0.92} t={t} />
    <Tree pos={[-5.35, 0, 3.1]} s={0.5} />
    <PalmTree pos={[6.5, 0, 2.5]} s={0.8} />
    <PotBunga p={[2.35, 0, 4.55]} flower="#e87ab0" t={t} />
    <PotBunga p={[-3.15, 0, 4.6]} flower="#f2b234" t={t} />
    <PotBunga p={[3.65, 0, 4.95]} flower="#c2264a" t={t} />
    <KucingTidur p={[2.0, 0.02, 4.85]} r={[0, 0.7, 0]} s={1.05} t={t} />
    {/* meja + kursi menghadap meja (audit orientasi) */}
    <MejaKayu p={[4.05, 0, 4.95]} w={0.95} d={0.62} t={t} />
    <KursiPlastik p={[4.05, 0, 4.42]} r={[0, 0, 0]} c="#2e6ea8" t={t} />
    <KursiPlastik p={[4.05, 0, 5.5]} r={[0, Math.PI, 0]} c="#3a8a4a" t={t} />
    <GelasTeh p={[3.88, 0.66, 4.88]} t={t} />
    <ToplesKue p={[4.24, 0.66, 5.02]} s={0.85} t={t} />
    <BangkuPlastik p={[-3.55, 0, 5.6]} c="#c2262c" t={t} />
    <KotakSampah p={[2.15, 0, 4.5]} t={t} />
    <TasIbu p={[-2.0, 0, 5.12]} r={[0, 0.4, 0]} t={t} />
    <KeranjangBelanja p={[2.7, 0, 4.92]} s={0.85} t={t} />
    <Payung p={[3.85, 0.05, 4.15]} r={[0.3, 0, 0.18]} t={t} />

    {/* ===== dalam: hidup Dimas di teras ===== */}
    {dalam && <group>
      <Tikar p={[-0.28, 0.16, 3.82]} w={1.75} d={0.95} t={t} />
      <B p={[-0.85, 0.26, 3.68]} s={[0.52, 0.14, 0.34]} c="#e8dfca" r={[0, 0.15, 0]} />
      <B p={[-0.1, 0.24, 3.9]} s={[0.85, 0.09, 0.6]} c="#3a6e8a" r={[0, -0.08, 0]} />
      <MejaKayu p={[1.4, 0.14, 3.74]} w={0.88} d={0.55} h={0.5} t={t} />
      <group position={[1.24, 0.66, 3.72]}>
        <B p={[0, 0.09, 0]} s={[0.42, 0.18, 0.34]} c="#9aa0a8" />
        <Cy p={[0, 0.2, 0]} r={0.13} h={0.035} c="#3a3f4a" />
        <mesh geometry={CONE} material={M('#5a8ac9')} position={[0, 0.27, 0]} scale={[0.09, 0.12, 0.09]} />
        <Sp p={[0.14, 0.08, 0.18]} r={0.03} c="#c2262c" />
      </group>
      <Panci p={[1.24, 0.86, 3.72]} s={0.9} t={t} />
      <Steam f={f} p={[1.24, 1.05, 3.72]} n={5} sc={0.62} c="#e8ecf4" />
      <MangkokBakso p={[1.62, 0.68, 3.86]} s={0.95} t={t} />
      <SendokGarpu p={[1.62, 0.72, 3.62]} t={t} />
      <BotolKecap p={[1.7, 0.66, 3.56]} s={0.8} t={t} />
      <BotolSambal p={[1.54, 0.66, 3.52]} s={0.8} t={t} />
      <KerupukKaleng p={[1.0, 0.66, 3.92]} s={0.8} t={t} />
      <KeranjangMie p={[1.62, 0.14, 4.08]} s={0.9} t={t} />
      <FotoKeluarga p={[-0.58, 1.82, 3.06]} s={0.92} t={t} />
      <Kalender p={[-1.22, 1.8, 3.06]} s={0.8} t={t} />
      <B p={[-0.62, 0.3, 3.95]} s={[0.32, 0.4, 0.15]} c="#2e5aa8" r={[0, 0.3, 0]} />
      <B p={[-0.62, 0.53, 3.95]} s={[0.24, 0.1, 0.1]} c="#c2262c" r={[0, 0.3, 0]} />
      <KipasAngin p={[-1.45, 0.14, 3.95]} r={[0, 0.7, 0]} s={0.85} t={t} />
    </group>}
    {ex.includes('tangga') && <TanggaBambu p={[1.38, 0.1, 3.62]} r={[0, 0.12, 0]} s={0.95} t={t} />}

    {/* ===== dukun: sesajen + kemenyan ===== */}
    {ex.includes('dukun') && <group>
      <Cy p={[0.08, 0.05, 4.62]} r={0.3} h={0.05} c="#c9a45a" />
      {Array.from({length: 9}, (_, i) => (
        <Sp key={i} p={[0.08 + Math.cos(i * 2.4) * 0.17, 0.12, 4.62 + Math.sin(i * 2.4) * 0.17]}
          r={0.045} c={['#e87ab0', '#f2b234', '#c2264a', '#f4efe2'][i % 4]} />))}
      <Cy p={[0.42, 0.09, 4.55]} r={0.07} h={0.18} c="#7a4a2e" />
      <Steam f={f} p={[0.42, 0.22, 4.55]} n={6} sc={0.68} c="#b8c4dc" />
      <Sp p={[-0.28, 0.14, 4.5]} r={0.11} c="#8a5a34" s={[0.85, 1.15, 0.85]} />
      <Cy p={[-0.28, 0.3, 4.5]} r={0.045} h={0.12} c="#6e4526" />
    </group>}

    {/* ===== patungan siang ===== */}
    {ex.includes('patungan') && <group>
      <Umbul f={f} z={4.7} y={3.25} />
      <MejaKayu p={[0, 0, 5.9]} w={1.55} d={0.72} t={t} />
      <KursiPlastik p={[0, 0, 5.18]} r={[0, 0, 0]} c="#2e6ea8" t={t} />
      <AmplopUang p={[-0.42, 0.7, 5.82]} r={[-0.35, 0.25, 0]} s={1.3} t={t} />
      <AmplopUang p={[0.05, 0.7, 6.0]} r={[-0.35, -0.2, 0]} s={1.3} t={t} />
      <AmplopUang p={[0.48, 0.7, 5.8]} r={[-0.35, 0.5, 0]} s={1.3} t={t} />
      <CashStack p={[-0.62, 0.68, 6.05]} s={0.95} t={t} />
      <CelenganSedekah p={[0.66, 0.68, 6.08]} s={0.95} t={t} />
      <KwitansiRS p={[0.32, 0.82, 5.72]} r={[-0.42, 0.1, 0]} s={0.72} t={t} />
      <UangLimaRibu p={[-0.15, 0.7, 5.74]} r={[-1.2, 0.3, 0]} s={1.1} t={t} />
      <ToplesKue p={[-0.68, 0.68, 5.78]} s={0.85} t={t} />
      <GelasTeh p={[0.58, 0.68, 5.95]} t={t} />
      <GelasTeh p={[-0.5, 0.68, 5.95]} t={t} />
      <Papan p={[2.28, 2.15, 4.95]} text="PATUNGAN WARGA" bg="#8c1f28" w={1.7} ry={0.1} />
      <Cy p={[1.52, 1.05, 4.95]} r={0.03} h={2.1} c="#8a5a34" />
      <Cy p={[3.05, 1.05, 4.95]} r={0.03} h={2.1} c="#8a5a34" />
    </group>}

    {/* ===== ending rame hangat ===== */}
    {ex.includes('rame') && <group>
      <Umbul f={f} z={4.7} y={3.25} />
      <LampuHias f={f} />
      <Papan p={[-2.0, 1.32, 4.66]} text="SELAMAT DATANG" sub="DIMAS" bg="#1c5a3a" w={1.7} ry={0.06} />
    </group>}
  </>);
};
export const SetAfter: React.FC<P> = () => null;

// hook/end cards overlay (first 3.4s + end), no twist spoiler in hook
export const Overlay: React.FC<{rt: number; width: number; height: number}> = ({rt, width, height}) => {
  const k = width / 1080;
  const card = rt < 1.6 ? ['KONTRAKAN KOSONG', '5 TAHUN'] : rt < 3.44 ? ['LAMPUNYA NYALA', 'JAM 12 MALAM']
    : rt > 55.85 ? ['SIAPA YANG', 'TINGGAL'] : null;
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
