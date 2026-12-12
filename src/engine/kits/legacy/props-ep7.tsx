// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep7/kit7.tsx
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
// Episode 7 kit (Krakatau 1883): the VOLCANO is the headline piece.
//
// Sunpeb rejected the ep6 Tambora mountain (one smooth `Cyl` cone — "gak
// kayak gunung"). This Volcano is a custom displaced-geometry
// STRATOVOLCANO: a wide concave profile (broad apron, steeper upper
// cone), seeded radial gullies + broad noise carved into a 110x48 radial
// grid, an asymmetric silhouette with a secondary spur, a real crater
// bowl, faceted flat shading and patchy vertex colours (vegetated apron
// -> basalt -> ash -> pale rim, one dark lava scar). It must read
// instantly as a real mountain and dwarf everything near it.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl, Sign } from "./base";
import type { V3 } from "./stage-compat";

// deterministic pseudo-random from a seed stream (stable across renders)
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => { const k = clamp01((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const gauss = (x: number, w: number) => Math.exp(-(x * x) / (2 * w * w));
const angDist = (a: number, b: number) => { let d = Math.abs(a - b) % (Math.PI * 2); return d > Math.PI ? Math.PI * 2 - d : d; };

// outer profile: [heightFraction, radiusFraction] — concave stratovolcano
const PROFILE: [number, number][] = [
  [0.0, 1.32], [0.02, 1.17], [0.06, 1.05], [0.14, 0.94], [0.3, 0.78],
  [0.5, 0.615], [0.7, 0.46], [0.85, 0.345], [0.95, 0.27], [1.0, 0.235],
];
const profileRho = (t: number) => {
  for (let i = 1; i < PROFILE.length; i++) {
    if (t <= PROFILE[i][0]) {
      const [t0, r0] = PROFILE[i - 1], [t1, r1] = PROFILE[i];
      return lerp(r0, r1, (t - t0) / (t1 - t0));
    }
  }
  return PROFILE[PROFILE.length - 1][1];
};

const COL = (h: string) => new THREE.Color(h);
const PALETTE = {
  veg1: COL("#55663a"), veg2: COL("#71804a"),
  rock1: COL("#5d4c3c"), rock2: COL("#6d5b49"),
  basalt1: COL("#4a4038"), basalt2: COL("#5a4f45"),
  ash1: COL("#7d7466"), ash2: COL("#8d8474"),
  rim: COL("#a2988a"), crater: COL("#241c16"), scar: COL("#74391f"),
};
const bandColor = (t: number, patch: number, grey: number, out: THREE.Color) => {
  // grey 0..1 washes the vegetation/rock toward ash (stump / young cone)
  if (t < 0.3) out.lerpColors(PALETTE.veg1, PALETTE.veg2, patch);
  else if (t < 0.62) out.lerpColors(PALETTE.rock1, PALETTE.rock2, patch);
  else if (t < 0.85) out.lerpColors(PALETTE.basalt1, PALETTE.basalt2, patch);
  else out.lerpColors(PALETTE.ash1, PALETTE.ash2, patch);
  if (t > 0.975) out.lerp(PALETTE.rim, smooth(0.975, 1.0, t));
  if (grey > 0) {
    const g = lerp(0.35, 0.85, patch);
    out.lerp(new THREE.Color(g, g * 0.97, g * 0.9), grey * (t < 0.3 ? 0.85 : 0.55));
  }
  return out;
};

export const Volcano: React.FC<{
  pos: V3; h?: number; r?: number; seed?: number; rotY?: number;
  grey?: number;      // 0 = lush 1883 Krakatau, 1 = ash-blasted stump / young grey cone
  lava?: boolean;     // glowing crater floor (eruption shots)
  rocks?: number;
}> = ({ pos, h = 26, r = 16, seed = 7, rotY = 0, grey = 0, lava = false, rocks = 14 }) => {
  const geo = useMemo(() => {
    const RADIAL = 110, ROWS = 48, CRATER_ROWS = 6;
    const ph = [hash(seed) * 6.28, hash(seed + 1) * 6.28, hash(seed + 2) * 6.28, hash(seed + 3) * 6.28, hash(seed + 4) * 6.28, hash(seed + 5) * 6.28];
    const spurDir = ph[0] + 2.1, scarDir = ph[1] * 0.8 + 0.6; // scar faces +z-ish (camera/sea side)
    const positions: number[] = [], colors: number[] = [];
    const tmp = new THREE.Color();
    // vertex of the surface at (theta, t): t 0..1 outer, 1..2 crater bowl.
    // QA round 1 fixes: the first build read as a pleated layer-cake —
    // band boundaries now wobble with hash noise, gullies are sharpened
    // and jittered per-vertex so no regular fluting survives, gully
    // channels are coloured darker, and the rim gets height jitter.
    const vert = (theta: number, t: number, i: number, j: number): [number, number, number] => {
      let rho: number, y: number;
      if (t <= 1) { rho = profileRho(t); y = t * h; }
      else { const u = t - 1; rho = lerp(0.235, 0.09, u); y = h * (1 - 0.075 * u); }
      // radial gullies + broad swell (outer wall only, fading into the bowl)
      const fade = t <= 1 ? 1 : 1 - (t - 1) * 0.8;
      const aT = Math.pow(Math.sin(Math.PI * Math.pow(Math.min(t, 1), 0.9)), 0.7) * 0.72 + 0.28 * Math.min(t, 1);
      const sRaw = 0.55 * Math.sin(7.3 * theta + ph[0]) + 0.3 * Math.sin(12.7 * theta + ph[2]) + 0.2 * Math.sin(22.9 * theta + ph[3]) + 0.12 * Math.sin(38.3 * theta + ph[4]);
      const gully = Math.sign(sRaw) * Math.pow(Math.abs(sRaw), 1.35);
      const broad = 0.6 * Math.sin(3 * theta + ph[5]) + 0.4 * Math.sin(5 * theta + ph[1]);
      const jitter = hash(seed * 7 + i * 131 + j * 17) - 0.5;
      let rr = rho * r * (1 + (gully * 0.075 * aT + broad * 0.045 * (1 - 0.55 * Math.min(t, 1))) * fade + jitter * 0.03 * aT * fade);
      rr += r * 0.13 * gauss(angDist(theta, spurDir), 0.45) * gauss(Math.min(t, 1) - 0.22, 0.16) * fade;
      const patch = 0.5 + 0.5 * Math.sin(5 * theta + ph[2] * 2) * Math.sin(4.2 * Math.min(t, 1) * Math.PI + ph[3]);
      let yy = y + h * 0.008 * Math.sin(9 * theta + t * 14 + ph[4]) * aT * fade;
      if (t > 0.96 && t <= 1) yy += (hash(seed * 19 + i * 41) - 0.5) * h * 0.022 * ((t - 0.96) / 0.04);
      const x = Math.cos(theta) * rr * 1.12, z = Math.sin(theta) * rr;
      // colour — band position wobbles per-vertex so no clean stripes
      if (t > 1) tmp.copy(PALETTE.crater).lerp(PALETTE.rim, (t - 1) * 0.35);
      else {
        const tCol = clamp01(t + (hash(seed * 13 + i * 57 + j * 29) - 0.5) * 0.2);
        bandColor(tCol, patch, grey, tmp);
        const shade = 1 - 0.3 * clamp01(-gully) * aT + 0.1 * clamp01(gully) * aT;
        tmp.multiplyScalar(shade * (0.9 + 0.2 * hash(seed * 23 + i * 71 + j * 37)));
        const scar = (1 - smooth(0.1, 0.3, angDist(theta, scarDir))) * smooth(0.3, 0.45, t) * (1 - smooth(0.97, 1.0, t));
        if (scar > 0) tmp.lerp(PALETTE.scar, scar * 0.65);
      }
      colors.push(tmp.r, tmp.g, tmp.b);
      return [x, yy, z];
    };
    const totalRows = ROWS + CRATER_ROWS;
    const grid: [number, number, number][][] = [];
    for (let j = 0; j <= totalRows; j++) {
      const t = j <= ROWS ? (j / ROWS) : 1 + (j - ROWS) / CRATER_ROWS;
      const row: [number, number, number][] = [];
      for (let i = 0; i <= RADIAL; i++) row.push(vert((i / RADIAL) * Math.PI * 2, t, i, j));
      grid.push(row);
    }
    // colors were pushed in grid order; rebuild aligned with triangle emission
    const colArr: number[] = [];
    const pushTri = (a: [number, number, number], b: [number, number, number], c: [number, number, number],
                     ca: number, cb: number, cc: number) => {
      positions.push(...a, ...b, ...c);
      for (const ci of [ca, cb, cc]) colArr.push(colors[ci * 3], colors[ci * 3 + 1], colors[ci * 3 + 2]);
    };
    for (let j = 0; j < totalRows; j++) {
      for (let i = 0; i < RADIAL; i++) {
        const a = j * (RADIAL + 1) + i, b = a + 1, c = a + RADIAL + 1, d = c + 1;
        pushTri(grid[j][i], grid[j + 1][i], grid[j][i + 1], a, c, b);
        pushTri(grid[j][i + 1], grid[j + 1][i], grid[j + 1][i + 1], b, c, d);
      }
    }
    // crater floor disc
    const ci = positions.length / 3;
    positions.push(0, h * 0.922, 0);
    colArr.push(PALETTE.crater.r, PALETTE.crater.g, PALETTE.crater.b);
    const rimRow = grid[totalRows];
    for (let i = 0; i < RADIAL; i++) {
      positions.push(...rimRow[i], ...rimRow[i + 1]);
      const a = (totalRows * (RADIAL + 1) + i) * 3, b = (totalRows * (RADIAL + 1) + i + 1) * 3;
      colArr.push(colors[a], colors[a + 1], colors[a + 2], colors[b], colors[b + 1], colors[b + 2]);
      void ci;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colArr, 3));
    g.computeVertexNormals(); // non-indexed -> faceted rock faces
    return g;
  }, [h, r, seed, grey]);
  const rockList = useMemo(() => {
    const out: { pos: V3; s: number; rot: V3 }[] = [];
    for (let k = 0; k < rocks; k++) {
      const th = hash(seed * 31 + k * 7) * Math.PI * 2;
      const t = 0.05 + 0.42 * hash(seed * 17 + k * 13);
      const rr = profileRho(t) * r * 1.02;
      out.push({
        pos: [Math.cos(th) * rr * 1.12, t * h - 0.15, Math.sin(th) * rr],
        s: 0.35 + 0.6 * hash(seed + k * 3),
        rot: [hash(k + 1) * 3, hash(k + 2) * 3, hash(k + 3) * 3],
      });
    }
    return out;
  }, [h, r, seed, rocks]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial vertexColors flatShading roughness={1} metalness={0} />
      </mesh>
      {rockList.map((rk, i) => (
        <mesh key={i} position={rk.pos} rotation={rk.rot} scale={rk.s} castShadow>
          <dodecahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#4c443c" roughness={1} flatShading />
        </mesh>
      ))}
      {lava ? (
        <mesh position={[0, h * 0.93, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[r * 0.1, 20]} />
          <meshStandardMaterial color="#ff5a1a" emissive="#ff4400" emissiveIntensity={2.4} roughness={0.6} />
        </mesh>
      ) : null}
    </group>
  );
};

// ---------- a square-rigged sailing ship (1883, the strait was full of them) ----------
export const Ship: React.FC<{ pos: V3; rotY?: number; s?: number }> = ({ pos, rotY = 0, s = 1 }) => (
  <group position={pos} rotation={[0, rotY, 0]} scale={s}>
    <Box size={[3.4, 0.85, 1.25]} pos={[0, 0.55, 0]} color="#5a3a22" />
    <Box size={[0.9, 0.7, 1.1]} pos={[-1.95, 0.62, 0]} color="#4c3018" rot={[0, 0, 0.35]} />
    <Box size={[3.0, 0.14, 1.05]} pos={[0, 1.02, 0]} color="#7a5a34" />
    <Box size={[1.0, 0.55, 0.9]} pos={[-1.1, 1.3, 0]} color="#6e4a2a" />
    <Cyl r={0.05} h={3.6} pos={[-0.5, 2.8, 0]} color="#3a2a18" />
    <Cyl r={0.045} h={3.0} pos={[1.0, 2.5, 0]} color="#3a2a18" />
    <Box size={[0.05, 2.1, 1.55]} pos={[-0.42, 2.9, 0]} color="#e8ddc2" rot={[0, 0, 0.05]} />
    <Box size={[0.05, 1.5, 1.2]} pos={[-0.44, 1.6, 0]} color="#ded0ae" rot={[0, 0, 0.04]} />
    <Box size={[0.05, 1.7, 1.25]} pos={[1.07, 2.6, 0]} color="#e8ddc2" rot={[0, 0, 0.05]} />
    <Box size={[0.3, 0.18, 0.02]} pos={[-0.5, 4.68, 0]} color="#a02732" />
  </group>
);

// ---------- a small steamship (the telegraph-era workhorse) ----------
export const Steamer: React.FC<{ pos: V3; rotY?: number; s?: number }> = ({ pos, rotY = 0, s = 1 }) => (
  <group position={pos} rotation={[0, rotY, 0]} scale={s}>
    <Box size={[4.4, 1.0, 1.45]} pos={[0, 0.6, 0]} color="#22242a" />
    <Box size={[4.0, 0.14, 1.2]} pos={[0, 1.15, 0]} color="#4a3a2a" />
    <Box size={[1.9, 0.85, 1.1]} pos={[-0.5, 1.6, 0]} color="#e8e2d2" />
    <Cyl r={0.23} h={1.7} pos={[0.7, 2.2, 0]} color="#8c2f26" />
    <Cyl r={0.24} h={0.25} pos={[0.7, 3.05, 0]} color="#14161a" />
    {[[0.7, 3.6, 0.55], [0.85, 4.15, 0.8], [1.05, 4.8, 1.05]].map(([x, y, rr], i) => (
      <mesh key={i} position={[x, y, 0]} castShadow>
        <sphereGeometry args={[rr, 10, 8]} />
        <meshStandardMaterial color="#6a675f" roughness={1} transparent opacity={0.75} />
      </mesh>
    ))}
  </group>
);

// ---------- a small fishing prau (foreground boat for islanders) ----------
export const Prau: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[2.3, 0.38, 0.62]} pos={[0, 0.28, 0]} color="#6e4a2a" />
    <Box size={[0.5, 0.3, 0.5]} pos={[-0.95, 0.42, 0]} color="#54371c" rot={[0, 0, 0.3]} />
    <Cyl r={0.035} h={1.9} pos={[0.1, 1.2, 0]} color="#3a2a18" />
    <Box size={[0.04, 1.2, 0.85]} pos={[0.16, 1.25, 0]} color="#d9c9a0" rot={[0, 0, 0.06]} />
    <Cyl r={0.03} h={1.7} pos={[0, 0.32, 0.85]} color="#54371c" rot={[Math.PI / 2, 0, 0]} />
    <Cyl r={0.03} h={1.7} pos={[0, 0.32, -0.85]} color="#54371c" rot={[Math.PI / 2, 0, 0]} />
  </group>
);

// ---------- the tsunami: a curling wave WALL (extruded curl profile) ----------
export const WaveWall: React.FC<{ pos: V3; h?: number; len?: number }> = ({ pos, h = 11, len = 34 }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(5.5, 0);
    s.quadraticCurveTo(5.2, 6.5, 2.6, 9.2);
    s.quadraticCurveTo(0.9, 11.4, -1.8, 10.6);
    s.quadraticCurveTo(-3.6, 10.0, -3.4, 7.6);
    s.quadraticCurveTo(-3.2, 4.0, -4.6, 0);
    s.lineTo(5.5, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
    g.translate(0, 0, -len / 2);
    return g;
  }, [len]);
  const foam = useMemo(() => {
    const out: { pos: V3; r: number }[] = [];
    for (let k = 0; k < 22; k++) out.push({ pos: [-1.7 + Math.sin(k * 2.3) * 0.45, 10.85, -len / 2 + 1.0 + k * (len - 2) / 21], r: 0.5 + hash(k * 3.7) * 0.35 });
    for (let k = 0; k < 10; k++) out.push({ pos: [-4.9 + hash(k * 9.1) * 0.5, 0.35, -len / 2 + 1.5 + k * (len - 3) / 9], r: 0.4 + hash(k * 5.3) * 0.4 });
    return out;
  }, [len]);
  return (
    <group position={pos} scale={[1, h / 11, 1]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color="#3d7d89" roughness={0.45} metalness={0} emissive="#16323c" emissiveIntensity={0.55} />
      </mesh>
      {foam.map((f, i) => (
        <mesh key={i} position={f.pos} castShadow>
          <sphereGeometry args={[f.r, 10, 8]} />
          <meshStandardMaterial color="#eef4f2" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- telegraph desk kit: key, sounder, paper tape ----------
export const TelegraphDesk: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.55, 0.09, 0.38]} pos={[0, 0.05, 0]} color="#3a2a16" />
    <Cyl r={0.055} h={0.12} pos={[-0.12, 0.14, 0]} color="#c9a227" />
    <Box size={[0.4, 0.035, 0.07]} pos={[0.02, 0.19, 0]} color="#241a10" rot={[0, 0, 0.16]} />
    <Cyl r={0.09} h={0.16} pos={[0.42, 0.12, -0.1]} color="#8a6a2a" />
    <Box size={[1.5, 0.015, 0.13]} pos={[-0.9, 0.06, 0.28]} color="#f2ecd8" rot={[0, 0.25, 0.05]} />
    <Box size={[0.7, 0.015, 0.13]} pos={[-1.75, -0.28, 0.42]} color="#e8e0c8" rot={[0, 0.25, 0.5]} />
  </group>
);

export const WallClock: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <Cyl r={0.55} h={0.09} pos={[0, 0, 0]} color="#3a2c1a" rot={[Math.PI / 2, 0, 0]} />
    <Cyl r={0.47} h={0.1} pos={[0, 0, 0.01]} color="#f2ecd8" rot={[Math.PI / 2, 0, 0]} />
    <Box size={[0.05, 0.34, 0.03]} pos={[0.05, 0.1, 0.07]} color="#1c1a16" rot={[0, 0, -0.5]} />
    <Box size={[0.04, 0.42, 0.03]} pos={[-0.08, -0.06, 0.07]} color="#1c1a16" rot={[0, 0, 1.1]} />
  </group>
);

// ---------- Munch's easel with THE painting (canvas-texture homage) ----------
export const EaselScream: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 640;
    const g = c.getContext("2d")!;
    // blood-red wavy sky bands
    const bands = ["#8c2432", "#b8351f", "#d95f26", "#a02c22", "#e08a3a", "#7e1f2e"];
    for (let i = 0; i < 6; i++) {
      g.fillStyle = bands[i];
      g.beginPath();
      g.moveTo(0, i * 52);
      for (let x = 0; x <= 512; x += 16) g.lineTo(x, i * 52 + Math.sin(x / 46 + i * 1.7) * 13);
      for (let x = 512; x >= 0; x -= 16) g.lineTo(x, i * 52 + 46 + Math.sin(x / 46 + i * 1.7) * 13);
      g.closePath(); g.fill();
    }
    // fjord
    g.fillStyle = "#26355c";
    g.beginPath(); g.moveTo(0, 312);
    for (let x = 0; x <= 512; x += 16) g.lineTo(x, 312 + Math.sin(x / 60 + 2) * 10);
    g.lineTo(512, 640); g.lineTo(0, 640); g.closePath(); g.fill();
    g.fillStyle = "#31456e";
    g.beginPath(); g.moveTo(0, 350);
    for (let x = 0; x <= 512; x += 16) g.lineTo(x, 350 + Math.sin(x / 52 + 5) * 8);
    g.lineTo(512, 640); g.lineTo(0, 640); g.closePath(); g.fill();
    // bridge, diagonal
    g.fillStyle = "#4a3423";
    g.beginPath(); g.moveTo(0, 470); g.lineTo(512, 330); g.lineTo(512, 372); g.lineTo(0, 520); g.closePath(); g.fill();
    g.strokeStyle = "#2c1e12"; g.lineWidth = 7;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 92, 462 - i * 26); g.lineTo(i * 92, 428 - i * 26); g.stroke(); }
    // two distant figures on the bridge
    g.fillStyle = "#14161c";
    g.fillRect(408, 300, 17, 44); g.fillRect(438, 288, 17, 44);
    // THE figure: pale face, hands on cheeks, mouth open
    g.fillStyle = "#1e2430";
    g.beginPath(); g.moveTo(196, 640); g.quadraticCurveTo(178, 470, 216, 428); g.lineTo(268, 428); g.quadraticCurveTo(306, 470, 288, 640); g.closePath(); g.fill();
    g.fillStyle = "#d8c9a8";
    g.beginPath(); g.ellipse(242, 392, 34, 46, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(204, 402, 11, 17, 0.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(280, 402, 11, 17, -0.3, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#14100c";
    g.beginPath(); g.ellipse(228, 382, 6.5, 9, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(256, 382, 6.5, 9, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(242, 420, 9, 15, 0, 0, Math.PI * 2); g.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[0.09, 2.5, 0.09]} pos={[-0.62, 1.25, 0]} color="#4a3423" rot={[0, 0, 0.16]} />
      <Box size={[0.09, 2.5, 0.09]} pos={[0.62, 1.25, 0]} color="#4a3423" rot={[0, 0, -0.16]} />
      <Box size={[0.09, 2.3, 0.09]} pos={[0, 1.15, -0.42]} color="#4a3423" rot={[0.32, 0, 0]} />
      <Box size={[1.5, 0.09, 0.12]} pos={[0, 0.72, 0.06]} color="#4a3423" />
      <mesh position={[0, 1.72, 0.02]} rotation={[-0.07, 0, 0]} castShadow>
        <planeGeometry args={[1.42, 1.78]} />
        <meshStandardMaterial map={tex} roughness={0.9} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.32} />
      </mesh>
      <Box size={[1.52, 1.88, 0.04]} pos={[0, 1.72, -0.02]} color="#2c1e12" />
    </group>
  );
};

// ---------- volcano monitoring mast (modern shots) ----------
export const MonitorMast: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <Cyl r={0.06} h={3.4} pos={[0, 1.7, 0]} color="#8a8f96" />
    <Box size={[1.15, 0.75, 0.06]} pos={[0.35, 2.9, 0]} color="#1e3050" rot={[-0.5, 0.3, 0]} />
    <Box size={[0.55, 0.75, 0.32]} pos={[0, 0.85, 0.15]} color="#c8ccd2" />
    <Box size={[0.3, 0.22, 0.2]} pos={[0, 3.3, 0]} color="#3a3f4a" />
    <mesh position={[0, 3.52, 0]}>
      <sphereGeometry args={[0.075, 10, 8]} />
      <meshStandardMaterial color="#ff2a1a" emissive="#ff2a1a" emissiveIntensity={1.8} />
    </mesh>
  </group>
);

// ---------- faint distant coastline (the strait has two shores) ----------
export const Coastline: React.FC<{ pos: V3; w?: number; rotY?: number }> = ({ pos, w = 80, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[w, 2.6, 5]} pos={[0, 0.9, 0]} color="#46536b" shadow={false} />
    <Box size={[w * 0.5, 3.8, 5]} pos={[-w * 0.18, 1.4, -0.5]} color="#414e66" shadow={false} />
  </group>
);

export const CableSign: React.FC<{ pos: V3 }> = ({ pos }) => (
  <Sign lines={["KANTOR", "TELEGRAF"]} pos={pos} w={2.0} h={0.85} bg="#26262e" fg="#f0ead6" />
);
