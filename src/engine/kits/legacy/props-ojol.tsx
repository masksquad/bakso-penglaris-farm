// NEW permanent kit file (2026-12-14, Ojol Nenek build): ojol/nenek/satpam
// hero props, detailed + orientation-audited. Conventions like props-ep9:
// ground y=0, front faces +z (camera), text cards face +z (never mirrored),
// motor front = local +x (rides kiri->kanan at ry=0), chair backrest local -z
// (ry=0 faces +z/out, ry=PI faces -z/toward a table north of it).
// Props: MotorMatic (spion x2, lampu+beam, plat, box belakang, HP holder,
// knalpot, standar, jok, dek, spakbor), HelmOjol, HPOrder (layar 12.00 +
// orderan readable), SpionClose (jok belakang KOSONG), Uang1998 (tahun
// readable close-up), Dompet1998, SelendangNenek (kebaya sash + bros),
// TasSelempang, TongkatNenek, TasJinjing, SandalNenek, SenterSatpam,
// BadgeSatpam, Kentongan, PapanJadwalRonda, PosRondaPlus, NisanKuburan,
// PagarKuburan, LampuGang, PapanGang, DaunLewat.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {idleSway} from './motion';

export type PO = {p?: [number, number, number]; r?: [number, number, number]; s?: number; t?: number};
type V3 = [number, number, number];
const G = ({p = [0, 0, 0], r = [0, 0, 0], s = 1, children}: PO & {children: React.ReactNode}) => (
  <group position={p} rotation={r} scale={s}>{children}</group>);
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
function ctex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (!texCache.has(key)) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d')!, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    texCache.set(key, t);
  }
  return texCache.get(key)!;
}
const Card: React.FC<{tex: THREE.Texture; p?: V3; w: number; h: number; r?: V3}> = ({tex, p = [0, 0, 0], w, h, r = [0, 0, 0]}) => (
  <mesh geometry={PLANE} position={p} scale={[w, h, 1]} rotation={r}>
    <meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} />
  </mesh>);

/** HP orderan: layar menghadap +z, jam 12.00 + order masuk readable */
export const HPOrder: React.FC<PO & {pop?: number}> = ({pop = 1, ...props}) => {
  const tex = ctex('hp-order-1200', 512, 896, (g, W, H) => {
    g.fillStyle = '#101820'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1c9a3a'; g.fillRect(0, 0, W, 150);
    g.fillStyle = '#fff'; g.textAlign = 'center';
    g.font = '900 92px Arial'; g.fillText('12.00', W / 2, 108);
    g.fillStyle = '#ffd91a'; g.beginPath(); g.arc(W / 2, 300, 86, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#26262e'; g.font = '900 110px Arial'; g.fillText('!', W / 2, 342);
    g.fillStyle = '#fff'; g.font = '900 64px Arial'; g.fillText('ORDERAN', W / 2, 492);
    g.fillText('MASUK!', W / 2, 566);
    g.fillStyle = '#cfe8d4'; g.font = 'bold 44px Arial';
    g.fillText('Penumpang: Nenek', W / 2, 656);
    g.fillText('Tujuan: Gang Kenanga', W / 2, 718);
    g.fillStyle = '#1c9a3a'; g.beginPath(); g.roundRect(56, 764, W - 112, 92, 46); g.fill();
    g.fillStyle = '#fff'; g.font = '900 52px Arial'; g.fillText('TERIMA', W / 2, 828);
  });
  return (<G {...props}><group scale={pop}>
    <B p={[0, 0, -0.02]} s={[0.34, 0.6, 0.035]} c="#22242a" />
    <Card tex={tex} p={[0, 0, 0.001]} w={0.31} h={0.55} />
    <Sp p={[0, 0.27, 0.005]} r={0.012} c="#3a3f4a" />
  </group></G>);
};

/** helm ojol DIPAKAI nempel kepala (fix r2 14 Dec: Sunpeb "helmnya ngambang
 *  enggak nempel di kepala"). Origin = PUSAT KEPALA rig (RX 0.258, RY 0.252,
 *  skala custojol 0.99, helm di-set s=0.92): dome diturunkan + dirapatkan
 *  sampai shell hug tengkorak — puncak shell cuma ~0.02 di atas ubun-ubun,
 *  rim bawah setinggi dahi/telinga (y≈-0.07 dari pusat), lebar rim ≈ lebar
 *  kepala di ketinggian itu, strap RAPAT di bawah dagu (chin y≈-0.25).
 *  Depan lokal +z (visor/kaca), ry=PI/2 untuk side view menghadap +x.
 *  Penempatan Y di set.tsx = pusat kepala terhitung per pose, bukan kira2. */
const HELM_DOME = new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.44);
export const HelmOjol: React.FC<PO> = (props) => (
  <G {...props}>
    {/* shell dome hug kepala: pusat dome nyaris sepusat kepala */}
    <mesh geometry={HELM_DOME} material={M('#1c9a3a')} position={[0, 0.045, -0.01]}
      scale={[0.29, 0.25, 0.278]} castShadow />
    {/* stripe kuning tengah atas shell */}
    <mesh geometry={HELM_DOME} material={M('#f2b234')} position={[0, 0.05, -0.01]}
      scale={[0.105, 0.252, 0.28]} castShadow />
    {/* padding rim bawah shell nempel dahi/telinga (busa hitam keliling) */}
    <To p={[0, 0.088, -0.01]} r={0.255} c="#22242a" rot={[Math.PI / 2, 0, 0]} />
    {/* visor kaca depan: panel gelap transparan melengkung di depan mata */}
    <mesh geometry={new THREE.SphereGeometry(1, 24, 12, Math.PI * 0.28, Math.PI * 0.44, Math.PI * 0.42, Math.PI * 0.3)}
      position={[0, 0.1, 0.012]} scale={[0.285, 0.25, 0.28]} rotation={[0, Math.PI / 2, 0]}>
      <meshStandardMaterial color="#1c2e3e" transparent opacity={0.12} roughness={0.15} side={THREE.DoubleSide} />
    </mesh>
    {/* peak/pet kecil di atas visor, nempel rim depan */}
    <B p={[0, 0.11, 0.27]} s={[0.32, 0.026, 0.15]} c="#14552a" r={[0.32, 0, 0]} />
    {/* ear cover dua sisi nempel sisi kepala */}
    <Sp p={[-0.265, -0.04, -0.06]} r={0.072} c="#178a34" s={[0.42, 1.05, 0.95]} />
    <Sp p={[0.265, -0.04, -0.06]} r={0.072} c="#178a34" s={[0.42, 1.05, 0.95]} />
    {/* strap dagu RAPAT: dari ear cover langsung ke bawah dagu + buckle */}
    <B p={[-0.22, -0.16, 0.09]} s={[0.042, 0.2, 0.02]} c="#22242a" r={[0, 0, -0.3]} />
    <B p={[0.22, -0.16, 0.09]} s={[0.042, 0.2, 0.02]} c="#22242a" r={[0, 0, 0.3]} />
    <B p={[0, -0.275, 0.09]} s={[0.27, 0.038, 0.025]} c="#22242a" />
    <B p={[0.19, -0.27, 0.11]} s={[0.055, 0.05, 0.03]} c="#c2262c" />
    {/* ventilasi depan shell */}
    <B p={[-0.085, 0.175, 0.232]} s={[0.065, 0.032, 0.03]} c="#14552a" r={[-0.5, 0.3, 0]} />
    <B p={[0.085, 0.175, 0.232]} s={[0.065, 0.032, 0.03]} c="#14552a" r={[-0.5, -0.3, 0]} />
  </G>);

