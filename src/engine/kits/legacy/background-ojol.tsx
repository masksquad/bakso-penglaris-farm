// NEW permanent kit file (2026-12-14, Ojol Nenek build; Sunpeb: background
// Bakso+Kontrakan kurang, dunia harus LUAS). Layered depth for every shot:
//  BACKGROUND jauh : bukit berlapis, skyline kampung/kota + jendela menyala,
//                    menara air, masjid jauh, pohon lapisan jauh (2 baris),
//                    warung/toko jauh menyala, deretan rumah memanjang,
//                    tiang listrik + kabel memanjang kiri-kanan,
//                    jalan bercabang ke belakang, kabut malam berlapis.
//  FOREGROUND      : tiang + kabel melintang atas frame, daun pohon sudut,
//                    jemuran/pagar tepi frame (di x ekstrem, tidak menutup subjek).
// Night mode adds bintang + bulan sabit. All signs face +z, never mirrored.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {idleSway} from './motion';

type V3 = [number, number, number];
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 12), SPH = new THREE.SphereGeometry(1, 14, 10);
const CONE = new THREE.CylinderGeometry(0.05, 1, 1, 14);
const matCache = new Map<string, THREE.Material>();
const M = (c: string, o = 1) => {
  const k = c + o;
  if (!matCache.has(k)) matCache.set(k, o < 1
    ? new THREE.MeshStandardMaterial({color: c, transparent: true, opacity: o, roughness: 0.6, depthWrite: false})
    : lookToon({color: c}));
  return matCache.get(k)!;
};
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; o?: number}> = ({p, s, c, r = [0, 0, 0], o}) => (
  <mesh geometry={BOX} material={M(c, o)} position={p} scale={s} rotation={r} castShadow receiveShadow />);
const Cy: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3}> = ({p, r, h, c, rot = [0, 0, 0]}) => (
  <mesh geometry={CYL} material={M(c)} position={p} scale={[r, h, r]} rotation={rot} castShadow receiveShadow />);
const Sp: React.FC<{p: V3; r: number; c: string; s?: V3; o?: number}> = ({p, r, c, s = [1, 1, 1], o}) => (
  <mesh geometry={SPH} material={M(c, o)} position={p} scale={[r * s[0], r * s[1], r * s[2]]} castShadow />);

const texCache = new Map<string, THREE.CanvasTexture>();
function ctex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  if (!texCache.has(key)) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d')!, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    texCache.set(key, t);
  }
  return texCache.get(key)!;
}
const Card: React.FC<{tex: THREE.Texture; p: V3; w: number; h: number; o?: number}> = ({tex, p, w, h, o = 1}) => (
  <mesh geometry={PLANE} position={p} scale={[w, h, 1]}>
    <meshBasicMaterial map={tex} toneMapped={false} transparent={o < 1} opacity={o} depthWrite={o >= 1} fog={false} />
  </mesh>);

/** langit malam berbintang + bulan sabit (jauh di belakang semua) */
export const NightSkyPlus: React.FC = () => {
  const tex = ctex('nightsky-plus', 2048, 640, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#0a1130'); gr.addColorStop(0.55, '#18265a'); gr.addColorStop(1, '#2e447c');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    let seed = 97; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < 620; i++) {
      g.fillStyle = `rgba(255,255,240,${0.3 + rnd() * 0.7})`;
      const r = rnd() < 0.07 ? 3.4 : 1.7;
      g.beginPath(); g.arc(rnd() * W, rnd() * H * 0.85, r, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#f6ead0'; g.beginPath(); g.arc(W * 0.78, H * 0.2, 54, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#141f4a'; g.beginPath(); g.arc(W * 0.78 + 36, H * 0.2 - 15, 48, 0, Math.PI * 2); g.fill();
  });
  return <Card tex={tex} p={[0, 9.5, -26]} w={86} h={26} />;
};

/** bukit berlapis jauh (siluet 2 lapis) */
const Hills: React.FC<{night: boolean}> = ({night}) => {
  const tex = ctex('bukit' + night, 2048, 512, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const layer = (base: number, amp: number, col: string, seed0: number) => {
      let seed = seed0; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
      g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
      let y = base;
      for (let x = 0; x <= W; x += 64) { y = base + (rnd() - 0.5) * amp; g.lineTo(x, y); }
      g.lineTo(W, H); g.closePath(); g.fill();
    };
    layer(H * 0.42, 90, night ? '#1c2a52' : '#7a9a7e', 31);
    layer(H * 0.62, 70, night ? '#14203f' : '#5d8266', 57);
    // lampu-lampu kampung di bukit
    let seed = 71; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < (night ? 90 : 0); i++) {
      g.fillStyle = `rgba(255,214,140,${0.5 + rnd() * 0.5})`;
      g.beginPath(); g.arc(rnd() * W, H * 0.55 + rnd() * H * 0.4, 2.6, 0, Math.PI * 2); g.fill();
    }
  });
  return (<mesh geometry={PLANE} position={[0, 3.4, -23]} scale={[84, 9.5, 1]}>
    <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} fog={false} />
  </mesh>);
};

