// Rumah kit: interior rumah kampung — lantai kayu, dinding plester + wainscot kayu,
// tikar, meja rendah + lampu minyak, lemari kayu, dipan, jendela (cahaya senja masuk),
// jam dinding, kalender, lampu gantung. Reusable seperti downtown/grocery/kampung:
// drop <Rumah tod={tod} /> ke set.tsx video.
// Konvensi kamera: karakter berdiri di z ~7.4-7.8, kamera di +z melihat ke -z.
// Ruangan: x -5.5..5.5, z -3..10, tinggi 3.4. Sisi kamera (z=10) TERBUKA (panggung
// boneka) supaya kamera bisa melihat ke dalam; langit-langit ada tapi TIDAK castShadow
// supaya cahaya matahari tetap masuk lewat sisi terbuka.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../look/look';

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const toon = lookToon;

// ---------- painted textures ----------
function paintWoodFloor() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(31);
  g.fillStyle = '#8a6a44'; g.fillRect(0, 0, 512, 512);
  // papan lantai: lajur horizontal 64 px, sambungan acak
  for (let r = 0; r < 8; r++) { const y = r * 64;
    g.fillStyle = r % 2 ? '#7d5f3c' : '#946f49'; g.fillRect(0, y, 512, 64);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(60,38,18,${0.12 + rnd() * 0.2})`; g.lineWidth = 1 + rnd() * 1.5;
      const yy = y + 6 + rnd() * 52; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(170, yy + (rnd() - 0.5) * 8, 340, yy + (rnd() - 0.5) * 8, 512, yy); g.stroke(); }
    g.fillStyle = 'rgba(40,24,10,.55)'; g.fillRect(0, y, 512, 2);
    const jx = rnd() * 512; g.fillRect(jx, y, 2, 64);
  }
  return tex(c, true);
}
function paintPlaster() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(37);
  g.fillStyle = '#e6d6b4'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(190,160,110,.25)' : 'rgba(255,244,220,.3)'; const s = 1 + rnd() * 3; g.fillRect(rnd() * 256, rnd() * 256, s, s); }
  return tex(c, true);
}
function paintTikar() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41);
  g.fillStyle = '#c8a86a'; g.fillRect(0, 0, 256, 256);
  // anyaman: kotak-kotak berselang-seling + garis tepi
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    g.fillStyle = (x + y) % 2 ? '#b8935a' : '#d9bd85'; g.fillRect(x * 16, y * 16, 16, 16);
    g.fillStyle = 'rgba(90,60,25,.25)'; g.fillRect(x * 16, y * 16, 16, 1); g.fillRect(x * 16, y * 16, 1, 16);
  }
  g.strokeStyle = '#8a5f30'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 246);
  g.strokeStyle = '#a83a2a'; g.lineWidth = 4; g.strokeRect(18, 18, 220, 220);
  void rnd;
  return tex(c, true);
}
function paintCalendar() {
  const c = cv(256, 320), g = c.getContext('2d')!;
  g.fillStyle = '#f8f4ea'; g.fillRect(0, 0, 256, 320);
  g.fillStyle = '#a83a2a'; g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#f8f4ea'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('2026', 128, 44);
  g.fillStyle = '#2b2920'; g.font = 'bold 20px sans-serif'; g.fillText('NOVEMBER', 128, 96);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) {
    g.strokeStyle = 'rgba(60,50,40,.5)'; g.lineWidth = 1; g.strokeRect(14 + k * 33, 112 + r * 38, 31, 36);
    if ((r * 7 + k) % 9 === 4) { g.fillStyle = '#a83a2a'; g.beginPath(); g.arc(14 + k * 33 + 15, 112 + r * 38 + 18, 6, 0, 7); g.fill(); }
  }
  g.fillStyle = '#2f6f73'; g.fillRect(0, 308, 256, 12);
  return tex(c);
}
function paintWoodWall() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(43);
  g.fillStyle = '#7a5230'; g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 8; k++) { const x = k * 32;
    g.fillStyle = k % 2 ? '#6e482a' : '#835a36'; g.fillRect(x, 0, 32, 256);
    g.fillStyle = 'rgba(30,16,6,.6)'; g.fillRect(x, 0, 2, 256);
    for (let i = 0; i < 8; i++) { g.strokeStyle = `rgba(40,22,8,${0.15 + rnd() * 0.2})`; g.lineWidth = 1;
      const xx = x + 4 + rnd() * 24; g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + (rnd() - 0.5) * 6, 256); g.stroke(); }
  }
  return tex(c, true);
}

// ---------- layout ----------
const ROOM = {x0: -5.5, x1: 5.5, z0: -3, z1: 12, h: 3.4};
const FLOOR_Z1 = 16;   // lantai menjulur melewati kamera supaya bawah frame berisi kayu, bukan langit
const CEIL_Z1 = 14;    // langit-langit juga menjulur supaya atas frame tetap interior
const WINDOWS = [-2.8, 2.8];                 // jendela di dinding belakang
const LAMP: [number, number, number] = [-0.9, 2.6, 6.8];  // lampu gantung (harus sama dengan INTERIOR.lamp di look.ts)
const TABLE: [number, number] = [0, 6.0];     // meja rendah
const TIKAR: [number, number] = [0, 7.2];

// ---------- shared geometry ----------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14), SPH = new THREE.SphereGeometry(1, 16, 12);
const CONE = new THREE.CylinderGeometry(0.05, 1, 1, 14);

export const Rumah: React.FC<{tod?: Tod}> = ({tod = 'day'}) => {
  const gold = tod === 'golden';
  const M = useMemo(() => {
    const floorT = paintWoodFloor(); floorT.repeat.set(5, 6);
    const plasterT = paintPlaster(); plasterT.repeat.set(4, 2);
    const tikarT = paintTikar();
    const calT = paintCalendar();
    const woodWallT = paintWoodWall(); woodWallT.repeat.set(6, 2);
    return {
      floor: toon({map: floorT}),
      plaster: toon({map: plasterT}),
      woodWall: toon({map: woodWallT}),
      ceil: toon({color: '#7a5a38'}),
      beam: toon({color: '#5a3c22'}),
      trim: toon({color: '#5a3c22'}),
      frame: toon({color: '#f4efe2'}),
      wood: toon({color: '#6a4526'}),
      woodLight: toon({color: '#8a6238'}),
      glassDay: new THREE.MeshBasicMaterial({color: '#bcd8ec', fog: false}),
      glassGold: new THREE.MeshBasicMaterial({color: '#f6a04e', fog: false}),
      tikar: toon({map: tikarT}),
      cal: new THREE.MeshBasicMaterial({map: calT}),
      cream: toon({color: '#f2ede4'}),
      white: toon({color: '#f8f4ea'}),
      red: toon({color: '#a83a2a'}),
      teal: toon({color: '#2f6f5a'}),
      brass: toon({color: '#b8903a'}),
      lampGlow: new THREE.MeshBasicMaterial({color: '#ffcf8a', transparent: true, opacity: 0.3, depthWrite: false, fog: false}),
      bulb: new THREE.MeshBasicMaterial({color: '#ffd9a0', fog: false}),
      flame: new THREE.MeshBasicMaterial({color: '#ffb020', fog: false}),
      pool: new THREE.MeshBasicMaterial({color: '#ffb060', transparent: true, opacity: 0.06, depthWrite: false, fog: false}),
      clockFace: toon({color: '#f8f4ea'}),
      dark: toon({color: '#2b2920'}),
    };
  }, []);
  // lampu + cahaya senja lebih kuat saat golden (pola yang sama seperti swap sky di kampung)
  M.lampGlow.opacity = gold ? 0.55 : 0.28;
  M.pool.opacity = gold ? 0.22 : 0.05;
  const glass = gold ? M.glassGold : M.glassDay;

  const window = (x: number, i: number) => (
    <group key={'win' + i} position={[x, 1.75, ROOM.z0 + 0.12]}>
      <mesh geometry={BOX} material={M.frame} scale={[1.6, 1.8, 0.08]} />
      <mesh geometry={PLANE} material={glass} position={[0, 0, 0.05]} scale={[1.42, 1.62, 1]} />
      <mesh geometry={BOX} material={M.frame} position={[0, 0, 0.06]} scale={[1.42, 0.06, 0.02]} />
      <mesh geometry={BOX} material={M.frame} position={[0, 0, 0.06]} scale={[0.06, 1.62, 0.02]} />
      <mesh geometry={BOX} material={M.trim} position={[0, -0.94, 0.06]} scale={[1.75, 0.09, 0.16]} />
    </group>
  );

  return (
    <group>
      {/* lantai kayu + tikar */}
      <mesh geometry={PLANE} material={M.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, (ROOM.z0 + FLOOR_Z1) / 2]} scale={[11, FLOOR_Z1 - ROOM.z0, 1]} receiveShadow />
      <mesh geometry={PLANE} material={M.tikar} rotation={[-Math.PI / 2, 0, 0]} position={[TIKAR[0], 0.02, TIKAR[1]]} scale={[3.6, 2.4, 1]} receiveShadow />
      {/* langit-langit + balok (tanpa castShadow supaya matahari tetap masuk lewat sisi terbuka) */}
      <mesh geometry={PLANE} material={M.ceil} rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM.h, (ROOM.z0 + CEIL_Z1) / 2]} scale={[11, CEIL_Z1 - ROOM.z0, 1]} />
      {[-1, 3, 7, 11].map((z) => <mesh key={'b' + z} geometry={BOX} material={M.beam} position={[0, ROOM.h - 0.09, z]} scale={[11, 0.18, 0.3]} />)}
      {/* dinding belakang + wainscot + lis */}
      <mesh geometry={BOX} material={M.plaster} position={[0, ROOM.h / 2, ROOM.z0 - 0.1]} scale={[11, ROOM.h, 0.2]} receiveShadow />
      <mesh geometry={BOX} material={M.woodWall} position={[0, 0.5, ROOM.z0 + 0.03]} scale={[11, 1.0, 0.06]} receiveShadow />
      <mesh geometry={BOX} material={M.trim} position={[0, 0.06, ROOM.z0 + 0.05]} scale={[11, 0.12, 0.06]} />
      {/* dinding kiri + kanan (plester + wainscot) */}
      {[-1, 1].map((s) => (
        <group key={'side' + s}>
          <mesh geometry={BOX} material={M.plaster} position={[s * 5.6, ROOM.h / 2, (ROOM.z0 + ROOM.z1) / 2]} scale={[0.2, ROOM.h, ROOM.z1 - ROOM.z0]} receiveShadow />
          <mesh geometry={BOX} material={M.woodWall} position={[s * 5.48, 0.5, (ROOM.z0 + ROOM.z1) / 2]} scale={[0.06, 1.0, ROOM.z1 - ROOM.z0]} receiveShadow />
          <mesh geometry={BOX} material={M.trim} position={[s * 5.48, 0.06, (ROOM.z0 + ROOM.z1) / 2]} scale={[0.06, 0.12, ROOM.z1 - ROOM.z0]} />
        </group>
      ))}
      {/* jendela + jam dinding di dinding belakang */}
      {WINDOWS.map(window)}
      <group position={[0, 2.55, ROOM.z0 + 0.14]}>
        <mesh geometry={CYL} material={M.dark} rotation={[Math.PI / 2, 0, 0]} scale={[0.36, 0.05, 0.36]} />
        <mesh geometry={CYL} material={M.clockFace} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]} scale={[0.32, 0.05, 0.32]} />
        <mesh geometry={BOX} material={M.dark} position={[0, 0.1, 0.04]} rotation={[0, 0, -0.6]} scale={[0.05, 0.24, 0.02]} />
        <mesh geometry={BOX} material={M.dark} position={[0.07, 0.02, 0.04]} rotation={[0, 0, 2.1]} scale={[0.05, 0.16, 0.02]} />
      </group>
      {/* kolam cahaya senja di lantai dari jendela kanan */}
      <mesh geometry={PLANE} material={M.pool} rotation={[-Math.PI / 2, 0, 0]} position={[2.8, 0.03, -0.8]} scale={[2.0, 3.2, 1]} />
      {/* lemari kayu di dinding kiri */}
      <group position={[-5.25, 0, 1.5]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 1.1, 0]} scale={[0.55, 2.2, 1.8]} castShadow />
        <mesh geometry={BOX} material={M.woodLight} position={[0.28, 1.1, -0.44]} scale={[0.04, 1.9, 0.82]} />
        <mesh geometry={BOX} material={M.woodLight} position={[0.28, 1.1, 0.44]} scale={[0.04, 1.9, 0.82]} />
        <mesh geometry={SPH} material={M.brass} position={[0.31, 1.1, -0.08]} scale={[0.035, 0.035, 0.035]} />
        <mesh geometry={SPH} material={M.brass} position={[0.31, 1.1, 0.08]} scale={[0.035, 0.035, 0.035]} />
        <mesh geometry={BOX} material={M.trim} position={[0, 2.24, 0]} scale={[0.62, 0.08, 1.9]} />
      </group>
      {/* dipan di dinding kanan + bantal + selimut */}
      <group position={[4.6, 0, 4.5]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.15, 0]} scale={[1.1, 0.3, 2.3]} castShadow />
        <mesh geometry={BOX} material={M.cream} position={[0, 0.39, 0]} scale={[1.0, 0.18, 2.2]} castShadow />
        <mesh geometry={BOX} material={M.white} position={[0, 0.52, -0.85]} rotation={[0.08, 0, 0]} scale={[0.8, 0.12, 0.5]} />
        <mesh geometry={BOX} material={M.red} position={[0, 0.51, 0.55]} scale={[1.02, 0.06, 1.1]} />
      </group>
      {/* kalender di dinding kanan */}
      <mesh geometry={PLANE} material={M.cal} position={[5.48, 1.9, 1.0]} rotation={[0, -Math.PI / 2, 0]} scale={[0.75, 1.0, 1]} />
      {/* meja rendah + lampu minyak + 2 cangkir */}
      <group position={[TABLE[0], 0, TABLE[1]]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.42, 0]} scale={[1.5, 0.07, 0.85]} castShadow />
        {[[-0.65, -0.32], [0.65, -0.32], [-0.65, 0.32], [0.65, 0.32]].map(([x, z], j) => (
          <mesh key={'leg' + j} geometry={BOX} material={M.wood} position={[x, 0.21, z]} scale={[0.07, 0.42, 0.07]} />
        ))}
        {/* lampu minyak */}
        <group position={[-0.45, 0.46, 0]}>
          <mesh geometry={CYL} material={M.brass} position={[0, 0.03, 0]} scale={[0.09, 0.06, 0.09]} />
          <mesh geometry={CYL} material={M.bulb} position={[0, 0.14, 0]} scale={[0.055, 0.17, 0.055]} />
          <mesh geometry={SPH} material={M.flame} position={[0, 0.2, 0]} scale={[0.028, 0.04, 0.028]} />
        </group>
        <mesh geometry={CYL} material={M.white} position={[0.3, 0.49, -0.15]} scale={[0.05, 0.07, 0.05]} />
        <mesh geometry={CYL} material={M.white} position={[0.45, 0.49, 0.15]} scale={[0.05, 0.07, 0.05]} />
        <mesh geometry={SPH} material={M.teal} position={[0.12, 0.51, 0.1]} scale={[0.11, 0.08, 0.11]} />
      </group>
      {/* lampu gantung */}
      <group position={[LAMP[0], 0, LAMP[2]]}>
        <mesh geometry={CYL} material={M.dark} position={[0, 3.05, 0]} scale={[0.02, 0.7, 0.02]} />
        <mesh geometry={CONE} material={M.teal} position={[0, LAMP[1], 0]} scale={[0.45, 0.35, 0.45]} />
        <mesh geometry={SPH} material={M.bulb} position={[0, LAMP[1] - 0.18, 0]} scale={[0.09, 0.09, 0.09]} />
        <mesh geometry={SPH} material={M.lampGlow} position={[0, LAMP[1] - 0.18, 0]} scale={[0.22, 0.22, 0.22]} />
      </group>
    </group>
  );
};

// ---------- solids for the checkers (x0,x1,y0,y1,z0,z1,name) ----------
export type Box = [number, number, number, number, number, number, string];
export function rumahSolids(): Box[] {
  return [
    [ROOM.x0, ROOM.x1, 0, ROOM.h, ROOM.z0 - 0.2, ROOM.z0, 'dinding belakang'],
    [ROOM.x0 - 0.2, ROOM.x0, 0, ROOM.h, ROOM.z0, ROOM.z1, 'dinding kiri'],
    [ROOM.x1, ROOM.x1 + 0.2, 0, ROOM.h, ROOM.z0, ROOM.z1, 'dinding kanan'],
    [-5.53, -4.97, 0, 2.28, 0.6, 2.4, 'lemari'],
    [4.05, 5.15, 0, 0.6, 3.35, 5.65, 'dipan'],
    [TABLE[0] - 0.75, TABLE[0] + 0.75, 0, 0.46, TABLE[1] - 0.43, TABLE[1] + 0.43, 'meja'],
  ];
}