/** motor matic detail, depan lokal +x. lamp=beam nyala, spin=putaran roda */
export const MotorMatic: React.FC<PO & {lamp?: boolean; spin?: number; helm?: boolean}> =
  ({lamp = true, spin = 0, helm = true, t = 0, ...props}) => {
    const bob = idleSway(t, 2.2) * 0.006;
    const wheel = (x: number) => (<group position={[x, 0.3, 0]}>
      <To p={[0, 0, 0]} r={0.27} c="#1c1e24" />
      <group rotation={[0, 0, -spin]}>
        {[0, 1.05, 2.1].map((a, i) => <B key={i} p={[0, 0, 0.01]} s={[0.46, 0.045, 0.03]} c="#8a8f96" r={[0, 0, a]} />)}
      </group>
      <Cy p={[0, 0, 0.02]} r={0.075} h={0.06} c="#c8ccd2" rot={[Math.PI / 2, 0, 0]} />
    </group>);
    const plat = ctex('plat-motor', 512, 160, (g, W, H) => {
      g.fillStyle = '#14161c'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#f4f4f4'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20);
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 96px Arial';
      g.fillText('B 4512 OJ', W / 2, 112);
    });
    return (<G {...props}><group position={[0, bob, 0]}>
      {wheel(-0.58)}{wheel(0.62)}
      {/* bodi matic: dek kaki, bodi tengah, jok panjang, spakbor */}
      <B p={[0.18, 0.34, 0]} s={[0.62, 0.09, 0.34]} c="#2e3238" />
      <B p={[-0.18, 0.52, 0]} s={[0.78, 0.3, 0.36]} c="#1c9a3a" r={[0, 0, 0.05]} />
      <B p={[-0.22, 0.72, 0]} s={[0.86, 0.11, 0.34]} c="#22242a" r={[0, 0, 0.04]} />
      <B p={[0.52, 0.6, 0]} s={[0.27, 0.44, 0.34]} c="#1c9a3a" r={[0, 0, -0.32]} />
      <B p={[0.66, 0.52, 0]} s={[0.3, 0.07, 0.3]} c="#14552a" r={[0, 0, -0.5]} />
      <B p={[-0.68, 0.58, 0]} s={[0.26, 0.06, 0.3]} c="#14552a" r={[0, 0, 0.55]} />
      <B p={[0.02, 0.44, 0.19]} s={[0.5, 0.16, 0.02]} c="#f2b234" r={[0, 0, 0.05]} />
      {/* stang + spion dua sisi (muka spion menghadap rider -x, oval kebaca kamera) */}
      <Cy p={[0.56, 0.98, 0]} r={0.028} h={0.4} c="#3a3f4a" rot={[0, 0, -0.35]} />
      <Cy p={[0.64, 1.14, 0]} r={0.022} h={0.56} c="#22242a" rot={[Math.PI / 2, 0, 0]} />
      {[-0.3, 0.3].map((z, i) => (<group key={i} position={[0.64, 1.14, z]}>
        <Cy p={[-0.03, 0.13, z > 0 ? 0.05 : -0.05]} r={0.014} h={0.3} c="#22242a" rot={[z > 0 ? -0.35 : 0.35, 0, 0.2]} />
        <Sp p={[-0.07, 0.3, z > 0 ? 0.11 : -0.11]} r={0.085} c="#22242a" s={[0.45, 0.8, 1.15]} />
        <Sp p={[-0.1, 0.3, z > 0 ? 0.11 : -0.11]} r={0.07} c="#bfe0f2" s={[0.3, 0.68, 0.95]} />
      </group>))}
      {/* lampu depan + beam + sein */}
      <Sp p={[0.68, 0.86, 0]} r={0.1} c={lamp ? '#ffe9a8' : '#d8d8d0'} s={[0.55, 0.9, 1.5]} />
      {lamp && <>
        <mesh geometry={CONE} position={[1.55, 0.78, 0]} rotation={[0, 0, Math.PI / 2 + 0.1]} scale={[0.55, 1.7, 0.55]}>
          <meshBasicMaterial color="#ffd98a" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
        </mesh>
        <pointLight position={[0.95, 0.85, 0]} intensity={6} distance={6} color="#ffd98a" />
      </>}
      <Sp p={[0.62, 0.74, 0.2]} r={0.035} c="#f28c1c" /><Sp p={[0.62, 0.74, -0.2]} r={0.035} c="#f28c1c" />
      <B p={[-0.78, 0.66, 0]} s={[0.05, 0.13, 0.2]} c="#c2262c" />
      {/* plat nomor belakang menghadap -x (kamera lihat miring, teks tidak mirrored) */}
      <group position={[-0.82, 0.48, 0]} rotation={[0, -Math.PI / 2 + 0.0, 0]}>
        <Card tex={plat} w={0.34} h={0.11} />
      </group>
      {/* box belakang + HP holder di stang */}
      <B p={[-1.04, 0.86, 0]} s={[0.36, 0.3, 0.38]} c="#14552a" />
      <B p={[-1.04, 1.04, 0]} s={[0.42, 0.06, 0.44]} c="#1c9a3a" />
      <B p={[-1.04, 0.86, 0.2]} s={[0.26, 0.18, 0.015]} c="#f2b234" />
      <Cy p={[0.6, 1.2, 0.12]} r={0.016} h={0.22} c="#22242a" rot={[0, 0, -0.4]} />
      <B p={[0.56, 1.32, 0.12]} s={[0.05, 0.2, 0.13]} c="#22242a" r={[0, 0, 0.35]} />
      {/* knalpot, mesin, standar samping, footstep boncengan */}
      <Cy p={[-0.42, 0.24, 0.17]} r={0.05} h={0.55} c="#a8adb4" rot={[0, 0, Math.PI / 2 - 0.1]} />
      <B p={[-0.05, 0.3, 0]} s={[0.42, 0.26, 0.3]} c="#4a4f56" />
      <Cy p={[-0.1, 0.18, 0.22]} r={0.018} h={0.42} c="#3a3f4a" rot={[0.5, 0, 0.35]} />
      <B p={[-0.52, 0.42, 0.2]} s={[0.16, 0.035, 0.09]} c="#22242a" />
      <B p={[-0.52, 0.42, -0.2]} s={[0.16, 0.035, 0.09]} c="#22242a" />
      {helm && <HelmOjol p={[0.52, 1.02, 0.3]} r={[0.2, 0.5, 0.15]} s={0.9} />}
    </group></G>);
  };