/** skyline kampung/kota jauh: deretan rumah + gedung + jendela menyala */
const Skyline: React.FC<{night: boolean}> = ({night}) => {
  const houses: [number, number, number, string][] = [
    [-19, 3.2, 2.6, '#4a5570'], [-15.8, 4.4, 3.4, '#55627e'], [-12.6, 3.0, 2.4, '#46536e'],
    [-9.8, 5.2, 3.8, '#5d6a88'], [-6.8, 3.4, 2.8, '#4a5570'], [-4.2, 4.6, 3.2, '#525f7c'],
    [4.6, 4.2, 3.0, '#4a5570'], [7.4, 5.6, 3.6, '#5d6a88'], [10.6, 3.4, 2.6, '#46536e'],
    [13.4, 4.8, 3.4, '#55627e'], [16.6, 3.2, 2.8, '#4a5570'], [19.4, 4.4, 3.2, '#525f7c'],
  ];
  return (<group position={[0, 0, -17]}>
    {houses.map(([x, w, h, c], i) => (<group key={i} position={[x, 0, (i % 3) * -1.4]}>
      <B p={[0, h / 2, 0]} s={[w, h, 2.4]} c={night ? c : '#a8b4c4'} />
      <B p={[0, h + 0.32, 0.35]} s={[w + 0.5, 0.14, 1.9]} c={night ? '#2e3850' : '#7a4a3a'} r={[0.5, 0, 0]} />
      <B p={[0, h + 0.32, -0.35]} s={[w + 0.5, 0.14, 1.9]} c={night ? '#28324a' : '#6e4234'} r={[-0.5, 0, 0]} />
      {Array.from({length: 6}, (_, j) => {
        const wx = -w / 2 + 0.55 + (j % 3) * (w - 1.1) / 2, wy = 0.8 + Math.floor(j / 3) * (h - 1.4) / Math.max(1, 1);
        const lit = night && ((i * 7 + j * 3) % 4 !== 0);
        return <B key={j} p={[wx, Math.min(h - 0.5, wy + 0.4), 1.22]} s={[0.42, 0.55, 0.03]} c={lit ? '#ffd98a' : (night ? '#232e48' : '#cfe0ee')} />;
      })}
    </group>))}
    {/* menara air + antena kota */}
    <group position={[1.8, 0, -2]}>
      {[[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].map(([x, z], i) => (
        <Cy key={i} p={[x, 2.6, z]} r={0.09} h={5.2} c={night ? '#3a4662' : '#8a94a4'} />))}
      <Cy p={[0, 5.9, 0]} r={1.15} h={1.5} c={night ? '#46536e' : '#a8b4c4'} />
      <mesh geometry={CONE} material={M(night ? '#2e3850' : '#7a4a3a')} position={[0, 7.1, 0]} scale={[1.3, 1.0, 1.3]} />
    </group>
    <group position={[-2.2, 0, -3]}>
      <Cy p={[0, 3.6, 0]} r={0.05} h={7.2} c={night ? '#3a4662' : '#8a94a4'} />
      {[5.4, 6.2, 7.0].map((y, i) => <B key={i} p={[0, y, 0]} s={[1.5 - i * 0.35, 0.06, 0.06]} c={night ? '#3a4662' : '#8a94a4'} />)}
      {night && <Sp p={[0, 7.3, 0]} r={0.11} c="#ff5a4a" />}
    </group>
  </group>);
};

/** pohon lapisan jauh: dua baris siluet pohon besar */
const FarTrees: React.FC<{night: boolean; t: number}> = ({night, t}) => {
  const row = (z: number, s: number, col: string, off: number) => (
    <group position={[0, 0, z]}>{Array.from({length: 13}, (_, i) => {
      const x = -21 + i * 3.5 + off, sway = idleSway(t, 0.6 + i * 0.23) * 0.02;
      return (<group key={i} position={[x, 0, (i % 2) * -0.8]} rotation={[0, 0, sway]} scale={s * (0.85 + (i % 4) * 0.12)}>
        <Cy p={[0, 1.1, 0]} r={0.13} h={2.2} c={night ? '#1e2a22' : '#5a4630'} />
        <Sp p={[0, 2.9, 0]} r={1.25} c={col} s={[1.15, 0.9, 0.8]} />
        <Sp p={[0.8, 2.4, 0.2]} r={0.85} c={col} s={[1, 0.85, 0.75]} />
        <Sp p={[-0.8, 2.5, -0.1]} r={0.8} c={col} s={[1, 0.85, 0.75]} />
      </group>);
    })}</group>);
  return (<>
    {row(-13.5, 1.25, night ? '#1c2e2a' : '#4a7a4e', 0)}
    {row(-9.5, 0.95, night ? '#22382e' : '#3f7a3a', 1.7)}
  </>);
};

/** warung/toko jauh menyala (kiri + kanan), papan readable menghadap +z */
const WarungJauh: React.FC<{p: V3; text: string; night: boolean; flip?: boolean}> = ({p, text, night, flip}) => {
  const tex = ctex('warung' + text, 1024, 256, (g, W, H) => {
    g.fillStyle = '#8c1f28'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f4efe2'; g.lineWidth = 8; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 104px Arial';
    g.fillText(text, W / 2, 162);
  });
  return (<group position={p} rotation={[0, flip ? -0.22 : 0.22, 0]}>
    <B p={[0, 1.25, 0]} s={[3.4, 2.5, 2.2]} c={night ? '#6e5a44' : '#d8b078'} />
    <B p={[0, 2.85, 0.5]} s={[3.9, 0.12, 1.7]} c="#74402c" r={[0.45, 0, 0]} />
    <B p={[0, 2.85, -0.5]} s={[3.9, 0.12, 1.7]} c="#683826" r={[-0.45, 0, 0]} />
    <B p={[0, 2.42, 1.16]} s={[3.2, 0.62, 0.06]} c="#5a2018" />
    <Card tex={tex} p={[0, 2.42, 1.2]} w={3.1} h={0.55} />
    {/* etalase menyala + rak barang */}
    <B p={[-0.7, 1.05, 1.12]} s={[1.7, 1.5, 0.06]} c={night ? '#ffd98a' : '#cfe0ee'} />
    {[-1.25, -0.7, -0.15].map((x, i) => <B key={i} p={[x, 0.85 + (i % 2) * 0.45, 1.17]} s={[0.34, 0.4, 0.03]} c={['#c2262c', '#2e6ea8', '#3a8a4a'][i]} />)}
    <B p={[0.95, 0.95, 1.12]} s={[0.85, 1.9, 0.07]} c="#4a3826" />
    {night && <pointLight position={[0, 1.6, 1.8]} intensity={7} distance={8} color="#ffd98a" />}
    {/* tenda + meja + bangku depan warung (menghadap jalan +z) */}
    <B p={[0, 2.05, 1.75]} s={[3.5, 0.06, 1.3]} c="#2e6ea8" r={[0.28, 0, 0]} />
    <B p={[-1.0, 0.42, 2.0]} s={[1.1, 0.07, 0.55]} c="#8a5a34" />
    <B p={[-1.0, 0.22, 2.0]} s={[0.08, 0.44, 0.45]} c="#6e4a26" />
    <B p={[-1.0, 0.3, 2.55]} s={[1.1, 0.06, 0.3]} c="#9a6a3e" />
  </group>);
};

/** tiang listrik memanjang + kabel melintasi dunia (sag antar tiang) */
const TiangKabel: React.FC<{night: boolean}> = ({night}) => {
  const xs = [-18, -12, -6, 0, 6, 12, 18];
  const cable = (x0: number, x1: number, y: number, z: number, key: string) => {
    const pts: V3[] = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      pts.push([x0 + (x1 - x0) * u, y - Math.sin(u * Math.PI) * 0.55, z]);
    }
    return (<group key={key}>{pts.slice(0, -1).map((a, i) => {
      const b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return <B key={i} p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z]} s={[len + 0.02, 0.025, 0.025]}
        c="#14161c" r={[0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]} />;
    })}</group>);
  };
  return (<group position={[0, 0, -1.6]}>
    {xs.map((x, i) => (<group key={i} position={[x, 0, 0]}>
      <Cy p={[0, 2.6, 0]} r={0.09} h={5.2} c={night ? '#2e3238' : '#5a4630'} />
      <B p={[0, 4.85, 0]} s={[1.5, 0.08, 0.08]} c={night ? '#2e3238' : '#5a4630'} />
      <B p={[0, 4.35, 0]} s={[1.1, 0.07, 0.07]} c={night ? '#2e3238' : '#5a4630'} />
      {[-0.65, 0, 0.65].map((dx, j) => <Sp key={j} p={[dx, 4.98, 0]} r={0.055} c="#c8d4dc" />)}
      <B p={[0.28, 3.4, 0.12]} s={[0.42, 0.6, 0.3]} c="#4a4f56" />
    </group>))}
    {xs.slice(0, -1).map((x, i) => cable(x - 0.65, xs[i + 1] - 0.65, 4.98, 0, 'a' + i))}
    {xs.slice(0, -1).map((x, i) => cable(x + 0.65, xs[i + 1] + 0.65, 4.98, 0, 'b' + i))}
    {xs.slice(0, -1).map((x, i) => cable(x, xs[i + 1], 4.42, 0.05, 'c' + i))}
  </group>);
};

