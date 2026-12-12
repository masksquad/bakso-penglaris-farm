// Jadul kit: interior rumah kampung ZAMAN DULU (sebelum listrik) di malam hari.
// Dinding anyaman bambu (gedek) gelap, lantai tanah, tikar, meja rendah + kendi,
// peti kayu, amben, gentong, caping — dan PENERANGAN LILIN sebagai satu-satunya
// sumber cahaya: lilin di meja, di bangku, di lantai, dan satu lilin gantung.
// Tidak ada satu pun elemen modern (tanpa kalender, jam dinding, lampu listrik,
// lampu minyak kaca). Reusable seperti Rumah/kampung: drop <Jadul tod={tod} f={f} />
// ke set.tsx video, dan atur INTERIOR.lamp di look.ts ke posisi lilin meja
// ([0, 0.78, 6.35]) supaya spotLight workshop jatuh dari api lilin itu.
// Konvensi kamera: karakter berdiri di z ~7.4-7.8, kamera di +z melihat ke -z.
// Ruangan: x -5.5..5.5, z -3..12, tinggi 3.2. Sisi kamera (z=12) TERBUKA (panggung
// boneka); langit-langit ada tapi TIDAK castShadow supaya cahaya tetap masuk.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';
import type {V3} from '../../core/clock';

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const toon = lookToon;

// ---------- painted textures ----------
/** dinding gedek: bilah bambu HORIZONTAL (bukan kotak-kotak — pola catur di v1
 *  terbaca seperti ubin); tiap lajur 24px beda nada tipis + tiang pengikat
 *  vertikal tiap 64px + serat horizontal. */