/** close-up spion: pantulan jok belakang KOSONG (gag spion, tanpa teks) */
export const SpionClose: React.FC<PO & {pop?: number}> = ({pop = 1, ...props}) => {
  const tex = ctex('spion-kosong', 640, 480, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#2a3d75'); gr.addColorStop(0.6, '#3d558c'); gr.addColorStop(1, '#1c2a4a');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = '#f6ead0'; g.beginPath(); g.arc(W * 0.82, H * 0.18, 30, 0, Math.PI * 2); g.fill();
    // rumah-rumah gang jauh + lampu
    g.fillStyle = '#0d1533';
    [[0, 300, 150, 180], [150, 330, 120, 150], [430, 315, 210, 165]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(120, 285, 13, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(540, 300, 11, 0, Math.PI * 2); g.fill();
    // jok belakang kosong besar di bawah (tidak ada penumpang!)
    g.fillStyle = '#14161c'; g.beginPath(); g.roundRect(80, 338, 480, 96, 44); g.fill();
    g.strokeStyle = '#8fb8d8'; g.lineWidth = 6; g.beginPath(); g.roundRect(80, 338, 480, 96, 44); g.stroke();
    g.fillStyle = '#4a5568'; g.beginPath(); g.roundRect(104, 352, 432, 28, 14); g.fill();
    g.fillStyle = '#14552a'; g.fillRect(492, 268, 104, 84);
    g.fillStyle = '#f2b234'; g.fillRect(512, 292, 64, 36);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(60, 60); g.lineTo(240, 200); g.stroke();
  });
  return (<G {...props}><group scale={pop}>
    <Cy p={[-0.28, -0.34, -0.03]} r={0.025} h={0.55} c="#22242a" rot={[0, 0, 0.7]} />
    <B p={[0, 0, -0.035]} s={[0.86, 0.66, 0.05]} c="#1c1e24" />
    <Card tex={tex} p={[0, 0, 0.001]} w={0.78} h={0.58} />
  </group></G>);
};

/** uang Rp5.000 EMISI 2016 (arahan Sunpeb r2: pakai desain emisi 2016,
 *  BUKAN kartu teks / desain lama). Dominan coklat, potret Dr. K.H. Idham
 *  Chalid (peci + jas, gaya ukiran) kanan, angka 5000 besar kiri-atas +
 *  pojok, BANK INDONESIA + LIMA RIBU RUPIAH cetakan kecil, border ornamen
 *  guilloche, nomor seri, benang pengaman, watermark. Sisi belakang: tari
 *  Gambyong + Gunung Bromo-ish + 5000. Proporsi asli 143x65mm (2.2:1).
 *  Tahun 1998 di cerita dari VO; visual duit emisi 2016 sesuai arahan. */
export const Uang1998: React.FC<PO> = (props) => {
  const front = ctex('uang-5000-2016-depan', 1430, 650, (g, W, H) => {
    // dasar coklat emisi 2016 + gradasi + guilloche halus
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#a9713d'); gr.addColorStop(0.45, '#c98f52');
    gr.addColorStop(0.75, '#b57e42'); gr.addColorStop(1, '#96622f');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(90,52,20,.20)'; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(300, 325, 60 + i * 26, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(1180, 325, 50 + i * 24, 0, Math.PI * 2); g.stroke(); }
    g.strokeStyle = 'rgba(255,230,190,.14)';
    for (let x = -H; x < W; x += 26) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + H, 0); g.stroke(); }
    // border ornamen dobel + sudut ukiran
    g.strokeStyle = '#5e3a16'; g.lineWidth = 14; g.strokeRect(24, 24, W - 48, H - 48);
    g.strokeStyle = '#e8c88f'; g.lineWidth = 4; g.strokeRect(52, 52, W - 104, H - 104);
    g.strokeStyle = '#6e451c'; g.lineWidth = 3; g.strokeRect(68, 68, W - 136, H - 136);
    [[92, 92], [W - 92, 92], [92, H - 92], [W - 92, H - 92]].forEach(([x, y]) => {
      g.strokeStyle = '#5e3a16'; g.lineWidth = 5;
      g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#5e3a16'; g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
    });
    // benang pengaman vertikal putus-putus + watermark lingkaran pucat
    g.fillStyle = 'rgba(70,40,14,.55)';
    for (let y = 70; y < H - 70; y += 44) g.fillRect(688, y, 16, 26);
    g.fillStyle = 'rgba(255,240,210,.20)';
    g.beginPath(); g.ellipse(560, 330, 120, 160, 0, 0, Math.PI * 2); g.fill();
    // teks cetakan kecil resmi
    g.textAlign = 'center'; g.fillStyle = '#4a2c0e';
    g.font = '900 58px Georgia, serif'; g.fillText('BANK INDONESIA', 430, 128);
    g.font = 'bold 40px Georgia, serif'; g.fillText('LIMA RIBU RUPIAH', 430, 552);
    g.font = 'bold 30px Georgia, serif'; g.fillStyle = 'rgba(74,44,14,.85)';
    g.fillText('EMISI 2016', 430, 598);
    // angka 5000 besar kiri + pojok-pojok
    g.fillStyle = '#3f2408'; g.font = '900 210px Georgia, serif';
    g.fillText('5000', 430, 392);
    g.font = '900 84px Georgia, serif'; g.textAlign = 'left';
    g.textAlign = 'right'; g.fillText('5000', W - 96, H - 96);
    g.font = '900 64px Georgia, serif'; g.fillText('5000', W - 96, 140);
    // nomor seri
    g.textAlign = 'left'; g.fillStyle = '#7a1e1e'; g.font = 'bold 44px "Courier New", monospace';
    g.font = 'bold 38px "Courier New", monospace'; g.fillText('QAB 482913', 100, H - 52);
    g.fillStyle = '#2e1c08'; g.fillText('QAB 482913', 830, 128);
    // ---- potret Dr. K.H. Idham Chalid kanan (peci, jas, gaya ukiran) ----
    const cx = 1120, cy = 300;
    g.fillStyle = 'rgba(255,238,205,.34)';
    g.beginPath(); g.ellipse(cx, cy, 196, 248, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#5e3a16'; g.lineWidth = 6;
    g.beginPath(); g.ellipse(cx, cy, 196, 248, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(94,58,22,.35)'; g.lineWidth = 2;
    for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(cx, cy, 196 - i * 13, 248 - i * 16, 0, 0, Math.PI * 2); g.stroke(); }
    // jas + kemeja + dasi
    g.fillStyle = '#4c3420';
    g.beginPath(); g.moveTo(cx - 150, cy + 248); g.quadraticCurveTo(cx - 138, cy + 96, cx - 62, cy + 66);
    g.lineTo(cx + 62, cy + 66); g.quadraticCurveTo(cx + 138, cy + 96, cx + 150, cy + 248); g.closePath(); g.fill();
    g.fillStyle = '#efe3cc';
    g.beginPath(); g.moveTo(cx - 44, cy + 70); g.lineTo(cx, cy + 168); g.lineTo(cx + 44, cy + 70);
    g.lineTo(cx + 26, cy + 58); g.lineTo(cx - 26, cy + 58); g.closePath(); g.fill();
    g.fillStyle = '#6e2a22';
    g.beginPath(); g.moveTo(cx - 13, cy + 66); g.lineTo(cx + 13, cy + 66); g.lineTo(cx + 8, cy + 150);
    g.lineTo(cx, cy + 168); g.lineTo(cx - 8, cy + 150); g.closePath(); g.fill();
    // wajah + telinga
    g.fillStyle = '#d9a877';
    g.beginPath(); g.ellipse(cx - 84, cy - 28, 20, 30, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(cx + 84, cy - 28, 20, 30, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(cx, cy - 34, 86, 104, 0, 0, Math.PI * 2); g.fill();
    // arsiran ukiran wajah
    g.strokeStyle = 'rgba(110,66,28,.4)'; g.lineWidth = 2.5;
    for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(cx - 52, cy + 6, 16 + i * 7, 0.4, 2.2); g.stroke(); }
    for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(cx + 52, cy + 6, 16 + i * 7, 0.9, 2.7); g.stroke(); }
    // peci hitam
    g.fillStyle = '#241a12';
    g.beginPath(); g.moveTo(cx - 88, cy - 92); g.quadraticCurveTo(cx - 84, cy - 176, cx - 40, cy - 188);
    g.lineTo(cx + 44, cy - 188); g.quadraticCurveTo(cx + 86, cy - 174, cx + 88, cy - 92);
    g.quadraticCurveTo(cx, cy - 70, cx - 88, cy - 92); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,240,210,.25)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(cx - 70, cy - 150); g.quadraticCurveTo(cx, cy - 132, cx + 72, cy - 150); g.stroke();
    // mata, alis, hidung, mulut, kacamata tipis
    g.strokeStyle = '#33200e'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx - 58, cy - 62); g.quadraticCurveTo(cx - 34, cy - 72, cx - 12, cy - 62); g.stroke();
    g.beginPath(); g.moveTo(cx + 12, cy - 62); g.quadraticCurveTo(cx + 34, cy - 72, cx + 58, cy - 62); g.stroke();
    g.fillStyle = '#2a1a0a';
    g.beginPath(); g.ellipse(cx - 35, cy - 38, 9, 12, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(cx + 35, cy - 38, 9, 12, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(51,32,14,.75)'; g.lineWidth = 4;
    g.beginPath(); g.ellipse(cx - 35, cy - 38, 30, 24, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(cx + 35, cy - 38, 30, 24, 0, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(cx - 5, cy - 40); g.lineTo(cx + 5, cy - 40); g.stroke();
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(cx + 2, cy - 30); g.quadraticCurveTo(cx - 8, cy + 8, cx + 4, cy + 16); g.stroke();
    g.beginPath(); g.moveTo(cx - 30, cy + 44); g.quadraticCurveTo(cx, cy + 56, cx + 30, cy + 44); g.stroke();
    // nama di bawah potret
    g.fillStyle = '#4a2c0e'; g.textAlign = 'center'; g.font = 'bold 34px Georgia, serif';
    g.fillText('DR. K.H. IDHAM CHALID', cx, cy + 292 > H - 66 ? H - 66 : cy + 292);
    // lipatan + noda umur tipis (duit lama disimpan)
    g.strokeStyle = 'rgba(255,244,214,.35)'; g.lineWidth = 7;
    g.beginPath(); g.moveTo(726, 60); g.lineTo(700, H - 60); g.stroke();
    g.fillStyle = 'rgba(110,70,30,.14)';
    [[240, 500, 66], [900, 540, 52], [180, 210, 44]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
  });
  const back = ctex('uang-5000-2016-belakang', 1430, 650, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#b57e42'); gr.addColorStop(0.5, '#c98f52'); gr.addColorStop(1, '#96622f');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(90,52,20,.18)'; g.lineWidth = 2;
    for (let i = 0; i < 22; i++) { g.beginPath(); g.arc(715, 325, 60 + i * 30, 0, Math.PI * 2); g.stroke(); }
    g.strokeStyle = '#5e3a16'; g.lineWidth = 14; g.strokeRect(24, 24, W - 48, H - 48);
    g.strokeStyle = '#e8c88f'; g.lineWidth = 4; g.strokeRect(52, 52, W - 104, H - 104);
    // Gunung Bromo jauh kanan
    g.fillStyle = 'rgba(94,58,22,.5)';
    g.beginPath(); g.moveTo(880, 470); g.lineTo(1080, 250); g.lineTo(1180, 330); g.lineTo(1330, 470); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,240,210,.5)';
    g.beginPath(); g.ellipse(1080, 238, 66, 22, 0, 0, Math.PI * 2); g.fill();
    // penari Gambyong kiri (selendang melambai)
    const dx = 430, dy = 330;
    g.strokeStyle = '#5e3a16'; g.lineCap = 'round';
    g.lineWidth = 26; g.beginPath(); g.moveTo(dx, dy - 60); g.quadraticCurveTo(dx - 150, dy - 130, dx - 220, dy - 40); g.stroke();
    g.beginPath(); g.moveTo(dx, dy - 60); g.quadraticCurveTo(dx + 140, dy - 150, dx + 215, dy - 80); g.stroke();
    g.strokeStyle = '#e8c88f'; g.lineWidth = 20;
    g.beginPath(); g.moveTo(dx - 215, dy - 44); g.quadraticCurveTo(dx - 300, dy + 60, dx - 250, dy + 170); g.stroke();
    g.beginPath(); g.moveTo(dx + 210, dy - 84); g.quadraticCurveTo(dx + 300, dy + 20, dx + 255, dy + 150); g.stroke();
    g.fillStyle = '#6e2a22';
    g.beginPath(); g.moveTo(dx - 52, dy + 190); g.quadraticCurveTo(dx - 40, dy - 40, dx, dy - 84);
    g.quadraticCurveTo(dx + 40, dy - 40, dx + 52, dy + 190); g.closePath(); g.fill();
    g.fillStyle = '#e8c88f'; g.fillRect(dx - 46, dy + 30, 92, 22);
    g.fillStyle = '#d9a877'; g.beginPath(); g.ellipse(dx, dy - 128, 42, 52, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#241a12'; g.beginPath(); g.ellipse(dx, dy - 172, 46, 30, 0, Math.PI, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(dx + 40, dy - 178, 18, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#3f2408'; g.textAlign = 'center';
    g.font = '900 150px Georgia, serif'; g.fillText('5000', 1050, 210);
    g.font = 'bold 42px Georgia, serif'; g.fillText('TARI GAMBYONG', 430, 592);
    g.font = '900 52px Georgia, serif'; g.fillStyle = '#4a2c0e';
    g.fillText('BANK INDONESIA', 1050, 560);
    g.font = 'bold 36px Georgia, serif'; g.fillText('LIMA RIBU RUPIAH', 1050, 606);
  });
  return (<G {...props}>
    <B p={[0, 0, -0.006]} s={[0.94, 0.43, 0.01]} c="#a9713d" />
    <Card tex={front} p={[0, 0, 0.001]} w={0.94} h={0.427} />
    <Card tex={back} p={[0, 0, -0.012]} w={0.94} h={0.427} r={[0, Math.PI, 0]} />
  </G>);
};

/** dompet terbuka, uang 1998 tersimpan rapi di dalamnya */
export const Dompet1998: React.FC<PO & {open?: number}> = ({open = 1, ...props}) => (
  <G {...props}>
    <group rotation={[0, 0, -0.16 * open]}>
      <B p={[-0.24, 0, -0.03]} s={[0.48, 0.62, 0.05]} c="#5a3a22" />
      <B p={[-0.24, 0.1, 0.005]} s={[0.38, 0.2, 0.02]} c="#6e4a2c" />
      <B p={[-0.24, -0.14, 0.005]} s={[0.38, 0.18, 0.02]} c="#4a2e1a" />
    </group>
    <group rotation={[0, 0, 0.16 * open]}>
      <B p={[0.24, 0, -0.03]} s={[0.48, 0.62, 0.05]} c="#654226" />
      <Uang1998 p={[0.24, 0.04, 0.01]} s={0.46} />
    </group>
    <Cy p={[0, 0, -0.02]} r={0.035} h={0.62} c="#3f2814" />
  </G>);

/** overlay nenek: selendang batik miring di DADA-PINGGANG + bros di dada.
 *  Fix 14 Dec: versi lama setinggi mulut/pipi (bar pink dari mulut + bros
 *  merah di pipi). Sekarang ujung atas selendang jauh di bawah dagu,
 *  warna batik marun-coklat gelap (bukan pink terang), wajah bersih. */
export const SelendangNenek: React.FC<PO> = ({t = 0, ...props}) => {
  const sway = idleSway(t, 1.4) * 0.04;
  return (<G {...props}>
    <group rotation={[0, 0, sway]}>
      {/* sash diagonal dada->pinggang, lebar, motif garis emas tipis */}
      <B p={[-0.02, 0.5, 0.21]} s={[0.13, 0.4, 0.026]} c="#54253a" r={[0, 0, 0.62]} />
      <B p={[-0.02, 0.5, 0.228]} s={[0.03, 0.4, 0.014]} c="#c8a44a" r={[0, 0, 0.62]} />
      <B p={[0.06, 0.5, 0.224]} s={[0.018, 0.4, 0.014]} c="#a87a8a" r={[0, 0, 0.62]} />
      {/* ujung selendang jatuh di pinggang kiri */}
      <B p={[-0.2, 0.34, 0.19]} s={[0.11, 0.26, 0.024]} c="#48202f" r={[0, 0, 0.14]} />
      <B p={[-0.2, 0.23, 0.2]} s={[0.11, 0.035, 0.014]} c="#c8a44a" r={[0, 0, 0.14]} />
      {/* bros emas di dada kanan (di bawah dagu, bukan pipi) */}
      <Sp p={[0.14, 0.62, 0.24]} r={0.038} c="#e8c45a" s={[1, 1, 0.45]} />
      <Sp p={[0.14, 0.62, 0.26]} r={0.02} c="#8c5a2e" s={[1, 1, 0.4]} />
      {/* kain batik bawah: drape miring sopan bonceng */}
      <B p={[0.02, 0.2, 0.17]} s={[0.36, 0.18, 0.026]} c="#4e3644" r={[0, 0, -0.1]} />
      <B p={[0.02, 0.13, 0.185]} s={[0.36, 0.035, 0.016]} c="#c8a44a" r={[0, 0, -0.1]} />
    </group>
  </G>);
};

/** overlay ojol: tas selempang + strap miring di dada */
export const TasSelempang: React.FC<PO> = (props) => (
  <G {...props}>
    {/* strap diagonal dada-pinggang (fix 14 Dec: jangan sampai mulut) */}
    <B p={[-0.02, 0.42, 0.23]} s={[0.055, 0.38, 0.028]} c="#22242a" r={[0, 0, -0.62]} />
    <B p={[0.2, 0.26, 0.24]} s={[0.25, 0.27, 0.09]} c="#2e3238" />
    <B p={[0.2, 0.36, 0.3]} s={[0.25, 0.09, 0.028]} c="#1c9a3a" />
    <Sp p={[0.2, 0.31, 0.31]} r={0.025} c="#e8c45a" s={[1, 1, 0.5]} />
  </G>);

export const TongkatNenek: React.FC<PO> = (props) => (
  <G {...props}>
    <Cy p={[0, 0.45, 0]} r={0.022} h={0.9} c="#7a5230" rot={[0, 0, 0.08]} />
    <To p={[-0.05, 0.93, 0]} r={0.07} c="#8a5f36" rot={[0, 0, 0.6]} />
    <Cy p={[0.04, 0.03, 0]} r={0.03} h={0.06} c="#3a3f4a" />
  </G>);
export const TasJinjing: React.FC<PO> = ({t = 0, ...props}) => (
  <G {...props}><group rotation={[0, 0, idleSway(t, 0.8) * 0.06]}>
    <B p={[0, 0.3, 0]} s={[0.36, 0.42, 0.16]} c="#a8433a" />
    <B p={[0, 0.42, 0.09]} s={[0.36, 0.12, 0.02]} c="#8c342e" />
    <To p={[0, 0.56, 0]} r={0.11} c="#5a3a22" />
    <Sp p={[0, 0.36, 0.1]} r={0.035} c="#e8c45a" s={[1, 1, 0.5]} />
  </group></G>);
export const SandalNenek: React.FC<PO> = (props) => (
  <G {...props}>
    {[-0.11, 0.11].map((x, i) => (<group key={i} position={[x, 0.02, 0.06]}>
      <B p={[0, 0, 0]} s={[0.11, 0.035, 0.27]} c="#6e4a2c" />
      <B p={[0, 0.035, 0.05]} s={[0.1, 0.025, 0.05]} c="#8c5a7a" />
    </group>))}
  </G>);

/** overlay satpam: senter di sisi + badge nama readable */
export const SenterSatpam: React.FC<PO & {on?: boolean}> = ({on = false, ...props}) => (
  <G {...props}>
    <Cy p={[0, 0, 0]} r={0.045} h={0.24} c="#2e3238" rot={[0, 0, Math.PI / 2]} />
    <Cy p={[0.15, 0, 0]} r={0.065} h={0.08} c="#4a4f56" rot={[0, 0, Math.PI / 2]} />
    <Sp p={[0.2, 0, 0]} r={0.05} c={on ? '#ffe9a8' : '#c8d4dc'} s={[0.4, 1, 1]} />
    {on && <pointLight position={[0.35, 0, 0]} intensity={4} distance={5} color="#ffd98a" />}
  </G>);
export const BadgeSatpam: React.FC<PO> = (props) => {
  const tex = ctex('badge-satpam', 512, 160, (g, W, H) => {
    g.fillStyle = '#26262e'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#e8c45a'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20);
    g.fillStyle = '#e8c45a'; g.textAlign = 'center'; g.font = '900 84px Arial';
    g.fillText('SATPAM', W / 2, 112);
  });
  return (<G {...props}><Card tex={tex} w={0.34} h={0.11} /></G>);
};

export const Kentongan: React.FC<PO> = ({t = 0, ...props}) => (
  <G {...props}><group rotation={[0, 0, idleSway(t, 3.1) * 0.04]}>
    <Cy p={[0, 0.1, 0]} r={0.012} h={0.24} c="#5a4630" />
    <Cy p={[0, -0.28, 0]} r={0.09} h={0.55} c="#8a5f36" />
    <Cy p={[0, -0.28, 0.085]} r={0.028} h={0.34} c="#4a3018" />
    <Sp p={[0, 0.0, 0]} r={0.095} c="#7a5230" s={[1, 0.5, 1]} />
    <Cy p={[0.14, -0.3, 0.05]} r={0.016} h={0.34} c="#6e4a26" rot={[0, 0, 0.25]} />
  </group></G>);

/** papan jadwal ronda readable menghadap +z */
export const PapanJadwalRonda: React.FC<PO> = (props) => {
  const tex = ctex('jadwal-ronda', 768, 640, (g, W, H) => {
    g.fillStyle = '#f6efdc'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#14555a'; g.fillRect(0, 0, W, 104);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 58px Arial';
    g.fillText('JADWAL RONDA', W / 2, 72);
    g.fillStyle = '#26262e'; g.textAlign = 'left'; g.font = 'bold 46px Arial';
    ['SENIN   : Pak RT', 'SELASA  : Pak Satpam', 'RABU    : Mas Ojol', 'KAMIS   : Pak Haji', 'JUMAT   : Warga'].forEach((s, i) =>
      g.fillText(s, 56, 196 + i * 78));
    g.fillStyle = '#8c1f28'; g.textAlign = 'center'; g.font = '900 48px Arial';
    g.fillText('JAM 12 CEK GANG!', W / 2, H - 36);
  });
  return (<G {...props}>
    <B p={[0, 0, -0.03]} s={[1.06, 0.9, 0.05]} c="#6e4a26" />
    <Card tex={tex} p={[0, 0, 0.001]} w={0.98} h={0.82} />
  </G>);
};

/** pos ronda plus: bangku panjang menghadap kamera (+z), atap, papan, kentongan tiang kanan */
export const PosRondaPlus: React.FC<PO> = ({t = 0, ...props}) => (
  <G {...props}>
    {[[-1.05, -0.65], [1.05, -0.65], [-1.05, 0.65], [1.05, 0.65]].map(([x, z], i) => (
      <B key={i} p={[x, 1.15, z]} s={[0.11, 2.3, 0.11]} c="#6e4a26" />))}
    <B p={[0, 0.12, 0]} s={[2.5, 0.24, 1.7]} c="#8a7a5e" />
    {/* bangku panjang: dudukan + sandaran belakang -z (duduk menghadap +z kamera) */}
    <B p={[0, 0.52, -0.35]} s={[2.1, 0.09, 0.48]} c="#9a6a3e" />
    <B p={[0, 0.92, -0.58]} s={[2.1, 0.5, 0.06]} c="#8a5a34" r={[-0.1, 0, 0]} />
    <B p={[-0.95, 0.32, -0.35]} s={[0.09, 0.5, 0.42]} c="#6e4a26" />
    <B p={[0.95, 0.32, -0.35]} s={[0.09, 0.5, 0.42]} c="#6e4a26" />
    {/* atap genteng dua lereng */}
    <B p={[0, 2.62, 0.48]} s={[2.9, 0.1, 1.35]} c="#74402c" r={[0.5, 0, 0]} />
    <B p={[0, 2.62, -0.48]} s={[2.9, 0.1, 1.35]} c="#683826" r={[-0.5, 0, 0]} />
    <Cy p={[0, 2.95, 0]} r={0.07} h={2.9} c="#6e3624" rot={[0, 0, Math.PI / 2]} />
    {/* papan POS RONDA + jadwal di dinding belakang menghadap +z */}
    <B p={[0, 2.18, 0.72]} s={[1.5, 0.36, 0.05]} c="#14555a" />
    <PapanJadwalRonda p={[-0.55, 1.55, -0.62]} s={0.72} />
    <Kentongan p={[1.05, 1.95, 0.65]} t={t} />
    {/* lampu pos + kabel */}
    <Cy p={[0.45, 2.3, 0.2]} r={0.01} h={0.3} c="#22242a" />
    <Sp p={[0.45, 2.12, 0.2]} r={0.07} c="#ffe9a8" />
    <pointLight position={[0.45, 2.05, 0.35]} intensity={5} distance={7} color="#ffd98a" />
  </G>);

export const NisanKuburan: React.FC<PO & {name?: string}> = ({name = '', ...props}) => {
  const tex = ctex('nisan' + name, 384, 512, (g, W, H) => {
    g.fillStyle = '#c9c2b2'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#8a8272'; g.lineWidth = 8; g.strokeRect(18, 18, W - 36, H - 36);
    g.fillStyle = '#4a4438'; g.textAlign = 'center';
    g.font = '900 52px Georgia, serif'; g.fillText('ALM.', W / 2, 110);
    g.font = 'bold 44px Georgia, serif';
    (name || 'WARGA').split(' ').forEach((s, i) => g.fillText(s, W / 2, 200 + i * 58));
    g.font = 'bold 40px Georgia, serif'; g.fillText('— 2016 —', W / 2, H - 70);
  });
  return (<G {...props}>
    <B p={[0, 0.06, 0]} s={[0.62, 0.12, 0.9]} c="#9a9282" />
    <B p={[0, 0.1, 0.18]} s={[0.5, 0.08, 0.5]} c="#7a7262" />
    <group position={[0, 0.52, -0.28]} rotation={[-0.06, 0, 0]}>
      <B p={[0, 0, -0.04]} s={[0.44, 0.78, 0.07]} c="#b8b0a0" />
      <Sp p={[0, 0.39, -0.04]} r={0.22} c="#b8b0a0" s={[1, 0.55, 0.32]} />
      <Card tex={tex} p={[0, -0.02, 0.001]} w={0.38} h={0.66} />
    </group>
    {[[0.16, 0.32], [-0.14, 0.42], [0.05, 0.5]].map(([x, z], i) => (
      <Sp key={i} p={[x, 0.16, z]} r={0.045} c={['#e87ab0', '#f2b234', '#f4efe2'][i]} />))}
    <Sp p={[-0.2, 0.14, 0.3]} r={0.09} c="#3f6030" s={[1, 0.6, 1]} />
    <Sp p={[0.22, 0.13, 0.05]} r={0.08} c="#35542a" s={[1, 0.6, 1]} />
  </G>);
};

/** pagar kuburan rendah: besi + tiang batu, gerbang kecil tengah */
export const PagarKuburan: React.FC<PO & {w?: number}> = ({w = 3.2, ...props}) => {
  const n = Math.round(w / 0.26);
  return (<G {...props}>
    <B p={[0, 0.14, 0]} s={[w, 0.28, 0.16]} c="#8a8272" />
    {[0.55, 0.82].map((y, i) => <B key={i} p={[0, y, 0]} s={[w, 0.045, 0.04]} c="#2e3238" />)}
    {Array.from({length: n + 1}, (_, i) => {
      const x = -w / 2 + (i * w) / n;
      if (Math.abs(x) < 0.34) return null; // celah gerbang
      return <B key={i} p={[x, 0.55, 0]} s={[0.04, 0.62, 0.04]} c="#2e3238" />;
    })}
    {[-w / 2, -0.38, 0.38, w / 2].map((x, i) => (<group key={i} position={[x, 0, 0]}>
      <B p={[0, 0.5, 0]} s={[0.16, 1.0, 0.16]} c="#c9bda6" />
      <Sp p={[0, 1.06, 0]} r={0.1} c="#b45a32" />
    </group>))}
  </G>);
};

/** lampu gang kuning, lengan ke +x (ry=PI kalau di kanan supaya ke gang) */
export const LampuGang: React.FC<PO & {on?: boolean; flicker?: number}> = ({on = true, flicker = 1, ...props}) => (
  <G {...props}>
    <Cy p={[0, 1.9, 0]} r={0.05} h={3.8} c="#3a3f4a" />
    <Cy p={[0.42, 3.75, 0]} r={0.032} h={0.9} c="#3a3f4a" rot={[0, 0, Math.PI / 2 - 0.14]} />
    <B p={[0.86, 3.66, 0]} s={[0.36, 0.1, 0.22]} c="#2e3238" />
    <Sp p={[0.86, 3.58, 0]} r={0.085} c={on && flicker > 0.4 ? '#ffe9a8' : '#8a8f96'} s={[1.4, 0.65, 1]} />
    {on && flicker > 0.05 && <>
      <pointLight position={[0.86, 3.5, 0]} intensity={13 * flicker} distance={11} color="#ffd98a" />
      <mesh geometry={CONE} position={[0.86, 1.9, 0]} scale={[1.15, 3.4, 1.15]}>
        <meshBasicMaterial color="#ffd98a" transparent opacity={0.07 * flicker} blending={THREE.AdditiveBlending} depthWrite={false} fog={false} />
      </mesh>
    </>}
  </G>);

/** papan gang readable menghadap +z */
export const PapanGang: React.FC<PO & {text?: string; sub?: string}> = ({text = 'GANG KENANGA', sub = 'RT 05 RW 02', ...props}) => {
  const tex = ctex('papan-gang' + text, 1024, 384, (g, W, H) => {
    g.fillStyle = '#1c5a3a'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f4efe2'; g.lineWidth = 8; g.strokeRect(16, 16, W - 32, H - 32);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 118px Arial';
    g.fillText(text, W / 2, 168);
    g.fillStyle = '#f2e3a0'; g.font = 'bold 72px Arial'; g.fillText(sub, W / 2, 292);
  });
  return (<G {...props}>
    <Cy p={[-0.55, 0.85, -0.04]} r={0.04} h={1.7} c="#5a4630" />
    <Cy p={[0.55, 0.85, -0.04]} r={0.04} h={1.7} c="#5a4630" />
    <B p={[0, 1.78, -0.03]} s={[1.66, 0.66, 0.05]} c="#4a3826" />
    <Card tex={tex} p={[0, 1.78, 0.001]} w={1.58} h={0.59} />
  </G>);
};

/** daun kering lewat tertiup (beat hilang) */
export const DaunLewat: React.FC<{t: number; p?: V3}> = ({t, p = [0, 0, 0]}) => (
  <group position={p}>{Array.from({length: 14}, (_, i) => {
    const ph = (t * 0.55 + i / 14) % 1;
    const x = -2.2 + ph * 4.6, y = 0.25 + Math.sin(ph * 9 + i * 2.2) * 0.3 + ph * 0.5;
    return <B key={i} p={[x, y, Math.sin(i * 3.7) * 0.5]} s={[0.17, 0.015, 0.12]}
      c={['#a87a3a', '#8a5f2e', '#c29a4a'][i % 3]} r={[ph * 7 + i, i * 1.3, ph * 5]} />;
  })}</group>);