/** kabut malam berlapis: band lembut di beberapa kedalaman */
const Kabut: React.FC<{t: number}> = ({t}) => {
  const tex = ctex('kabut', 1024, 256, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    let seed = 13; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < 46; i++) {
      const x = rnd() * W, y = H * 0.3 + rnd() * H * 0.55, r = 70 + rnd() * 170;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(190,205,235,.34)'); gr.addColorStop(1, 'rgba(190,205,235,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
  });
  const band = (z: number, y: number, w: number, h: number, o: number, drift: number) => (
    <mesh geometry={PLANE} position={[Math.sin(t * 0.07 + drift) * 1.6, y, z]} scale={[w, h, 1]}>
      <meshBasicMaterial map={tex} transparent opacity={o} depthWrite={false} fog={false} />
    </mesh>);
  return (<>
    {band(-11, 1.5, 52, 4.2, 0.75, 0)}
    {band(-6.5, 1.0, 44, 3.0, 0.55, 2.1)}
    {band(1.2, 0.55, 36, 1.9, 0.34, 4.2)}
  </>);
};

/** jalan bercabang: gang cabang diagonal ke belakang + paving */
const JalanCabang: React.FC = () => (<group>
  <mesh geometry={PLANE} material={M('#6e5a44')} rotation={[-Math.PI / 2, 0, 0.62]} position={[8.6, 0.02, 1.6]} scale={[11, 2.1, 1]} receiveShadow />
  <mesh geometry={PLANE} material={M('#65523e')} rotation={[-Math.PI / 2, 0, -0.5]} position={[-9.2, 0.02, 1.2]} scale={[10, 1.9, 1]} receiveShadow />
  {Array.from({length: 9}, (_, i) => (
    <B key={i} p={[5.4 + i * 0.82, 0.035, 4.35 - i * 0.58]} s={[0.62, 0.05, 0.44]} c="#9a8a70" r={[0, 0.62, 0]} />))}
  {Array.from({length: 8}, (_, i) => (
    <B key={'l' + i} p={[-6.2 - i * 0.8, 0.035, 4.1 - i * 0.5]} s={[0.6, 0.05, 0.42]} c="#948468" r={[0, -0.5, 0]} />))}
</group>);

/** deretan rumah gang memanjang kiri-kanan (mid-background, jendela sebagian nyala) */
const DeretRumah: React.FC<{night: boolean}> = ({night}) => {
  const row: [number, string, string][] = [
    [-13.5, '#c9a878', '#7a3a2e'], [-10.2, '#b8c4a8', '#6e4234'], [11.8, '#d8b078', '#74402c'], [15.2, '#c4b49a', '#683826'],
  ];
  return (<group position={[0, 0, 0.6]}>{row.map(([x, wall, roof], i) => (
    <group key={i} position={[x, 0, (i % 2) * -1.2]}>
      <B p={[0, 1.35, 0]} s={[3.1, 2.7, 2.6]} c={wall} />
      <B p={[0, 3.05, 0.62]} s={[3.7, 0.12, 1.85]} c={roof} r={[0.52, 0, 0]} />
      <B p={[0, 3.05, -0.62]} s={[3.7, 0.12, 1.85]} c={roof} r={[-0.52, 0, 0]} />
      <B p={[-0.75, 0.95, 1.32]} s={[0.8, 1.9, 0.08]} c="#5f4630" />
      <Sp p={[-0.45, 0.95, 1.4]} r={0.04} c="#c8a83a" />
      <B p={[0.75, 1.6, 1.32]} s={[0.95, 1.05, 0.07]} c="#e8dfca" />
      <B p={[0.75, 1.6, 1.37]} s={[0.8, 0.9, 0.03]} c={night && i % 2 === 0 ? '#ffd98a' : (night ? '#1c2438' : '#cfe0ee')} />
      <B p={[0, 0.08, 1.75]} s={[2.6, 0.16, 0.9]} c="#8a7a5e" />
    </group>))}</group>);
};

/** foreground frame: tiang+kabel atas, daun sudut, jemuran tepi (x ekstrem) */
export const ForegroundFrame: React.FC<{t: number; night: boolean}> = ({t, night}) => {
  const sway = idleSway(t, 1.9) * 0.03;
  return (<group>
    {/* kabel melintang atas frame (foreground depth) */}
    {Array.from({length: 16}, (_, i) => {
      const u0 = i / 16, u1 = (i + 1) / 16;
      const x0 = -13 + u0 * 26, x1 = -13 + u1 * 26;
      const y0 = 5.1 - Math.sin(u0 * Math.PI) * 0.7, y1 = 5.1 - Math.sin(u1 * Math.PI) * 0.7;
      const len = Math.hypot(x1 - x0, y1 - y0);
      return <B key={i} p={[(x0 + x1) / 2, (y0 + y1) / 2, 9.6]} s={[len + 0.02, 0.03, 0.03]} c="#101218"
        r={[0, 0, Math.atan2(y1 - y0, x1 - x0)]} />;
    })}
    {/* tiang foreground kiri jauh dari subjek */}
    <group position={[-8.6, 0, 9.4]}>
      <Cy p={[0, 2.7, 0]} r={0.11} h={5.4} c="#2e3238" />
      <B p={[0.5, 5.0, 0]} s={[1.7, 0.09, 0.09]} c="#2e3238" />
      <Sp p={[1.25, 5.12, 0]} r={0.06} c="#c8d4dc" />
    </group>
    {/* daun pohon sudut kanan atas foreground */}
    <group position={[8.9, 4.4, 9.2]} rotation={[0, 0, sway]}>
      <Cy p={[0.7, 0.8, 0]} r={0.09} h={2.2} c="#3a2c1e" rot={[0, 0, 0.7]} />
      {[[0, 0, 0, 1.15], [-0.9, -0.35, 0.2, 0.85], [0.75, -0.3, -0.15, 0.9], [-0.35, 0.55, 0.1, 0.8]].map(([x, y, z, r], i) => (
        <Sp key={i} p={[x, y, z]} r={r} c={night ? '#1e3328' : '#2e6e34'} s={[1.2, 0.75, 0.7]} />))}
    </group>
    {/* jemuran tepi kiri foreground */}
    <group position={[-9.4, 0, 8.2]} rotation={[0, 0.5, 0]}>
      <Cy p={[-1.1, 0.95, 0]} r={0.04} h={1.9} c="#6e4a26" />
      <Cy p={[1.1, 0.95, 0]} r={0.04} h={1.9} c="#6e4a26" />
      <Cy p={[0, 1.84, 0]} r={0.01} h={2.3} c="#8a8f96" rot={[0, 0, Math.PI / 2]} />
      {[[-0.7, '#c8432a'], [-0.15, '#f4efe2'], [0.45, '#2f6f73']].map(([x, c], i) => (
        <group key={i} position={[x as number, 1.84, 0]} rotation={[idleSway(t, 1.2 + i) * 0.09, 0, 0]}>
          <B p={[0, -0.34, 0]} s={[0.46, 0.66, 0.02]} c={c as string} />
        </group>))}
    </group>
  </group>);
};