function paintBamboo() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(53);
  g.fillStyle = '#4a2f18'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 11; y++) {
    g.fillStyle = y % 2 ? '#4e3a1e' : '#46301a'; g.fillRect(0, y * 24, 256, 24);
    g.fillStyle = 'rgba(20,10,4,.3)'; g.fillRect(0, y * 24, 256, 2);
    for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(120,90,50,${0.12 + rnd() * 0.14})`; g.lineWidth = 1;
      const yy = y * 24 + 5 + rnd() * 14; g.beginPath(); g.moveTo(0, yy); g.lineTo(256, yy + (rnd() - 0.5) * 4); g.stroke(); }
  }
  for (let x = 0; x <= 256; x += 64) { g.fillStyle = 'rgba(20,10,4,.4)'; g.fillRect(x, 0, 3, 256); }
  for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(30,16,6,${0.2 + rnd() * 0.25})`; g.beginPath(); g.arc(rnd() * 256, rnd() * 256, 2 + rnd() * 3, 0, 7); g.fill(); }
  return tex(c, true);
}
/** lantai tanah yang dipadatkan: coklat gelap berbintik + kerikil kecil */
function paintEarth() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(59);
  g.fillStyle = '#5a4230'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(66,44,22,.45)' : 'rgba(130,100,64,.35)'; const s = 1 + rnd() * 4; g.fillRect(rnd() * 512, rnd() * 512, s, s); }
  for (let i = 0; i < 50; i++) { g.fillStyle = '#7a6a58'; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 24; i++) { g.strokeStyle = 'rgba(120,100,60,.5)'; g.lineWidth = 2; const x = rnd() * 512, y = rnd() * 512;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 10, y - 6 - rnd() * 8); g.stroke(); }
  return tex(c, true);
}
/** tikar anyaman (lebih gelap + tepi merah, beda dari tikar Rumah yang krem) */
function paintTikar() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#8a6a3e'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    g.fillStyle = (x + y) % 2 ? '#7a5c34' : '#9c7a48'; g.fillRect(x * 16, y * 16, 16, 16);
    g.fillStyle = 'rgba(60,38,16,.3)'; g.fillRect(x * 16, y * 16, 16, 1); g.fillRect(x * 16, y * 16, 1, 16);
  }
  g.strokeStyle = '#5d3d20'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 246);
  g.strokeStyle = '#8a2f22'; g.lineWidth = 4; g.strokeRect(18, 18, 220, 220);
  return tex(c, true);
}
/** langit malam di luar jendela: biru gelap + bulan purnama + bintang */
function paintNightSky() {
  const c = cv(256, 192), g = c.getContext('2d')!, rnd = R(61), gr = g.createLinearGradient(0, 0, 0, 192);
  gr.addColorStop(0, '#0a1230'); gr.addColorStop(0.6, '#16224e'); gr.addColorStop(1, '#1c2a55');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 192);
  for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(255,255,240,${0.35 + rnd() * 0.6})`; const s = rnd() < 0.85 ? 1 : 2;
    g.fillRect(rnd() * 256, rnd() * 150, s, s); }
  // bulan purnama + kawah samar
  g.fillStyle = '#f2ead0'; g.beginPath(); g.arc(196, 46, 24, 0, 7); g.fill();
  g.fillStyle = 'rgba(180,170,140,.5)';
  for (const [x, y, r] of [[188, 40, 4], [204, 52, 3], [192, 58, 2.5]] as const) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  return tex(c);
}
/** papan kayu gelap (plafon, pintu, peti) */
function paintWoodDark() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(67);
  g.fillStyle = '#3c2612'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 8; k++) { const x = k * 32;
    g.fillStyle = k % 2 ? '#33200f' : '#4a3018'; g.fillRect(x, 0, 32, 256);
    g.fillStyle = 'rgba(10,5,2,.7)'; g.fillRect(x, 0, 2, 256);
    for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(20,10,4,${0.2 + rnd() * 0.2})`; g.lineWidth = 1;
      const xx = x + 4 + rnd() * 24; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + (rnd() - 0.5) * 6, 256); g.stroke(); }
  }
  return tex(c, true);
}
/** lingkaran cahaya hangat (untuk pool cahaya di bawah tiap lilin) */
function paintGlow() {
  const c = cv(128, 128), g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.4, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------- layout ----------
const ROOM = {x0: -5.5, x1: 5.5, z0: -3, z1: 12, h: 3.2};
const FLOOR_Z1 = 16;   // lantai menjulur melewati kamera supaya bawah frame berisi tanah, bukan langit
const CEIL_Z1 = 14;    // langit-langit juga menjulur supaya atas frame tetap interior
const TABLE: [number, number] = [0, 6.0];     // meja rendah (lilin utama di atasnya)
const TIKAR: [number, number] = [0, 7.4];
const WINDOW_X = -2.8, WINDOW_Y = 1.9;
const DOOR_X = 3.6;
const CANDLE_MAIN: V3 = [-0.3, 0.46, 6.35];   // lilin utama di TEPI DEPAN meja (INTERIOR.lamp di look.ts harus = [0, 0.78, 6.35]) — di tengah meja ia tertutup badan karakter pada shot MS
const CANDLE_STOOL: V3 = [-3.8, 0.46, 3.0];   // lilin di bangku kiri
const CANDLE_FLOOR: V3 = [2.6, 0, -1.2];      // lilin di lantai dekat dinding belakang
const CANDLE_HANG: V3 = [0, 2.68, 1.5];       // lilin gantung (keranjang bambu, tali dari plafon)

// ---------- shared geometry ----------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14), SPH = new THREE.SphereGeometry(1, 16, 12);

export const Jadul: React.FC<{tod?: Tod; f?: number}> = ({tod = 'indoor', f = 0}) => {
  void tod;   // suasana malam dibuat oleh set + MOOD/INTERIOR di look.ts, bukan oleh TOD
  const M = useMemo(() => {
    const earthT = paintEarth(); earthT.repeat.set(4, 7);
    const bambooT = paintBamboo(); bambooT.repeat.set(5, 2);
    const tikarT = paintTikar();
    const nightT = paintNightSky();
    const woodDarkT = paintWoodDark(); woodDarkT.repeat.set(4, 2);
    const glowT = paintGlow();
    return {
      floor: toon({map: earthT}),
      bamboo: toon({map: bambooT}),
      tikar: toon({map: tikarT}),
      ceil: toon({color: '#33200f'}),
      beam: toon({color: '#241608'}),
      woodDark: toon({map: woodDarkT}),
      wood: toon({color: '#4a3018'}),
      woodLight: toon({color: '#6a4526'}),
      clay: toon({color: '#8a5a3a'}),
      clayDark: toon({color: '#6e452c'}),
      brass: toon({color: '#b8903a'}),
      wax: toon({color: '#f2ead0'}),
      dark: toon({color: '#1e1206'}),
      straw: toon({color: '#7a5a30'}),
      cream: toon({color: '#e8dcc0'}),
      white: toon({color: '#f8f4ea'}),
      red: toon({color: '#8a2f22'}),
      night: new THREE.MeshBasicMaterial({map: nightT, fog: false}),
      flame: new THREE.MeshBasicMaterial({color: '#ffb020', fog: false}),
      flameCore: new THREE.MeshBasicMaterial({color: '#fff3c0', fog: false}),
      glow: new THREE.MeshBasicMaterial({color: '#ffbf60', transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}),
      pool: new THREE.MeshBasicMaterial({map: glowT, color: '#ffbf60', transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}),
    };
  }, []);

  /** satu lilin utuh: piring alas + batang lilin + lelehan + sumbu + api + halo + pool cahaya.
   *  Api berkedip pelan (f = frame) supaya tidak terlihat seperti titik kuning mati. */
  const candle = (p: V3, ph: number, s: number, key: string) => {
    const fl = 1 + 0.1 * Math.sin(f * 0.45 + ph);
    return (
      <group key={key} position={p} scale={s}>
        {/* piring alas (tanah liat) */}
        <mesh geometry={CYL} material={M.clay} position={[0, 0.015, 0]} scale={[0.09, 0.03, 0.09]} />
        {/* batang lilin putih */}
        <mesh geometry={CYL} material={M.wax} position={[0, 0.1, 0]} scale={[0.036, 0.15, 0.036]} />
        {/* lelehan lilin di sisi batang */}
        <mesh geometry={SPH} material={M.wax} position={[0.03, 0.15, 0.01]} scale={[0.012, 0.035, 0.012]} />
        <mesh geometry={SPH} material={M.wax} position={[-0.026, 0.12, -0.012]} scale={[0.01, 0.028, 0.01]} />
        {/* sumbu */}
        <mesh geometry={CYL} material={M.dark} position={[0, 0.185, 0]} scale={[0.004, 0.02, 0.004]} />
        {/* api (tetesan) + inti terang */}
        <mesh geometry={SPH} material={M.flame} position={[0, 0.235, 0]} scale={[0.026 * fl, 0.052 * fl, 0.026 * fl]} />
        <mesh geometry={SPH} material={M.flameCore} position={[0, 0.225, 0]} scale={[0.014 * fl, 0.028 * fl, 0.014 * fl]} />
        {/* halo cahaya di sekitar api */}
        <mesh geometry={SPH} material={M.glow} position={[0, 0.235, 0]} scale={[0.3, 0.36, 0.3]} />
        {/* pool cahaya hangat di permukaan bawah lilin */}
        <mesh geometry={PLANE} material={M.pool} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} scale={[1.1, 1.1, 1]} />
      </group>
    );
  };

  return (
    <group>
      {/* lantai tanah + tikar */}
      <mesh geometry={PLANE} material={M.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, (ROOM.z0 + FLOOR_Z1) / 2]} scale={[11, FLOOR_Z1 - ROOM.z0, 1]} receiveShadow />
      <mesh geometry={PLANE} material={M.tikar} rotation={[-Math.PI / 2, 0, 0]} position={[TIKAR[0], 0.02, TIKAR[1]]} scale={[3.6, 2.4, 1]} receiveShadow />
      {/* langit-langit + balok (tanpa castShadow supaya cahaya tetap masuk lewat sisi terbuka) */}
      <mesh geometry={PLANE} material={M.ceil} rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM.h, (ROOM.z0 + CEIL_Z1) / 2]} scale={[11, CEIL_Z1 - ROOM.z0, 1]} />
      {[-1, 3, 7, 11].map((z) => <mesh key={'b' + z} geometry={BOX} material={M.beam} position={[0, ROOM.h - 0.09, z]} scale={[11, 0.18, 0.3]} />)}
      {/* dinding belakang + dinding kiri/kanan (anyaman bambu gelap) */}
      <mesh geometry={BOX} material={M.bamboo} position={[0, ROOM.h / 2, ROOM.z0 - 0.1]} scale={[11, ROOM.h, 0.2]} receiveShadow />
      {[-1, 1].map((s) => (
        <mesh key={'side' + s} geometry={BOX} material={M.bamboo} position={[s * 5.6, ROOM.h / 2, (ROOM.z0 + ROOM.z1) / 2]} scale={[0.2, ROOM.h, ROOM.z1 - ROOM.z0]} receiveShadow />
      ))}
      {/* jendela kecil di dinding belakang: langit malam + bulan + bintang */}
      <group position={[WINDOW_X, WINDOW_Y, ROOM.z0 + 0.02]}>
        <mesh geometry={BOX} material={M.woodDark} scale={[1.3, 1.1, 0.08]} />
        <mesh geometry={PLANE} material={M.night} position={[0, 0, 0.05]} scale={[1.14, 0.94, 1]} />
        <mesh geometry={BOX} material={M.woodDark} position={[0, 0, 0.06]} scale={[1.14, 0.06, 0.02]} />
        <mesh geometry={BOX} material={M.woodDark} position={[0, 0, 0.06]} scale={[0.06, 0.94, 0.02]} />
        {/* daun jendela terbuka ke samping */}
        <mesh geometry={BOX} material={M.wood} position={[-0.85, 0, 0.1]} rotation={[0, 0.6, 0]} scale={[0.6, 1.0, 0.04]} />
        <mesh geometry={BOX} material={M.wood} position={[0.85, 0, 0.1]} rotation={[0, -0.6, 0]} scale={[0.6, 1.0, 0.04]} />
      </group>
      {/* pintu papan kayu di dinding belakang kanan */}
      <group position={[DOOR_X, 0, ROOM.z0 + 0.04]}>
        <mesh geometry={BOX} material={M.woodDark} position={[0, 1.1, 0]} scale={[1.1, 2.2, 0.08]} />
        <mesh geometry={BOX} material={M.dark} position={[-0.25, 1.1, 0.05]} scale={[0.25, 0.06, 0.04]} />
        <mesh geometry={SPH} material={M.brass} position={[0.32, 1.1, 0.05]} scale={[0.035, 0.035, 0.035]} />
        <mesh geometry={BOX} material={M.wood} position={[0, 0.05, 0.25]} scale={[1.3, 0.1, 0.4]} />
      </group>
      {/* caping tergantung di dinding belakang */}
      <mesh geometry={new THREE.CylinderGeometry(0.03, 0.55, 0.4, 16)} material={M.straw} position={[1.6, 2.35, ROOM.z0 + 0.14]} rotation={[0.25, 0, 0.15]} />
      {/* keranjang anyaman tergantung dekat pintu */}
      <mesh geometry={CYL} material={M.woodLight} position={[4.7, 2.0, ROOM.z0 + 0.14]} scale={[0.2, 0.28, 0.2]} />
      <mesh geometry={BOX} material={M.dark} position={[4.7, 2.18, ROOM.z0 + 0.12]} scale={[0.04, 0.06, 0.04]} />
      {/* meja rendah + kendi + 2 cangkir tanah liat */}
      <group position={[TABLE[0], 0, TABLE[1]]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.42, 0]} scale={[1.5, 0.07, 0.85]} castShadow />
        {[[-0.65, -0.32], [0.65, -0.32], [-0.65, 0.32], [0.65, 0.32]].map(([x, z], j) => (
          <mesh key={'leg' + j} geometry={BOX} material={M.wood} position={[x, 0.21, z]} scale={[0.07, 0.42, 0.07]} />
        ))}
        <mesh geometry={CYL} material={M.clay} position={[0.35, 0.5, -0.15]} scale={[0.05, 0.07, 0.05]} />
        <mesh geometry={CYL} material={M.clay} position={[0.5, 0.5, 0.2]} scale={[0.05, 0.07, 0.05]} />
        <mesh geometry={SPH} material={M.clay} position={[0.42, 0.58, 0.15]} scale={[0.11, 0.13, 0.11]} />
        <mesh geometry={CYL} material={M.clayDark} position={[0.42, 0.72, 0.15]} scale={[0.035, 0.12, 0.035]} />
      </group>
      {/* bangku kayu kiri (lilin ke-2 di atasnya) */}
      <group position={[-3.8, 0, 3.0]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.42, 0]} scale={[0.9, 0.06, 0.4]} castShadow />
        {[[-0.38, -0.14], [0.38, -0.14], [-0.38, 0.14], [0.38, 0.14]].map(([x, z], j) => (
          <mesh key={'sleg' + j} geometry={BOX} material={M.wood} position={[x, 0.21, z]} scale={[0.06, 0.42, 0.06]} />
        ))}
      </group>
      {/* peti kayu di dinding kiri */}
      <group position={[-5.0, 0, 4.5]}>
        <mesh geometry={BOX} material={M.woodDark} position={[0, 0.45, 0]} scale={[0.6, 0.85, 1.5]} castShadow />
        <mesh geometry={BOX} material={M.wood} position={[0, 0.92, 0]} scale={[0.66, 0.1, 1.56]} />
        {[4.05, 4.95].map((z) => <mesh key={'band' + z} geometry={BOX} material={M.dark} position={[0, 0.45, z - 4.5]} scale={[0.64, 0.87, 0.05]} />)}
      </group>
      {/* amben di dinding kanan + kasur + gulungan tikar + bantal */}
      <group position={[4.7, 0, 5.5]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.15, 0]} scale={[1.0, 0.3, 2.4]} castShadow />
        <mesh geometry={BOX} material={M.cream} position={[0, 0.35, 0]} scale={[0.95, 0.1, 2.3]} castShadow />
        <mesh geometry={CYL} material={M.straw} position={[0, 0.48, -0.85]} rotation={[0, 0, Math.PI / 2]} scale={[0.14, 0.9, 0.14]} />
        <mesh geometry={BOX} material={M.white} position={[0, 0.46, 0.85]} rotation={[0.08, 0, 0]} scale={[0.7, 0.12, 0.4]} />
      </group>
      {/* gentong tanah liat di sudut kanan belakang */}
      <mesh geometry={CYL} material={M.clay} position={[4.9, 0.28, -1.5]} scale={[0.26, 0.55, 0.26]} />
      <mesh geometry={CYL} material={M.clayDark} position={[4.9, 0.56, -1.5]} scale={[0.28, 0.04, 0.28]} />
      <mesh geometry={CYL} material={M.clay} position={[4.9, 0.23, -0.55]} scale={[0.22, 0.45, 0.22]} />
      <mesh geometry={CYL} material={M.clayDark} position={[4.9, 0.46, -0.55]} scale={[0.24, 0.04, 0.24]} />
      {/* lilin gantung: tali + keranjang bambu + lilin di dalamnya */}
      <group position={[CANDLE_HANG[0], 0, CANDLE_HANG[2]]}>
        <mesh geometry={CYL} material={M.dark} position={[0, 2.95, 0]} scale={[0.008, 0.5, 0.008]} />
        <mesh geometry={CYL} material={M.woodLight} position={[0, 2.62, 0]} scale={[0.15, 0.14, 0.15]} />
      </group>
      {/* keempat lilin */}
      {candle(CANDLE_MAIN, 0, 1, 'c1')}
      {candle(CANDLE_STOOL, 2.1, 1, 'c2')}
      {candle(CANDLE_FLOOR, 4.2, 1, 'c3')}
      {candle(CANDLE_HANG, 1.2, 0.85, 'c4')}
    </group>
  );
};

