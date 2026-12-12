// Kampung kit: dirt road, village houses with tiled (genteng) roofs, banana trees,
// bamboo fences, a clothesline (jemuran) and a distant mosque silhouette.
// Reusable like downtown/grocery: drop <Kampung tod={tod} /> into a video's set.tsx.
// Coordinates follow the downtown convention: characters walk at z ~7.4-7.8 on the
// road, houses face +z (toward the camera), road runs along x.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../look/look';

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const toon = lookToon;

// ---------- painted textures ----------
function paintDirt() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(11);
  g.fillStyle = '#7d6248'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(100,72,38,.45)' : 'rgba(178,138,88,.4)'; const s = 2 + rnd() * 4; g.fillRect(rnd() * 512, rnd() * 512, s, s); }
  // wheel ruts: two darker bands running along x (horizontal bands in v = z)
  for (const y0 of [150, 330]) for (let k = 0; k < 5; k++) { g.fillStyle = `rgba(95,62,32,${0.12 + k * 0.03})`; g.fillRect(0, y0 - 14 + k * 6, 512, 26 - k * 4); }
  for (let i = 0; i < 60; i++) { g.fillStyle = '#8a8078'; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 2 + rnd() * 3, 0, 7); g.fill(); }
  // dry grass tufts near the edges (v near 0 and 512)
  for (let i = 0; i < 90; i++) { const y = rnd() < 0.5 ? rnd() * 26 : 486 + rnd() * 26; g.strokeStyle = 'rgba(140,150,70,.7)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(rnd() * 512, y); g.lineTo(rnd() * 512 + (rnd() - 0.5) * 10, y - 8 - rnd() * 8); g.stroke(); }
  return tex(c, true);
}
function paintGrass() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(23);
  g.fillStyle = '#5d7f42'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(70,105,45,.4)' : 'rgba(120,155,80,.35)'; const s = 1 + rnd() * 3; g.fillRect(rnd() * 256, rnd() * 256, s, s); }
  for (let i = 0; i < 120; i++) { g.strokeStyle = 'rgba(52,88,36,.6)'; g.lineWidth = 2; const x = rnd() * 256, y = rnd() * 256;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 8, y - 6 - rnd() * 6); g.stroke(); }
  return tex(c, true);
}
/** genteng: rows of overlapping half-round tiles */
function paintRoof(base: string, dark: string) {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const rows = 6, rh = 256 / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = -1; k < 9; k++) { const x = k * 32 + (r % 2) * 16, y = r * rh;
      g.fillStyle = dark; g.beginPath(); g.arc(x + 16, y + rh, 16, Math.PI, 0); g.fill();
      g.fillStyle = base; g.beginPath(); g.arc(x + 16, y + rh - 3, 13, Math.PI, 0); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.20)'; g.fillRect(0, r * rh + rh - 4, 256, 4);
  }
  g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(0, 0, 256, 6);
  return tex(c, true);
}
/** sky: same gradient/clouds as downtown, but the skyline is a distant tree line */
function paintSkyKampung(SK: (typeof LOOK_SKY)['day']) {
  const c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(5), gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  if (SK.glow) { const gl = g.createLinearGradient(0, 512 * (SK.glow[0] - 0.22), 0, 512 * (SK.glow[0] + 0.06));
    gl.addColorStop(0, 'rgba(0,0,0,0)'); gl.addColorStop(0.8, SK.glow[1]); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(0, 0, 2048, 512); }
  for (let i = 0; i < 18; i++) { const x = rnd() * 2048, y = 40 + rnd() * 200, s = 0.6 + rnd() * 1.2; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); }
    g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 10 * s); }
  // distant tree line (two hazy rows of canopy blobs along the horizon, y ~ 445-500)
  const rows: [number, string][] = [[445, 'rgba(96,126,74,.5)'], [480, 'rgba(70,100,58,.85)']];
  for (const [y, col] of rows) { g.fillStyle = col; let x = -40;
    while (x < 2088) { const r = 26 + rnd() * 42; g.beginPath(); g.arc(x, y + rnd() * 14, r, 0, 7); g.fill(); x += r * 1.05; } }
  return tex(c, true);
}