/* ===== EKSPANSI DUNIA 14 Dec (Sunpeb: background jangan cuma rumah-rumah) ===== */

/** gunung berapi jauh + awan + burung malam */
const GunungAwanBurung: React.FC<{night: boolean; t: number}> = ({night, t}) => (<>
  <group position={[-14.5, 0, -21]}>
    <mesh geometry={CONE} material={M(night ? '#232f52' : '#5d7a8a')} position={[0, 3.6, 0]} scale={[6.2, 7.2, 3.2]} />
    <mesh geometry={CONE} material={M(night ? '#3a4a78' : '#8aa4b4')} position={[0, 6.55, 0.1]} scale={[1.55, 1.5, 0.95]} />
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.05 + i / 3) % 1;
      return <Sp key={i} p={[ph * 1.8, 7.5 + ph * 1.6, 0]} r={0.45 + ph * 0.75}
        c={night ? '#39466e' : '#e8eef2'} s={[1.35, 0.62, 0.7]} />;
    })}
    {night && Array.from({length: 26}, (_, i) => (
      <Sp key={'l' + i} p={[-3.6 + (i * 37 % 72) / 10, 0.5 + (i * 23 % 30) / 10, 1.7]} r={0.055} c="#ffd98a" />))}
  </group>
  {/* awan melayang dua lapis */}
  {[[-7, 8.6, -20, 1], [5, 9.4, -21, 1.35], [13, 8.2, -19, 0.85]].map(([x, y, z, k], i) => (
    <group key={i} position={[x + Math.sin(t * 0.045 + i * 2.1) * 1.5, y, z]} scale={k}>
      <Sp p={[0, 0, 0]} r={1.15} c={night ? '#2c3a66' : '#ffffff'} s={[1.7, 0.52, 0.7]} />
      <Sp p={[1.15, 0.16, 0]} r={0.85} c={night ? '#334274' : '#ffffff'} s={[1.5, 0.55, 0.7]} />
      <Sp p={[-1.2, 0.1, 0]} r={0.75} c={night ? '#28355e' : '#f2f6fa'} s={[1.45, 0.5, 0.7]} />
    </group>))}
  {/* burung malam: siluet V mengepak melintas */}
  {Array.from({length: 7}, (_, i) => {
    const x = -17 + ((t * 0.55 + i * 4.6) % 36), y = 6.4 + (i % 3) * 0.55 + Math.sin(t * 1.3 + i) * 0.14;
    const flap = Math.sin(t * 7 + i * 1.7) * 0.55;
    return (<group key={'b' + i} position={[x, y, -15.5 - (i % 2)]} rotation={[0, 0, 0.06]}>
      <B p={[-0.22, 0.06, 0]} s={[0.46, 0.045, 0.05]} c="#10182e" r={[0, 0, flap]} />
      <B p={[0.22, 0.06, 0]} s={[0.46, 0.045, 0.05]} c="#10182e" r={[0, 0, -flap]} />
      <Sp p={[0, 0, 0]} r={0.075} c="#10182e" s={[1.5, 0.75, 0.75]} />
    </group>);
  })}
</>);