// ---------- solids for the checkers (x0,x1,y0,y1,z0,z1,name) ----------
export type Box = [number, number, number, number, number, number, string];
export function jadulSolids(): Box[] {
  return [
    [ROOM.x0, ROOM.x1, 0, ROOM.h, ROOM.z0 - 0.2, ROOM.z0, 'dinding belakang'],
    [ROOM.x0 - 0.2, ROOM.x0, 0, ROOM.h, ROOM.z0, ROOM.z1, 'dinding kiri'],
    [ROOM.x1, ROOM.x1 + 0.2, 0, ROOM.h, ROOM.z0, ROOM.z1, 'dinding kanan'],
    [TABLE[0] - 0.75, TABLE[0] + 0.75, 0, 0.46, TABLE[1] - 0.43, TABLE[1] + 0.43, 'meja'],
    [-4.25, -3.35, 0, 0.46, 2.8, 3.2, 'bangku'],
    [-5.3, -4.7, 0, 0.97, 3.75, 5.25, 'peti'],
    [4.2, 5.2, 0, 0.55, 4.3, 6.7, 'amben'],
    [4.64, 5.16, 0, 0.58, -1.76, -1.24, 'gentong'],
    [4.68, 5.12, 0, 0.48, -0.77, -0.33, 'gentong'],
  ];
}