// ---------- layout (pure data) ----------
type House = {x: number; w: number; wall: string; roof: string; door: number};
const HOUSES: House[] = [
  {x: -17, w: 5.5, wall: '#d8b078', roof: '#b04028', door: 0.8},
  {x: -11, w: 5.0, wall: '#f0e0c0', roof: '#a83824', door: -0.7},
  {x: -4.5, w: 5.5, wall: '#c07a4e', roof: '#c05030', door: 0.5},
  {x: 3.5, w: 5.0, wall: '#a8c090', roof: '#b04028', door: -0.8},
  {x: 10, w: 5.5, wall: '#d8906a', roof: '#a83824', door: 0.7},
  {x: 16.5, w: 5.0, wall: '#f0e0c0', roof: '#c05030', door: 0},
];
const TREES: {x: number; z: number; s: number}[] = [
  {x: -14, z: -6.5, s: 1.05}, {x: -8, z: -6.5, s: 1.1}, {x: 0.5, z: -6.5, s: 1.0},
  {x: 7.5, z: -6.5, s: 1.15}, {x: 13.5, z: -6.5, s: 0.95}, {x: 20, z: -6.5, s: 1.1},
  {x: -5.2, z: 1.8, s: 0.9},
];
// bamboo fences in front of house 3 and 4 (gap at the door): [x0, x1, z]
const FENCES: [number, number, number][] = [[-7.25, -5.2, 1.4], [-3.4, -1.75, 1.4], [1.0, 2.6, 1.4], [4.4, 6.0, 1.4]];
const JEMURAN: [number, number] = [3.6, 2.2];   // clothesline in the front yard, right side
const MOSQUE: [number, number] = [-0.4, -14];    // distant mosque in the gap between house 3 and 4
const ROOF_H = 3.3;                              // ridge height (body 2.3 + roof 1.0)
const HOUSE_Z = -3;                              // house row centre (front wall at -0.9)

// ---------- shared geometry ----------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14), SPH = new THREE.SphereGeometry(1, 16, 12);
const DOME = new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
const CONE = new THREE.CylinderGeometry(0.05, 1, 1, 14);
const GABLE_SHAPE = (() => { const s = new THREE.Shape(); s.moveTo(-2.1, 2.3); s.lineTo(2.1, 2.3); s.lineTo(0, 3.3); s.closePath(); return s; })();
const GABLE_GEO = new THREE.ShapeGeometry(GABLE_SHAPE);