/** gedung kota tinggi jauh kiri-kanan + lampu kota bokeh */
const GedungKotaBokeh: React.FC<{night: boolean}> = ({night}) => {
  const tex = ctex('bokeh-kota', 1024, 256, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    let seed = 41; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < 130; i++) {
      const x = rnd() * W, y = H * 0.25 + rnd() * H * 0.72, r = 5 + rnd() * 17;
      const col = ['255,214,140', '255,170,110', '190,220,255', '255,240,200'][i % 4];
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${col},.8)`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
  });
  const tower = (x: number, z: number, w: number, h: number, seed: number) => (
    <group position={[x, 0, z]}>
      <B p={[0, h / 2, 0]} s={[w, h, 2.6]} c={night ? '#39466a' : '#9ab0c4'} />
      <B p={[0, h + 0.22, 0]} s={[w + 0.3, 0.44, 2.9]} c={night ? '#2c3856' : '#7a94ac'} />
      {Array.from({length: 28}, (_, j) => {
        const wx = -w / 2 + 0.5 + (j % 4) * (w - 1) / 3, wy = 0.9 + Math.floor(j / 4) * (h - 1.6) / 6;
        const lit = night && ((seed + j * 5) % 5 !== 0);
        return <B key={j} p={[wx, wy, 1.32]} s={[0.4, 0.52, 0.03]} c={lit ? '#ffe2a0' : (night ? '#263252' : '#d4e6f2')} />;
      })}
      {night && <Sp p={[0, h + 0.62, 0]} r={0.12} c="#ff5a4a" />}
    </group>);
  return (<>
    {tower(-13.2, -14.5, 3.6, 10.5, 3)}{tower(12.9, -15, 4.0, 12, 7)}{tower(16.8, -13.5, 3.2, 8.6, 11)}
    {night && <mesh geometry={PLANE} position={[0, 1.7, -14.8]} scale={[46, 3.6, 1]}>
      <meshBasicMaterial map={tex} transparent opacity={0.75} depthWrite={false} fog={false} />
    </mesh>}
  </>);
};

/** musholla kubah + menara jauh, papan readable */
const Musholla: React.FC<{night: boolean}> = ({night}) => {
  const tex = ctex('musholla-sign', 1024, 224, (g, W, H) => {
    g.fillStyle = '#14555a'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f2e3a0'; g.lineWidth = 7; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 104px Arial';
    g.fillText('MUSHOLLA AL-IKHLAS', W / 2, 148);
  });
  return (<group position={[-8.9, 0, -8.2]} rotation={[0, 0.14, 0]}>
    <B p={[0, 1.35, 0]} s={[4.4, 2.7, 3.2]} c={night ? '#b8c8bc' : '#eef2e4'} />
    <B p={[0, 2.82, 0]} s={[4.8, 0.26, 3.6]} c="#2e7a6e" />
    {/* kubah bawang + bulan sabit */}
    <Sp p={[0, 3.55, 0]} r={1.25} c="#2e9a7e" s={[1, 0.92, 1]} />
    <mesh geometry={CONE} material={M('#2e9a7e')} position={[0, 4.85, 0]} scale={[0.42, 0.95, 0.42]} />
    <Cy p={[0, 5.5, 0]} r={0.035} h={0.5} c="#e8c45a" />
    <Sp p={[0, 5.86, 0]} r={0.17} c="#f2d878" />
    <Sp p={[0.09, 5.93, 0.02]} r={0.14} c={night ? '#18265a' : '#bfe0f2'} />
    {/* menara */}
    <group position={[2.85, 0, -0.5]}>
      <B p={[0, 2.5, 0]} s={[0.85, 5.0, 0.85]} c={night ? '#a8bcb0' : '#e4ecdc'} />
      <B p={[0, 4.35, 0]} s={[1.25, 0.22, 1.25]} c="#2e7a6e" />
      <mesh geometry={CONE} material={M('#2e9a7e')} position={[0, 5.45, 0]} scale={[0.72, 1.5, 0.72]} />
      <B p={[0, 3.8, 0.44]} s={[0.5, 0.75, 0.04]} c={night ? '#ffd98a' : '#9fc4d8'} />
      {night && <pointLight position={[0, 4.4, 0.8]} intensity={6} distance={8} color="#ffd98a" />}
    </group>
    {/* jendela lengkung menyala + pintu + papan */}
    {[-1.45, 0, 1.45].map((x, i) => (<group key={i} position={[x, 1.55, 1.62]}>
      <B p={[0, -0.18, 0]} s={[0.72, 1.25, 0.05]} c={night ? '#ffd98a' : '#9fc4d8'} />
      <Sp p={[0, 0.45, 0]} r={0.36} c={night ? '#ffd98a' : '#9fc4d8'} s={[1, 0.8, 0.16]} />
    </group>))}
    <Card tex={tex} p={[0, 2.42, 1.66]} w={3.4} h={0.74} />
    <B p={[0, 0.14, 2.15]} s={[4.9, 0.28, 1.15]} c="#8a9a8a" />
  </group>);
};

/** pasar tenda kanan jauh: deret tenda garis, sign PASAR, peti + lampu gantung */
const PasarTenda: React.FC<{night: boolean; t: number}> = ({night, t}) => {
  const tex = ctex('pasar-sign', 1024, 256, (g, W, H) => {
    g.fillStyle = '#8c5a1c'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f4efe2'; g.lineWidth = 8; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 118px Arial';
    g.fillText('PASAR KENANGA', W / 2, 168);
  });
  const tent = (x: number, c1: string, c2: string, i: number) => (
    <group position={[x, 0, (i % 2) * -0.7]}>
      {[[-1.05, 0.75], [1.05, 0.75], [-1.05, -0.75], [1.05, -0.75]].map(([dx, dz], j) => (
        <Cy key={j} p={[dx, 1.0, dz]} r={0.045} h={2.0} c="#6e4a26" />))}
      {Array.from({length: 5}, (_, j) => (
        <B key={'r' + j} p={[-1.04 + j * 0.52, 2.28, 0]} s={[0.54, 0.07, 2.15]} c={j % 2 ? c2 : c1} r={[0.34, 0, 0]} />))}
      <B p={[0, 0.78, 0.55]} s={[2.15, 0.12, 0.85]} c="#8a5a34" />
      <B p={[-0.8, 0.38, 0.55]} s={[0.1, 0.76, 0.7]} c="#6e4a26" />
      <B p={[0.8, 0.38, 0.55]} s={[0.1, 0.76, 0.7]} c="#6e4a26" />
      {[-0.65, 0, 0.65].map((dx, j) => (
        <Sp key={'g' + j} p={[dx, 1.06, 0.55]} r={0.27} c={['#e87a2e', '#7ab648', '#c2262c'][(i + j) % 3]} s={[1.15, 0.62, 0.9]} />))}
      <B p={[1.35, 0.3, 0.9]} s={[0.55, 0.6, 0.55]} c="#a87a44" />
      {night && <Sp p={[0, 1.95, 0.85]} r={0.075} c="#ffe9a8" />}
    </group>);
  return (<group position={[11.0, 0, -4.9]} rotation={[0, -0.18, 0]}>
    <Card tex={tex} p={[0, 3.35, 0.6]} w={4.6} h={1.15} />
    <Cy p={[-2.15, 1.55, 0.5]} r={0.06} h={3.1} c="#5a4630" />
    <Cy p={[2.15, 1.55, 0.5]} r={0.06} h={3.1} c="#5a4630" />
    {tent(-2.6, '#c2262c', '#f4efe2', 0)}{tent(0, '#2e6ea8', '#f4efe2', 1)}{tent(2.6, '#2e8a4a', '#f2e3a0', 2)}
    {night && <pointLight position={[0, 2.2, 1.6]} intensity={9} distance={10} color="#ffd98a" />}
    {/* lampu gantung antar tenda */}
    {Array.from({length: 9}, (_, i) => (
      <Sp key={i} p={[-3.4 + i * 0.85, 2.72 - Math.sin((i / 8) * Math.PI) * 0.28, 1.15]}
        r={0.055 + Math.sin(t * 3 + i * 1.6) * 0.008} c={['#ffd98a', '#ffb35e', '#ffe9a8'][i % 3]} />))}
  </group>);
};

/** sekolah kiri jauh + tiang bendera */
const Sekolah: React.FC<{night: boolean; t: number}> = ({night, t}) => {
  const tex = ctex('sekolah-sign', 1024, 256, (g, W, H) => {
    g.fillStyle = '#1c4a7a'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f4efe2'; g.lineWidth = 8; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 104px Arial';
    g.fillText('SD NEGERI KENANGA', W / 2, 162);
  });
  return (<group position={[-12.1, 0, -4.6]} rotation={[0, 0.2, 0]}>
    <B p={[0, 1.45, 0]} s={[5.2, 2.9, 2.8]} c={night ? '#c4b498' : '#f2e4c4'} />
    <B p={[0, 3.32, 0.72]} s={[5.9, 0.12, 2.15]} c="#8c3a2a" r={[0.48, 0, 0]} />
    <B p={[0, 3.32, -0.72]} s={[5.9, 0.12, 2.15]} c="#7c3224" r={[-0.48, 0, 0]} />
    <Card tex={tex} p={[0, 2.55, 1.44]} w={4.4} h={1.1} />
    {[-1.8, -0.6, 0.6, 1.8].map((x, i) => (
      <B key={i} p={[x, 1.25, 1.42]} s={[0.85, 1.15, 0.05]} c={night && i === 1 ? '#ffd98a' : (night ? '#263252' : '#a8cce0')} />))}
    <group position={[3.4, 0, 1.6]}>
      <Cy p={[0, 2.5, 0]} r={0.04} h={5.0} c="#c8ccd2" />
      <group position={[0.55, 4.62, 0]} rotation={[0, 0, Math.sin(t * 2.2) * 0.07]}>
        <B p={[0, 0.16, 0]} s={[1.1, 0.32, 0.02]} c="#c2262c" />
        <B p={[0, -0.16, 0]} s={[1.1, 0.32, 0.02]} c="#f4efe2" />
      </group>
    </group>
    <B p={[0, 0.1, 2.2]} s={[5.6, 0.2, 1.5]} c="#9a8a70" />
  </group>);
};

/** jembatan sungai kecil kanan-jauh + air memantulkan lampu */
const JembatanSungai: React.FC<{night: boolean; t: number}> = ({night, t}) => (<group position={[7.9, 0, -8.4]}>
  <mesh geometry={PLANE} material={M(night ? '#1e3a5e' : '#5e9ac4')} rotation={[-Math.PI / 2, 0, 0.25]}
    position={[0, 0.04, 0]} scale={[11, 2.6, 1]} receiveShadow />
  {Array.from({length: 12}, (_, i) => (
    <B key={i} p={[-4.4 + i * 0.8, 0.09, Math.sin(i * 2.4 + t * 0.8) * 0.55]} s={[0.5, 0.02, 0.07]}
      c={night ? '#ffd98a' : '#e8f4fa'} r={[0, 0.25, 0]} />))}
  {/* dek melengkung + railing + tiang lampu jembatan */}
  {Array.from({length: 9}, (_, i) => {
    const x = -3.2 + i * 0.8, y = 0.85 + Math.sin((i / 8) * Math.PI) * 0.75;
    return <B key={'d' + i} p={[x, y, 0]} s={[0.86, 0.14, 1.5]} c="#8a6a4a" r={[0, 0, Math.cos((i / 8) * Math.PI) * 0.32]} />;
  })}
  {[-0.68, 0.68].map((z, s) => (<group key={s}>
    {Array.from({length: 9}, (_, i) => {
      const x = -3.2 + i * 0.8, y = 0.85 + Math.sin((i / 8) * Math.PI) * 0.75;
      return <B key={i} p={[x, y + 0.42, z]} s={[0.06, 0.72, 0.06]} c="#5a4630" />;
    })}
    {Array.from({length: 8}, (_, i) => {
      const x0 = -3.2 + i * 0.8, x1 = x0 + 0.8;
      const y0 = 1.68 + Math.sin((i / 8) * Math.PI) * 0.75, y1 = 1.68 + Math.sin(((i + 1) / 8) * Math.PI) * 0.75;
      const len = Math.hypot(x1 - x0, y1 - y0);
      return <B key={'r' + i} p={[(x0 + x1) / 2, (y0 + y1) / 2, z]} s={[len, 0.06, 0.06]} c="#6e4a26"
        r={[0, 0, Math.atan2(y1 - y0, x1 - x0)]} />;
    })}
  </group>))}
  {[-2.6, 0, 2.6].map((x, i) => (<group key={'l' + i} position={[x, 1.1 + Math.sin(((x + 3.2) / 6.4) * Math.PI) * 0.75, 0.78]}>
    <Cy p={[0, 0.55, 0]} r={0.035} h={1.1} c="#3a3f4a" />
    <Sp p={[0, 1.18, 0]} r={0.11} c={night ? '#ffe9a8' : '#e8eef2'} />
    {night && <pointLight position={[0, 1.25, 0.4]} intensity={4} distance={6} color="#ffd98a" />}
  </group>))}
  <B p={[-1.6, 0.4, 0]} s={[0.5, 0.8, 1.3]} c="#7a7262" />
  <B p={[1.6, 0.4, 0]} s={[0.5, 0.8, 1.3]} c="#7a7262" />
</group>);

/** sawah berundak kiri-jauh + pondok + orang-orangan */
const Sawah: React.FC<{night: boolean}> = ({night}) => (<group position={[-6.4, 0.55, -10.2]}>
  {[0, 1, 2, 3].map((i) => (<group key={i} position={[i * 0.7, i * 0.42, -i * 1.5]}>
    <B p={[0, 0.2, 0]} s={[8.6 - i * 1.1, 0.42, 1.7]} c={night ? ['#2e5238', '#355e3e', '#2a4c34', '#3a6644'][i] : ['#7ab648', '#8ac454', '#6ea83e', '#94cc5e'][i]} />
    <B p={[0, 0.43, 0.82]} s={[8.6 - i * 1.1, 0.07, 0.16]} c={night ? '#4a6a4e' : '#a8d878'} />
    {Array.from({length: 14}, (_, j) => (
      <mesh key={j} geometry={CONE} material={M(night ? '#3a6644' : '#c8e878')}
        position={[-3.9 + j * 0.6 + (i % 2) * 0.3, 0.62, 0.25 - (j % 3) * 0.3]} scale={[0.09, 0.42, 0.09]} />))}
  </group>))}
  <group position={[3.1, 0.85, -2.6]}>
    {[[-0.55, 0.45], [0.55, 0.45], [-0.55, -0.45], [0.55, -0.45]].map(([x, z], i) => (
      <Cy key={i} p={[x, 0.55, z]} r={0.04} h={1.1} c="#6e4a26" />))}
    <B p={[0, 1.18, 0]} s={[1.5, 0.09, 1.25]} c="#a87a44" />
    <B p={[0, 1.85, 0.34]} s={[1.85, 0.08, 1.05]} c="#8a6a34" r={[0.5, 0, 0]} />
    <B p={[0, 1.85, -0.34]} s={[1.85, 0.08, 1.05]} c="#7a5c2c" r={[-0.5, 0, 0]} />
    {night && <Sp p={[0, 1.45, 0.5]} r={0.07} c="#ffe9a8" />}
  </group>
  <group position={[-2.6, 0.45, 0.6]}>
    <Cy p={[0, 0.75, 0]} r={0.04} h={1.5} c="#6e4a26" />
    <B p={[0, 1.18, 0]} s={[1.15, 0.07, 0.07]} c="#6e4a26" r={[0, 0, 0.1]} />
    <B p={[0, 1.02, 0.03]} s={[0.52, 0.72, 0.05]} c="#c8b06a" />
    <mesh geometry={CONE} material={M('#d8c078')} position={[0, 1.62, 0]} scale={[0.34, 0.3, 0.34]} />
  </group>
</group>);

/** rel kereta + palang perlintasan berkedip + kereta lewat jauh */
const RelKereta: React.FC<{night: boolean; t: number}> = ({night, t}) => {
  const trainX = -24 + ((t * 1.35) % 52);
  const blink = Math.sin(t * 6) > 0;
  const car = (x: number, c: string, i: number) => (
    <group position={[x, 0, 0]}>
      <B p={[0, 1.05, 0]} s={[3.1, 1.35, 1.15]} c={c} />
      <B p={[0, 1.82, 0]} s={[3.25, 0.18, 1.3]} c="#3a3f4a" />
      {[-1.1, -0.37, 0.37, 1.1].map((dx, j) => (
        <B key={j} p={[dx, 1.22, 0.59]} s={[0.52, 0.55, 0.03]} c={night ? '#ffe2a0' : '#a8cce0'} />))}
      {[-1.05, 1.05].map((dx, j) => (
        <Cy key={'w' + j} p={[dx, 0.32, 0.45]} r={0.3} h={0.12} c="#1c1e24" rot={[Math.PI / 2, 0, 0]} />))}
    </group>);
  return (<group position={[0, 1.18, -10.6]}>
    <B p={[0, 0.1, 0]} s={[48, 0.2, 1.9]} c="#5e5648" />
    {Array.from({length: 9}, (_, i) => (<group key={'p' + i} position={[-20 + i * 5, -0.62, 0]}>
      <B p={[-0.55, 0, 0]} s={[0.34, 1.3, 0.34]} c="#6e685c" />
      <B p={[0.55, 0, 0]} s={[0.34, 1.3, 0.34]} c="#6e685c" />
      <B p={[0, 0.52, 0]} s={[1.7, 0.24, 1.2]} c="#7a7262" />
    </group>))}
    {Array.from({length: 33}, (_, i) => (
      <B key={i} p={[-23 + i * 1.45, 0.22, 0]} s={[0.32, 0.07, 1.55]} c="#4a3a2a" />))}
    <B p={[0, 0.3, 0.52]} s={[48, 0.07, 0.09]} c="#a8adb4" />
    <B p={[0, 0.3, -0.52]} s={[48, 0.07, 0.09]} c="#a8adb4" />
    <group position={[trainX, 0.18, 0]}>
      {car(0, '#2e6ea8', 0)}{car(-3.35, '#c8ccd2', 1)}{car(-6.7, '#c8ccd2', 2)}{car(-10.05, '#b8bcc2', 3)}
      <B p={[1.62, 0.85, 0]} s={[0.18, 0.7, 1.0]} c="#f2b234" />
      {night && <><Sp p={[1.78, 1.25, 0.32]} r={0.11} c="#fff2c8" /><Sp p={[1.78, 1.25, -0.32]} r={0.11} c="#fff2c8" />
        <pointLight position={[2.3, 1.2, 0.6]} intensity={7} distance={8} color="#ffe9a8" /></>}
    </group>
    {/* palang perlintasan */}
    <group position={[6.2, -1.18, 1.35]}>
      <Cy p={[0, 1.35, 0]} r={0.06} h={2.7} c="#c8ccd2" />
      <B p={[0, 2.62, 0]} s={[0.72, 0.16, 0.06]} c="#f4efe2" r={[0, 0, 0.7]} />
      <B p={[0, 2.62, 0.01]} s={[0.72, 0.16, 0.06]} c="#f4efe2" r={[0, 0, -0.7]} />
      <Sp p={[-0.2, 2.28, 0.08]} r={0.09} c={blink ? '#ff3a2e' : '#6e2018'} />
      <Sp p={[0.2, 2.28, 0.08]} r={0.09} c={blink ? '#6e2018' : '#ff3a2e'} />
      <group position={[0, 1.05, 0]} rotation={[0, 0, -0.06]}>
        {Array.from({length: 5}, (_, i) => (
          <B key={i} p={[0.45 + i * 0.72, 0, 0]} s={[0.74, 0.17, 0.05]} c={i % 2 ? '#f4efe2' : '#c2262c'} />))}
      </group>
    </group>
  </group>);
};

/** jalan raya jauh: kendaraan lampu bergerak dua arah */
const JalanRayaJauh: React.FC<{night: boolean; t: number}> = ({night, t}) => {
  const veh = (x: number, z: number, c: string, dir: number, i: number) => (
    <group position={[x, 0, z]} rotation={[0, dir > 0 ? 0 : Math.PI, 0]}>
      <B p={[0, 0.42, 0]} s={[1.65, 0.52, 0.78]} c={c} />
      <B p={[-0.08, 0.82, 0]} s={[0.95, 0.42, 0.7]} c={night ? '#2c3856' : '#9fc4d8'} />
      {[-0.55, 0.55].map((dx, j) => (
        <Cy key={j} p={[dx, 0.2, 0.36]} r={0.2} h={0.1} c="#14161c" rot={[Math.PI / 2, 0, 0]} />))}
      {night && <><Sp p={[0.86, 0.45, 0.24]} r={0.075} c="#fff2c8" /><Sp p={[0.86, 0.45, -0.24]} r={0.075} c="#fff2c8" />
        <Sp p={[-0.86, 0.48, 0.24]} r={0.06} c="#ff4a3a" /><Sp p={[-0.86, 0.48, -0.24]} r={0.06} c="#ff4a3a" /></>}
    </group>);
  return (<group position={[0, 0, -5.3]}>
    <B p={[0, 0.05, 0]} s={[48, 0.1, 2.5]} c="#33363e" />
    {Array.from({length: 20}, (_, i) => (
      <B key={i} p={[-22 + i * 2.35, 0.11, 0]} s={[1.15, 0.02, 0.13]} c="#e8e4d4" />))}
    {[0, 1, 2].map((i) => veh(-22 + ((t * 2.1 + i * 15) % 46), 0.62, ['#8c3a3a', '#3a5a8c', '#c8c8c8'][i], 1, i))}
    {[0, 1].map((i) => veh(22 - ((t * 1.8 + i * 21) % 46), -0.62, ['#3a7a5a', '#c8a83a'][i], -1, i + 3))}
    {[-16, -8, 0, 8, 16].map((x, i) => (<group key={'lp' + i} position={[x, 0, 1.45]}>
      <Cy p={[0, 1.7, 0]} r={0.05} h={3.4} c="#3a3f4a" />
      <Cy p={[0, 3.42, -0.42]} r={0.032} h={0.9} c="#3a3f4a" rot={[Math.PI / 2 - 0.12, 0, 0]} />
      <Sp p={[0, 3.36, -0.84]} r={0.1} c={night ? '#ffe9a8' : '#e8eef2'} s={[1.3, 0.6, 1]} />
      {night && <pointLight position={[0, 3.3, -0.9]} intensity={5} distance={7} color="#ffd98a" />}
    </group>))}
  </group>);
};

/** taman kiri: pohon besar, bangku, lampu taman, ayunan */
const Taman: React.FC<{night: boolean; t: number}> = ({night, t}) => (<group position={[-10.3, 0, -2.3]} rotation={[0, 0.3, 0]}>
  <mesh geometry={PLANE} material={M(night ? '#2c4a34' : '#5e9a4e')} rotation={[-Math.PI / 2, 0, 0]}
    position={[0, 0.03, 0.6]} scale={[5.4, 3.4, 1]} receiveShadow />
  <group position={[-1.5, 0, -0.5]}>
    <Cy p={[0, 1.25, 0]} r={0.21} h={2.5} c="#4a3626" />
    <Cy p={[0.55, 2.2, 0]} r={0.1} h={1.5} c="#4a3626" rot={[0, 0, -0.65]} />
    <Cy p={[-0.55, 2.25, 0]} r={0.09} h={1.4} c="#4a3626" rot={[0, 0, 0.6]} />
    <Sp p={[0, 3.45, 0]} r={1.55} c={night ? '#24402e' : '#3f7a3a'} s={[1.25, 0.85, 0.95]} />
    <Sp p={[1.25, 2.95, 0.3]} r={1.0} c={night ? '#2a4a34' : '#4a8a42'} s={[1.15, 0.8, 0.9]} />
    <Sp p={[-1.25, 3.05, -0.2]} r={0.95} c={night ? '#203a2a' : '#35703a'} s={[1.1, 0.8, 0.9]} />
  </group>
  {/* bangku taman menghadap jalan +z */}
  <group position={[0.6, 0, 1.15]}>
    <B p={[0, 0.48, 0]} s={[1.7, 0.09, 0.48]} c="#8a5a34" />
    <B p={[0, 0.88, -0.27]} s={[1.7, 0.42, 0.06]} c="#7a4e2c" r={[-0.12, 0, 0]} />
    <B p={[-0.72, 0.24, 0]} s={[0.09, 0.48, 0.42]} c="#3a3f4a" />
    <B p={[0.72, 0.24, 0]} s={[0.09, 0.48, 0.42]} c="#3a3f4a" />
  </group>
  {/* ayunan bergerak pelan */}
  <group position={[2.15, 0, 0.35]}>
    {[[-0.85, 0.3], [0.85, 0.3], [-0.85, -0.3], [0.85, -0.3]].map(([x, z], i) => (
      <Cy key={i} p={[x, 1.05, z]} r={0.04} h={2.2} c="#3a6ea8" rot={[z > 0 ? 0.18 : -0.18, 0, x > 0 ? 0.1 : -0.1]} />))}
    <Cy p={[0, 2.16, 0]} r={0.04} h={1.95} c="#3a6ea8" rot={[0, 0, Math.PI / 2]} />
    <group position={[0, 2.14, 0]} rotation={[Math.sin(t * 1.15) * 0.3, 0, 0]}>
      <Cy p={[-0.34, -0.62, 0]} r={0.014} h={1.25} c="#8a8f96" />
      <Cy p={[0.34, -0.62, 0]} r={0.014} h={1.25} c="#8a8f96" />
      <B p={[0, -1.28, 0]} s={[0.85, 0.07, 0.34]} c="#c8432a" />
    </group>
  </group>
  <group position={[1.15, 0, -0.9]}>
    <Cy p={[0, 1.25, 0]} r={0.045} h={2.5} c="#2e3238" />
    <Sp p={[0, 2.62, 0]} r={0.16} c={night ? '#ffe9a8' : '#e8eef2'} />
    <mesh geometry={CONE} material={M('#2e3238')} position={[0, 2.86, 0]} scale={[0.3, 0.26, 0.3]} />
    {night && <pointLight position={[0, 2.55, 0.4]} intensity={6} distance={8} color="#ffd98a" />}
  </group>
</group>);

/** kuburan luas di belakang pagar: baris nisan + kamboja + gapura TPU */
const KuburanLuas: React.FC<{night: boolean}> = ({night}) => {
  const tex = ctex('tpu-sign', 1024, 224, (g, W, H) => {
    g.fillStyle = '#3a4a3e'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#e8e4d4'; g.lineWidth = 7; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 96px Arial';
    g.fillText('TPU KENANGA', W / 2, 146);
  });
  const nisan = (x: number, z: number, k: number, i: number) => (
    <group position={[x, 0, z]} scale={k} rotation={[0, Math.sin(i * 2.7) * 0.09, Math.sin(i * 1.9) * 0.03]}>
      <B p={[0, 0.07, 0.16]} s={[0.56, 0.14, 0.85]} c={night ? '#6e685c' : '#9a9282'} />
      <B p={[0, 0.42, -0.22]} s={[0.42, 0.72, 0.08]} c={night ? '#a49c8c' : '#c9c2b2'} />
      <Sp p={[0, 0.78, -0.22]} r={0.21} c={night ? '#a49c8c' : '#c9c2b2'} s={[1, 0.55, 0.4]} />
      <Sp p={[0.15, 0.17, 0.42]} r={0.045} c={['#e87ab0', '#f2b234', '#f4efe2'][i % 3]} />
      <Sp p={[-0.17, 0.15, 0.3]} r={0.08} c={night ? '#2c4a30' : '#4a7a3e'} s={[1, 0.6, 1]} />
    </group>);
  return (<group position={[-2.15, 0, 0.55]}>
    <B p={[0, 0.025, -0.7]} s={[7.6, 0.05, 3.6]} c={night ? '#31402e' : '#5e7a4e'} />
    {Array.from({length: 18}, (_, i) => {
      const row = Math.floor(i / 6), col = i % 6;
      return nisan(-3.1 + col * 1.24 + (row % 2) * 0.4, 0.55 - row * 1.25, 0.92 - row * 0.1, i);
    })}
    {[[-3.7, -1.6], [0.4, -2.3], [3.6, -1.4]].map(([x, z], i) => (
      <group key={'k' + i} position={[x, 0, z]}>
        <Cy p={[0, 0.85, 0]} r={0.13} h={1.7} c="#5e5648" />
        <Cy p={[0.42, 1.55, 0]} r={0.07} h={1.1} c="#5e5648" rot={[0, 0, -0.7]} />
        <Cy p={[-0.42, 1.6, 0]} r={0.07} h={1.05} c="#5e5648" rot={[0, 0, 0.65]} />
        <Sp p={[0, 2.25, 0]} r={0.85} c={night ? '#2a4430' : '#4a7a42'} s={[1.3, 0.68, 1]} />
        {Array.from({length: 7}, (_, j) => (
          <Sp key={j} p={[-0.8 + (j * 29 % 16) / 10, 2.05 + (j * 13 % 5) / 10, 0.55]} r={0.055} c="#f6e8ee" />))}
      </group>))}
    <group position={[2.9, 0, 1.5]}>
      <B p={[-0.85, 1.05, 0]} s={[0.2, 2.1, 0.2]} c="#8a8272" />
      <B p={[0.85, 1.05, 0]} s={[0.2, 2.1, 0.2]} c="#8a8272" />
      <Card tex={tex} p={[0, 2.32, 0.02]} w={2.15} h={0.47} />
      <B p={[0, 2.66, 0]} s={[2.3, 0.12, 0.3]} c="#5e5648" />
    </group>
  </group>);
};

/** semua lapisan background sekaligus */
export const LayeredBackground: React.FC<{t: number; night: boolean; shot?: string}> = ({t, night, shot}) => (<>
  {night && <NightSkyPlus />}
  <GunungAwanBurung night={night} t={t} />
  <Hills night={night} />
  <GedungKotaBokeh night={night} />
  <Skyline night={night} />
  <Sawah night={night} />
  <RelKereta night={night} t={t} />
  <JembatanSungai night={night} t={t} />
  <Musholla night={night} />
  <JalanRayaJauh night={night} t={t} />
  <FarTrees night={night} t={t} />
  <DeretRumah night={night} />
  <WarungJauh p={[-8.2, 0, 1.4]} text="WARUNG BU RT" night={night} />
  <WarungJauh p={[14.6, 0, 0.8]} text="TOKO BERKAH" night={night} flip />
  <Sekolah night={night} t={t} />
  <PasarTenda night={night} t={t} />
  <Taman night={night} t={t} />
  <KuburanLuas night={night} />
  <TiangKabel night={night} />
  <JalanCabang />
  {night && <Kabut t={t} />}
  <ForegroundFrame t={t} night={night} />
</>);