export const Kampung: React.FC<{tod?: Tod}> = ({tod = 'day'}) => {
  const M = useMemo(() => {
    const dirtT = paintDirt(); dirtT.repeat.set(10, 1);
    const grassT = paintGrass(); grassT.repeat.set(20, 10);
    const wallM = new Map<string, THREE.Material>(), roofM = new Map<string, THREE.Material>();
    for (const h of HOUSES) {
      if (!wallM.has(h.wall)) wallM.set(h.wall, toon({color: h.wall}));
      const rk = h.roof + '|' + h.w;
      if (!roofM.has(rk)) { const t = paintRoof(h.roof, '#6a2010'); t.repeat.set(Math.max(2, Math.round(h.w / 1.6)), 2); roofM.set(rk, toon({map: t})); }
    }
    return {
      grass: toon({map: grassT}), road: toon({map: dirtT}), path: toon({color: '#9a6f3e'}),
      wallM, roofM, gableM: new Map<string, THREE.Material>(),
      wood: toon({color: '#6a4526'}), frame: toon({color: '#f4efe2'}), trim: toon({color: '#7a5a40'}),
      glass: new THREE.MeshBasicMaterial({color: '#9fc4e0'}),
      bamboo: toon({color: '#b8a05a'}), bambooDark: toon({color: '#8a6a3a'}),
      trunk: toon({color: '#8aa05a'}), leaf: toon({color: '#4e8a3c', side: THREE.DoubleSide}),
      cloth: ['#f4efe2', '#c8432a', '#2f6f73', '#f2b234'].map((c) => new THREE.MeshBasicMaterial({color: c, side: THREE.DoubleSide})),
      line: toon({color: '#e8e0c8'}),
      mosqueWall: toon({color: '#ddd5c2'}), mosqueDome: toon({color: '#4a8a6a'}),
    };
  }, []);
  const sky = useMemo(() => {
    const skyT = {day: paintSkyKampung(LOOK_SKY.day), golden: paintSkyKampung(LOOK_SKY.golden)};
    skyT.day.repeat.set(2, 1); skyT.golden.repeat.set(2, 1);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true),
      new THREE.MeshBasicMaterial({map: skyT.day, side: THREE.BackSide, fog: false}));
    mesh.position.set(0, 55, 10);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32),
      new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}));
    cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10);
    return {mesh, cap, skyT};
  }, []);
  // swap sky texture per TOD (same pattern as downtown Town)
  { const gold = tod === 'golden'; const sm = sky.mesh.material as THREE.MeshBasicMaterial, cm = sky.cap.material as THREE.MeshBasicMaterial;
    const want = gold ? sky.skyT.golden : sky.skyT.day; if (sm.map !== want) { sm.map = want; sm.needsUpdate = true; }
    cm.color.set(gold ? LOOK_SKY.golden.cap : LOOK_SKY.day.cap); }
  const gableMat = (wall: string) => { if (!M.gableM.has(wall)) M.gableM.set(wall, toon({color: wall, side: THREE.DoubleSide})); return M.gableM.get(wall)!; };

  const house = (h: House, i: number) => {
    const w = h.w, slope = 2.79, ang = Math.atan2(1.0, 2.6);
    const winX = [h.door - w / 4, h.door + w / 4].map((x) => Math.max(-w / 2 + 0.9, Math.min(w / 2 - 0.9, x)));
    return (
      <group key={'h' + i} position={[h.x, 0, HOUSE_Z]}>
        <mesh geometry={BOX} material={M.wallM.get(h.wall)!} position={[0, 1.15, 0]} scale={[w, 2.3, 4.2]} castShadow receiveShadow />
        <mesh geometry={BOX} material={M.trim} position={[0, 0.15, 0]} scale={[w + 0.12, 0.3, 4.32]} receiveShadow />
        {/* genteng roof: two slopes + gable triangles */}
        <mesh geometry={BOX} material={M.roofM.get(h.roof + '|' + h.w)!} position={[0, 2.8, 1.3]} scale={[w + 1.0, 0.12, slope]} rotation={[ang, 0, 0]} castShadow />
        <mesh geometry={BOX} material={M.roofM.get(h.roof + '|' + h.w)!} position={[0, 2.8, -1.3]} scale={[w + 1.0, 0.12, slope]} rotation={[-ang, 0, 0]} castShadow />
        <mesh geometry={GABLE_GEO} material={gableMat(h.wall)} position={[w / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
        <mesh geometry={GABLE_GEO} material={gableMat(h.wall)} position={[-w / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
        {/* door + step */}
        <mesh geometry={BOX} material={M.wood} position={[h.door, 0.98, 2.12]} scale={[0.95, 1.95, 0.1]} castShadow />
        <mesh geometry={BOX} material={M.trim} position={[h.door, 0.06, 2.35]} scale={[1.3, 0.12, 0.5]} />
        {/* windows with white frames */}
        {winX.map((x, j) => (
          <group key={'w' + j} position={[x, 1.45, 2.1]}>
            <mesh geometry={BOX} material={M.frame} scale={[1.0, 1.1, 0.06]} />
            <mesh geometry={PLANE} material={M.glass} position={[0, 0, 0.04]} scale={[0.84, 0.94, 1]} />
            <mesh geometry={BOX} material={M.frame} position={[0, 0, 0.05]} scale={[0.84, 0.05, 0.02]} />
            <mesh geometry={BOX} material={M.frame} position={[0, 0, 0.05]} scale={[0.05, 0.94, 0.02]} />
          </group>
        ))}
        {/* teras slab */}
        <mesh geometry={BOX} material={M.trim} position={[0, 0.06, 2.7]} scale={[w * 0.75, 0.12, 1.2]} receiveShadow />
      </group>
    );
  };

  const tree = (t: {x: number; z: number; s: number}, i: number) => (
    <group key={'t' + i} position={[t.x, 0, t.z]} scale={t.s}>
      <mesh geometry={CYL} material={M.trunk} position={[0, 1.2, 0]} scale={[0.13, 2.4, 0.13]} castShadow />
      {[0, 1.05, 2.1, 3.15, 4.2, 5.25].map((a) => (
        <group key={a} position={[0, 2.45, 0]} rotation={[0, a, 0]}>
          <mesh geometry={SPH} material={M.leaf} position={[0.85, 0.25, 0]} rotation={[0, 0, -0.55]} scale={[1.25, 0.07, 0.42]} castShadow />
        </group>
      ))}
      <group position={[0, 2.9, 0]} rotation={[0, 0.5, 0]}>
        <mesh geometry={SPH} material={M.leaf} position={[0.6, 0.3, 0]} rotation={[0, 0, -0.9]} scale={[0.9, 0.06, 0.32]} />
      </group>
    </group>
  );

  const fence = ([x0, x1, z]: [number, number, number], i: number) => {
    const posts: number[] = []; for (let x = x0; x <= x1 + 0.01; x += 0.28) posts.push(x);
    return (
      <group key={'f' + i}>
        {posts.map((x, j) => <mesh key={j} geometry={CYL} material={M.bamboo} position={[x, 0.52, z]} scale={[0.035, 1.05, 0.035]} castShadow />)}
        {[0.35, 0.85].map((y, j) => <mesh key={'r' + j} geometry={BOX} material={M.bambooDark} position={[(x0 + x1) / 2, y, z]} scale={[x1 - x0, 0.05, 0.05]} />)}
      </group>
    );
  };

  return (
    <group>
      <primitive object={sky.mesh} /><primitive object={sky.cap} />
      {/* ground: grass + dirt road + dirt paths from each door */}
      <mesh geometry={PLANE} material={M.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} scale={[160, 80, 1]} receiveShadow />
      <mesh geometry={PLANE} material={M.road} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 8.25]} scale={[90, 6.5, 1]} receiveShadow />
      {HOUSES.map((h, i) => <mesh key={'p' + i} geometry={PLANE} material={M.path} rotation={[-Math.PI / 2, 0, 0]} position={[h.x + h.door, 0.015, 1.4]} scale={[1.3, 4.6, 1]} receiveShadow />)}
      {HOUSES.map(house)}
      {TREES.map(tree)}
      {FENCES.map(fence)}
      {/* jemuran: two posts, a line, four cloths */}
      <group position={[JEMURAN[0], 0, JEMURAN[1]]}>
        {[-1.5, 1.5].map((x) => <mesh key={x} geometry={CYL} material={M.bamboo} position={[x, 0.95, 0]} scale={[0.05, 1.9, 0.05]} castShadow />)}
        <mesh geometry={CYL} material={M.line} position={[0, 1.8, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.015, 3.1, 0.015]} />
        {[-1.1, -0.35, 0.4, 1.15].map((x, j) => (
          <mesh key={j} geometry={PLANE} material={M.cloth[j]} position={[x, 1.4, 0]} rotation={[0, 0, (j % 2 ? -0.06 : 0.06)]} scale={[0.55, 0.75, 1]} />
        ))}
      </group>
      {/* distant mosque silhouette (hazy, no shadow) */}
      <group position={[MOSQUE[0], 0, MOSQUE[1]]}>
        <mesh geometry={BOX} material={M.mosqueWall} position={[0, 1.6, 0]} scale={[7, 3.2, 5]} />
        <mesh geometry={CYL} material={M.mosqueWall} position={[0, 3.4, 0]} scale={[1.9, 0.4, 1.9]} />
        <mesh geometry={DOME} material={M.mosqueDome} position={[0, 3.6, 0]} scale={[1.8, 1.8, 1.8]} />
        <mesh geometry={CYL} material={M.mosqueWall} position={[3.6, 3.75, 0]} scale={[0.35, 7.5, 0.35]} />
        <mesh geometry={CONE} material={M.mosqueDome} position={[3.6, 8.1, 0]} scale={[0.5, 1.2, 0.5]} />
      </group>
    </group>
  );
};

// ---------- solids for the checkers (x0,x1,y0,y1,z0,z1,name) ----------
export type Box = [number, number, number, number, number, number, string];
export function kampungSolids(): Box[] {
  const o: Box[] = [];
  for (const h of HOUSES) o.push([h.x - h.w / 2, h.x + h.w / 2, 0, ROOF_H, HOUSE_Z - 2.1, HOUSE_Z + 2.1, 'rumah']);
  for (const t of TREES) o.push([t.x - 0.15, t.x + 0.15, 0, 2.4, t.z - 0.15, t.z + 0.15, 'pisang']);
  for (const [x0, x1, z] of FENCES) o.push([x0, x1, 0, 1.05, z - 0.06, z + 0.06, 'pagar bambu']);
  o.push([JEMURAN[0] - 1.55, JEMURAN[0] - 1.45, 0, 1.9, JEMURAN[1] - 0.06, JEMURAN[1] + 0.06, 'jemuran']);
  o.push([JEMURAN[0] + 1.45, JEMURAN[0] + 1.55, 0, 1.9, JEMURAN[1] - 0.06, JEMURAN[1] + 0.06, 'jemuran']);
  o.push([MOSQUE[0] - 3.5, MOSQUE[0] + 3.95, 0, 8.7, MOSQUE[1] - 2.5, MOSQUE[1] + 2.5, 'masjid']);
  return o;
}
