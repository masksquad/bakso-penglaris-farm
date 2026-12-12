// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep6/kit6.tsx
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
// ep6 prop kit — Tambora 1815. Every object the episode-6 script mentions,
// scaled against the cast (adult character ≈ 1.75 units tall).
// Standalone kit: three.js primitives + canvas textures only, no ep5 imports.
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Box, Cyl } from "./base";
import { rng } from "./tex";
import { LAYER_CHAR, type V3 } from "./stage-compat";

const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- the volcano ----------
// Big stratovolcano cone: dark grey-brown rock, pale ash cap, dark crater disc.
// r = base radius, h = height; cap/torus/crater scale off r and h so the cone
// can be made MUCH bigger without the details going out of proportion.
// SCALE LOCK (QA round 7, Sunpeb: "gedeeer banget"): the Tambora cone is
// h=24, r=7.5 — ~3x a village house (~8 incl. roof) and ~14x a person.
export const VolcanoCone: React.FC<{ pos: V3; h?: number; r?: number }> = ({ pos, h = 9, r = 5.5 }) => {
  const topR = r * 0.22; // crater radius, proportional to base
  const capH = h * 0.19; // pale ash cap band near the top
  const capR = r * 0.33; const capR2 = r * 0.2;
  return (
  <group position={pos}>
    <Cyl r={r} r2={topR} h={h} pos={[0, h / 2, 0]} seg={28} color="#4a3f38" />
    {/* pale ash/snow cap near the top */}
    <Cyl r={capR} r2={capR2} h={capH} pos={[0, h - capH / 2, 0]} seg={28} color="#cfc8b8" />
    {/* crater rim + dark opening */}
    <mesh position={[0, h + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
      <torusGeometry args={[topR, 0.22, 8, 24]} />
      <meshStandardMaterial color="#3a322c" roughness={1} />
    </mesh>
    <mesh position={[0, h + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[topR * 0.96, 24]} />
      <meshStandardMaterial color="#17120f" roughness={1} />
    </mesh>
  </group>
  );
};

// Vertical ash column above the crater. p grows 0→1 over 2.5s; reverse shrinks it
// back into the crater (the rewind gag). Cheap geometry: spheres only.
export const AshPlume: React.FC<{ pos: V3; t: number; reverse?: boolean }> = ({ pos, t, reverse }) => {
  const p = reverse ? 1 - clamp01(t / 2.5) : clamp01(t / 2.5);
  const s = 0.12 + 0.88 * p; // overall scale: 0 = swallowed by the crater
  const dark = new THREE.Color("#4a4440");
  const light = new THREE.Color("#8a8578");
  const puffs = [0, 1, 2, 3, 4, 5];
  return (
    <group position={pos}>
      {puffs.map((i) => {
        const k = i / 5;
        const col = new THREE.Color().lerpColors(dark, light, k);
        const r = (0.55 + i * 0.3) * s;
        const x = (i % 2 === 0 ? 0.28 : -0.28) * (i / 5) * s;
        return (
          <mesh key={i} position={[x, (0.4 + i * 1.05) * s, (i % 3 === 0 ? 0.2 : -0.15) * s]} castShadow>
            <sphereGeometry args={[r, 12, 10]} />
            <meshStandardMaterial color={col} roughness={1} transparent opacity={0.92} />
          </mesh>
        );
      })}
      {/* ragged top cone */}
      <mesh position={[0, (0.4 + 5 * 1.05 + 0.5) * s, 0]} castShadow>
        <coneGeometry args={[0.9 * s, 1.6 * s, 10]} />
        <meshStandardMaterial color="#8a8578" roughness={1} transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// ---------- Fakta Motion info card ----------
// Cream newspaper card: HUGE first line, smaller second line, red accent rule.
export const InfoCard: React.FC<{ lines: string[]; pos: V3; rotY?: number; ink?: number }> = ({ pos, lines, rotY = 0, ink = 1 }) => {
  const t = useMemo(() => tex(1024, 640, (g) => {
    g.fillStyle = "#f6f1e0"; g.fillRect(0, 0, 1024, 640);
    // faint paper grain
    const r = rng(11);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.06)";
      g.fillRect(r() * 1024, r() * 640, 2 + r() * 4, 2 + r() * 4);
    }
    g.strokeStyle = "#26262e"; g.lineWidth = 10 * ink; g.strokeRect(24, 24, 976, 592);
    g.textAlign = "center"; g.textBaseline = "middle";
    const big = lines[0] ?? "";
    const small = lines[1] ?? "";
    const fsBig = Math.min(240, 880 / Math.max(1, big.length) * 1.4);
    g.fillStyle = "#26262e"; g.font = `900 ${fsBig}px Arial`;
    g.fillText(big, 512, small ? 250 : 320);
    // red accent rule
    g.fillStyle = "#c2262e"; g.fillRect(212, small ? 380 : 470, 600, Math.max(4, 14 * ink));
    if (small) {
      const fsSmall = Math.min(110, 820 / Math.max(1, small.length) * 1.4);
      g.fillStyle = "#8c1f28"; g.font = `900 ${fsSmall}px Arial`;
      g.fillText(small, 512, 500);
    }
  }), [lines, ink]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* castShadow OFF (QA round 7): the card's shadow landed on the cone
          behind it as a black diamond — the card floats, it casts nothing. */}
      <mesh castShadow={false}><boxGeometry args={[2.6, 1.6, 0.06]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
    </group>
  );
};

// ---------- orange tabby cat cameo ----------
// Sitting cat drawn on a 768x1024 transparent card (same contract as ToonBaru).
export const CatOren: React.FC<{ pos: V3; seed?: number }> = ({ pos, seed = 0 }) => {
  const card = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 768; c.height = 1024;
    const g = c.getContext("2d")!;
    const r = rng(100 + seed);
    const j = (v: number) => (r() - 0.5) * v; // tiny deterministic wobble
    g.clearRect(0, 0, 768, 1024);
    const cx = 384;
    const fur = "#e08a3c", furD = "#b96a24", cream = "#f6dfba";
    g.lineCap = "round"; g.lineJoin = "round";
    // tail curled around the paws
    g.strokeStyle = fur; g.lineWidth = 52;
    g.beginPath(); g.arc(cx + 10, 880, 165, Math.PI * 0.15, Math.PI * 1.05); g.stroke();
    g.strokeStyle = furD; g.lineWidth = 10;
    for (const a of [0.4, 0.7, 1.0]) {
      g.beginPath();
      const x = cx + 10 + Math.cos(a * Math.PI) * 165, y = 880 + Math.sin(a * Math.PI) * 165;
      g.moveTo(x - 14, y - 14); g.lineTo(x + 14, y + 14); g.stroke();
    }
    // sitting body
    g.fillStyle = fur; g.strokeStyle = "#3a2412"; g.lineWidth = 8;
    g.beginPath(); g.ellipse(cx, 700, 175, 215, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    // cream chest
    g.fillStyle = cream; g.beginPath(); g.ellipse(cx, 730, 105, 150, 0, 0, Math.PI * 2); g.fill();
    // darker stripes on the body
    g.strokeStyle = furD; g.lineWidth = 14;
    for (const [sy, len] of [[560, 90], [640, 110], [720, 100]] as const) {
      g.beginPath(); g.moveTo(cx - 175 + j(10), sy); g.quadraticCurveTo(cx - 120, sy + 12, cx - 175 + len, sy + 4); g.stroke();
      g.beginPath(); g.moveTo(cx + 175 - j(10), sy + 6); g.quadraticCurveTo(cx + 120, sy + 18, cx + 175 - len, sy + 10); g.stroke();
    }
    // front paws
    g.fillStyle = fur; g.strokeStyle = "#3a2412"; g.lineWidth = 7;
    for (const s of [-1, 1]) {
      g.beginPath(); g.roundRect(cx + s * 78 - 42, 830, 84, 110, 34); g.fill(); g.stroke();
      g.strokeStyle = furD; g.lineWidth = 6;
      g.beginPath(); g.moveTo(cx + s * 78 - 18, 880); g.lineTo(cx + s * 78 - 18, 920); g.stroke();
      g.beginPath(); g.moveTo(cx + s * 78 + 18, 880); g.lineTo(cx + s * 78 + 18, 920); g.stroke();
      g.strokeStyle = "#3a2412"; g.lineWidth = 7;
    }
    // head
    const hy = 330;
    g.fillStyle = fur; g.strokeStyle = "#3a2412"; g.lineWidth = 8;
    // pointy ears
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(cx + s * 118, hy - 78); g.lineTo(cx + s * 168, hy - 218 + j(14)); g.lineTo(cx + s * 52, hy - 128);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#f2a0a0";
      g.beginPath();
      g.moveTo(cx + s * 112, hy - 92); g.lineTo(cx + s * 142, hy - 176); g.lineTo(cx + s * 72, hy - 122);
      g.closePath(); g.fill();
      g.fillStyle = fur;
    }
    g.beginPath(); g.arc(cx, hy, 150, 0, Math.PI * 2); g.fill(); g.stroke();
    // forehead stripes
    g.strokeStyle = furD; g.lineWidth = 12;
    for (const dx of [-52, 0, 52]) {
      g.beginPath(); g.moveTo(cx + dx - 10, hy - 138); g.lineTo(cx + dx + 6, hy - 92); g.stroke();
    }
    // dot eyes looking UP
    g.fillStyle = "#241708";
    for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 58, hy - 28, 15, 0, Math.PI * 2); g.fill(); }
    // pink nose + mouth
    g.fillStyle = "#d96a7a";
    g.beginPath(); g.moveTo(cx - 22, hy + 42); g.lineTo(cx + 22, hy + 42); g.lineTo(cx, hy + 66); g.closePath(); g.fill();
    g.strokeStyle = "#3a2412"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx, hy + 66); g.quadraticCurveTo(cx - 34, hy + 92, cx - 58, hy + 84); g.stroke();
    g.beginPath(); g.moveTo(cx, hy + 66); g.quadraticCurveTo(cx + 34, hy + 92, cx + 58, hy + 84); g.stroke();
    // whiskers
    g.lineWidth = 4;
    for (const s of [-1, 1]) for (const dy of [-6, 14, 34]) {
      g.beginPath(); g.moveTo(cx + s * 96, hy + 52 + dy); g.lineTo(cx + s * 196, hy + 40 + dy + j(8)); g.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 });
    return { tex: t, depth };
  }, [seed]);
  const h = 0.7, w = h * 0.75;
  return (
    <group position={pos}>
      <mesh position={[0, h / 2, 0]} castShadow customDepthMaterial={card.depth}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={card.tex} alphaTest={0.5} side={THREE.DoubleSide} roughness={1} metalness={0} />
      </mesh>
    </group>
  );
};

// ---------- chalkboard diagram ----------
// Dark green-black board, chalk-white wobbly drawings: stick volcano + "ABU" arrow,
// crossed-out sun, shivering figure + "DINGIN".
export const StickBoard: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => {
  const t = useMemo(() => tex(1024, 640, (g) => {
    g.fillStyle = "#16241a"; g.fillRect(0, 0, 1024, 640);
    // chalk dust smudges
    const r = rng(21);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`;
      g.beginPath(); g.ellipse(r() * 1024, r() * 640, 10 + r() * 40, 4 + r() * 12, 0, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = "rgba(245,245,235,0.92)"; g.fillStyle = "rgba(245,245,235,0.92)";
    g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
    const wob = (x: number, y: number) => [x + (r() - 0.5) * 7, y + (r() - 0.5) * 7] as const;
    const line = (x1: number, y1: number, x2: number, y2: number) => {
      const [ax, ay] = wob(x1, y1); const [bx, by] = wob(x2, y2);
      const mx = (ax + bx) / 2 + (r() - 0.5) * 10, my = (ay + by) / 2 + (r() - 0.5) * 10;
      g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(mx, my, bx, by); g.stroke();
    };
    // stick volcano (triangle + smoke squiggle), left
    line(120, 480, 260, 220); line(260, 220, 400, 480); line(120, 480, 400, 480);
    g.beginPath(); // smoke squiggle above the crater
    let sx = 260, sy = 210;
    g.moveTo(sx, sy);
    for (let i = 0; i < 5; i++) { sx += (i % 2 === 0 ? 34 : -34); sy -= 26; g.quadraticCurveTo(sx, sy + 12, sx, sy); }
    g.stroke();
    // arrow going UP labelled ABU, centre
    line(512, 470, 512, 190);
    line(512, 190, 470, 250); line(512, 190, 554, 250);
    g.font = "900 64px Arial"; g.textAlign = "center"; g.fillText("ABU", 512, 560);
    // stick sun with a cross over it, top right
    g.beginPath(); g.arc(830, 150, 62, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(830 + Math.cos(a) * 74, 150 + Math.sin(a) * 74, 830 + Math.cos(a) * 100, 150 + Math.sin(a) * 100);
    }
    g.lineWidth = 10; line(760, 80, 900, 220); line(900, 80, 760, 220);
    // shivering stick figure, bottom right
    g.lineWidth = 7;
    g.beginPath(); g.arc(830, 360, 34, 0, Math.PI * 2); g.stroke(); // head
    line(830, 394, 830, 500); // body
    line(830, 500, 796, 580); line(830, 500, 864, 580); // legs
    // arms hugged tight, shivering (double wobble lines)
    line(830, 420, 782, 470); line(830, 420, 878, 470);
    line(830, 420, 786, 462); line(830, 420, 874, 462);
    g.font = "900 56px Arial"; g.fillText("DINGIN", 830, 620);
  }), []);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <mesh castShadow><boxGeometry args={[3.4, 2.2, 0.06]} /><meshStandardMaterial map={t} roughness={0.95} /></mesh>
      {/* wooden frame */}
      <Box size={[3.56, 0.09, 0.08]} pos={[0, 1.12, 0]} color="#6a4a2c" />
      <Box size={[3.56, 0.09, 0.08]} pos={[0, -1.12, 0]} color="#6a4a2c" />
      <Box size={[0.09, 2.2, 0.08]} pos={[-1.72, 0, 0]} color="#6a4a2c" />
      <Box size={[0.09, 2.2, 0.08]} pos={[1.72, 0, 0]} color="#6a4a2c" />
    </group>
  );
};

// ---------- 1817 Laufmaschine (Karl Drais's wooden running machine) ----------
// Two wooden wheels, curved frame bar, seat, handlebar. Reads as a bicycle ancestor.
export const Laufmaschine: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => {
  const wood = "#7a5230", woodDark = "#4a3018";
  const Wheel = ({ x }: { x: number }) => (
    <group position={[x, 0.55, 0]}>
      <mesh castShadow><torusGeometry args={[0.55, 0.055, 10, 28]} /><meshStandardMaterial color={woodDark} roughness={0.85} /></mesh>
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a, i) => (
        <mesh key={i} rotation={[0, 0, a]} castShadow><boxGeometry args={[1.04, 0.045, 0.045]} /><meshStandardMaterial color={wood} roughness={0.85} /></mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.07, 0.07, 0.12, 12]} /><meshStandardMaterial color={woodDark} roughness={0.8} /></mesh>
    </group>
  );
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Wheel x={-0.85} />
      <Wheel x={0.85} />
      {/* curved frame bar between the wheels (two angled segments = the curve) */}
      <Box size={[1.05, 0.09, 0.09]} pos={[-0.42, 0.82, 0]} rot={[0, 0, 0.28]} color={wood} />
      <Box size={[1.05, 0.09, 0.09]} pos={[0.42, 0.82, 0]} rot={[0, 0, -0.28]} color={wood} />
      {/* seat post + little leather seat over the rear wheel */}
      <Box size={[0.07, 0.3, 0.07]} pos={[-0.72, 1.02, 0]} rot={[0, 0, 0.15]} color={woodDark} />
      <Box size={[0.42, 0.07, 0.2]} pos={[-0.75, 1.18, 0]} color="#3a2416" />
      {/* handlebar post + grips at the front */}
      <Box size={[0.07, 0.42, 0.07]} pos={[0.82, 1.05, 0]} rot={[0, 0, -0.18]} color={woodDark} />
      <Box size={[0.07, 0.07, 0.62]} pos={[0.88, 1.26, 0]} color={woodDark} />
    </group>
  );
};

// ---------- Frankenstein book & manuscript ----------
// Dark green/black hardcover, gold rules, serif title. Standing slightly open.
export const FrankensteinBook: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => {
  const t = useMemo(() => tex(512, 720, (g) => {
    g.fillStyle = "#14261c"; g.fillRect(0, 0, 512, 720);
    g.strokeStyle = "#c9a227"; g.lineWidth = 5; g.strokeRect(28, 28, 456, 664);
    g.strokeStyle = "#c9a227"; g.lineWidth = 3; g.strokeRect(44, 44, 424, 632);
    g.fillStyle = "#e8c45a"; g.textAlign = "center";
    g.font = "900 62px Georgia, serif";
    // title wraps over two lines to fit the cover
    g.fillText("FRANKEN-", 256, 250);
    g.fillText("STEIN", 256, 330);
    g.fillStyle = "#c9a227"; g.fillRect(156, 380, 200, 4);
    g.fillStyle = "#e8dcc0"; g.font = "700 34px Georgia, serif";
    g.fillText("MARY SHELLEY", 256, 460);
    g.font = "italic 28px Georgia, serif"; g.fillStyle = "#b8a888";
    g.fillText("1818", 256, 620);
  }), []);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* page block, fanned slightly open */}
      <Box size={[0.46, 0.66, 0.05]} pos={[-0.015, 0.35, -0.02]} rot={[0, 0.1, 0]} color="#f2ead2" />
      {/* front cover with the title texture */}
      <mesh position={[0, 0.35, 0.035]} rotation={[0, -0.06, 0]} castShadow>
        <boxGeometry args={[0.5, 0.7, 0.03]} /><meshStandardMaterial map={t} roughness={0.85} />
      </mesh>
      {/* spine */}
      <Box size={[0.05, 0.7, 0.07]} pos={[-0.26, 0.35, 0]} color="#0e1a13" />
    </group>
  );
};

// Cream manuscript sheet: handwritten squiggle lines + a big ink blot, slightly curled.
export const ManuscriptPage: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => {
  const t = useMemo(() => tex(512, 720, (g) => {
    g.fillStyle = "#f2ead2"; g.fillRect(0, 0, 512, 720);
    const r = rng(33);
    // handwritten squiggle lines
    g.strokeStyle = "rgba(40,30,60,0.75)"; g.lineWidth = 4; g.lineCap = "round";
    for (let row = 0; row < 12; row++) {
      const y = 90 + row * 44;
      g.beginPath(); g.moveTo(60, y);
      for (let x = 60; x <= 452; x += 24) g.quadraticCurveTo(x + 12, y + (r() - 0.5) * 14, x + 24, y + (r() - 0.5) * 8);
      g.stroke();
    }
    // big ink blot with splatter
    g.fillStyle = "#1c1a2e";
    g.beginPath(); g.ellipse(360, 560, 62, 48, 0.4, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 14; i++) {
      const a = r() * Math.PI * 2, d = 70 + r() * 60;
      g.beginPath(); g.arc(360 + Math.cos(a) * d, 560 + Math.sin(a) * d * 0.8, 2 + r() * 6, 0, Math.PI * 2); g.fill();
    }
    // a quill stroke crossing the blot
    g.strokeStyle = "rgba(28,26,46,0.8)"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(300, 500); g.quadraticCurveTo(360, 545, 430, 600); g.stroke();
  }), []);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* thin sheet, tilted + one corner lifted = slightly curled */}
      <mesh position={[0, 0.35, 0]} rotation={[0.1, 0, 0.05]} castShadow>
        <boxGeometry args={[0.6, 0.015, 0.85]} /><meshStandardMaterial map={t} roughness={0.95} />
      </mesh>
    </group>
  );
};

// ---------- shadows for the horror beat ----------
// FLAT dark silhouette of Frankenstein's monster (flat-top head, broad shoulders,
// neck bolts) on a transparent card — place against a wall as a SHADOW.
export const MonsterShadow: React.FC<{ pos: V3; h?: number }> = ({ pos, h = 2.6 }) => {
  const t = useMemo(() => tex(512, 1024, (g) => {
    g.clearRect(0, 0, 512, 1024);
    g.fillStyle = "rgba(10,10,12,0.92)";
    const cx = 256;
    // flat-top head
    g.beginPath(); g.roundRect(cx - 78, 60, 156, 150, [6, 6, 26, 26]); g.fill();
    // brow ridge + heavy jaw
    g.fillRect(cx - 88, 170, 176, 26);
    g.beginPath(); g.roundRect(cx - 62, 196, 124, 52, [8, 8, 20, 20]); g.fill();
    // neck bolts sticking out sideways
    g.fillRect(cx - 128, 226, 52, 20);
    g.fillRect(cx + 76, 226, 52, 20);
    g.beginPath(); g.arc(cx - 128, 236, 12, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(cx + 128, 236, 12, 0, Math.PI * 2); g.fill();
    // broad shoulders + torso
    g.beginPath();
    g.moveTo(cx - 200, 300); g.lineTo(cx + 200, 300); g.lineTo(cx + 218, 420);
    g.lineTo(cx + 190, 980); g.lineTo(cx - 190, 980); g.lineTo(cx - 218, 420);
    g.closePath(); g.fill();
    // long arms hanging at the sides
    g.beginPath(); g.roundRect(cx - 252, 330, 56, 480, 24); g.fill();
    g.beginPath(); g.roundRect(cx + 196, 330, 56, 480, 24); g.fill();
    // sunken eyes (cut out as paper-coloured holes so they read on a dark wall)
    g.fillStyle = "rgba(246,241,224,0.85)";
    g.beginPath(); g.ellipse(cx - 38, 150, 16, 10, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(cx + 38, 150, 16, 10, 0, 0, Math.PI * 2); g.fill();
  }), []);
  const w = h * 0.5;
  return (
    <group position={pos}>
      <mesh position={[0, h / 2, 0]} castShadow>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={t} transparent alphaTest={0.1} side={THREE.DoubleSide} roughness={1} metalness={0} depthWrite={false} />
      </mesh>
    </group>
  );
};

// Small flat black bat silhouette (wings spread) for the vampire beat.
export const BatShadow: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => {
  const t = useMemo(() => tex(512, 256, (g) => {
    g.clearRect(0, 0, 512, 256);
    g.fillStyle = "#0a0a0c";
    const cx = 256, cy = 128;
    // wings: scalloped spread shapes
    for (const dir of [-1, 1]) {
      g.beginPath();
      g.moveTo(cx + dir * 20, cy - 10);
      g.quadraticCurveTo(cx + dir * 110, cy - 110, cx + dir * 210, cy - 70);
      g.quadraticCurveTo(cx + dir * 170, cy - 30, cx + dir * 190, cy + 10);
      g.quadraticCurveTo(cx + dir * 150, cy + 20, cx + dir * 150, cy + 55);
      g.quadraticCurveTo(cx + dir * 110, cy + 30, cx + dir * 100, cy + 70);
      g.quadraticCurveTo(cx + dir * 60, cy + 40, cx + dir * 30, cy + 30);
      g.closePath(); g.fill();
    }
    // body + head + ears
    g.beginPath(); g.ellipse(cx, cy + 10, 26, 44, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(cx, cy - 38, 22, 0, Math.PI * 2); g.fill();
    for (const dir of [-1, 1]) {
      g.beginPath();
      g.moveTo(cx + dir * 16, cy - 48); g.lineTo(cx + dir * 26, cy - 78); g.lineTo(cx + dir * 4, cy - 58);
      g.closePath(); g.fill();
    }
  }), []);
  return (
    <group position={pos}>
      <mesh castShadow>
        <planeGeometry args={[0.5 * s, 0.25 * s]} />
        <meshStandardMaterial map={t} transparent alphaTest={0.1} side={THREE.DoubleSide} roughness={1} metalness={0} depthWrite={false} />
      </mesh>
    </group>
  );
};

// ---------- Frankenstein's monster — a REAL character ----------
// Full Baru-family toon figure on a camera-facing canvas card (same contract
// as ToonBaru: 768x1024, feet at y=1000, billboarded, real shadow). NOT a
// BaruSpec — drawBaru has no flat-top hair, neck bolts or stitches. Green
// skin, flat-top black hair, heavy brow blocks, neck bolts, forehead + cheek
// stitches, black suit. HULKING: h=2.6 world units (~1.5x Byron's 1.75),
// torso 1.55x Baru width, thick limbs. 9th cast member (Sunpeb 2026-12-06:
// "Tambahin monster Frankenstein beneran" + "Badannya bikin gede").
type MonsterEyes = "dot" | "wide" | "happy" | "half";
type MonsterMouth = "flat" | "grin" | "open" | "frown";

const drawMonster = (g: CanvasRenderingContext2D, eyes: MonsterEyes, mouth: MonsterMouth) => {
  g.clearRect(0, 0, 768, 1024);
  const INK = "#161212";
  const skin = "#8fae5a", skinD = "#6f8f42";
  const suit = "#1e1e26";
  const H = 940, ground = 1000, cx = 384;
  const headR = H * 0.16; // big-head family proportion, same as Baru
  const rx = headR * 1.06, ry = headR * 1.0; // wide square jaw
  const legLen = H * 0.32, hipY = ground - legLen;
  const torsoH = H * 0.36, torsoW = H * 0.225 * 1.55; // hulk torso
  const torsoTop = hipY - torsoH + 12;
  const headY = torsoTop - headR * 0.82;
  const darker = (hex: string, k: number) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgb(${Math.round(((n >> 16) & 255) * k)},${Math.round(((n >> 8) & 255) * k)},${Math.round((n & 255) * k)})`;
  };
  const limb = (pts: [number, number][], w: number, color: string) => {
    g.strokeStyle = color; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
    g.stroke();
  };

  // ---- legs: thick black trouser sticks + big shoe blobs ----
  const legSpread = torsoW * 0.22;
  for (const side of [-1, 1]) {
    const fx = cx + side * legSpread, fy = ground;
    limb([[cx + side * legSpread, hipY - 4], [(cx + side * legSpread + fx) / 2, (hipY + fy) / 2], [fx, fy - 6]], 22, "#232329");
    g.fillStyle = "#141210"; g.strokeStyle = INK; g.lineWidth = 4;
    g.beginPath(); g.ellipse(fx + 12, fy - 6, 30, 13, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  }

  // ---- arms: black sleeves, bare green forearms, big hands, hanging wide ----
  const shY = torsoTop + torsoH * 0.18, L = H * 0.27;
  const armPos = (side: -1 | 1) => {
    const sx = cx + side * torsoW * 0.42, sy = shY;
    return { sx, sy, ex: sx + side * 72, ey: sy + L * 0.5, hx: sx + side * 96, hy: sy + L * 0.95 };
  };
  for (const side of [-1, 1] as const) {
    const A = armPos(side);
    limb([[A.sx, A.sy], [A.ex, A.ey]], 26, suit); // sleeve
    limb([[A.ex, A.ey], [A.hx, A.hy]], 16, skin); // forearm
    g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.arc(A.hx, A.hy, 22, 0, Math.PI * 2); g.fill(); g.stroke();
  }

  // ---- torso: the hulk bean, black suit, shirt triangle + tie ----
  const bx = cx - torsoW / 2;
  g.lineWidth = 9; g.strokeStyle = INK;
  const grd = g.createLinearGradient(bx, 0, bx + torsoW, 0);
  grd.addColorStop(0, suit); grd.addColorStop(0.7, suit); grd.addColorStop(1, darker(suit, 0.6));
  g.beginPath();
  g.roundRect(bx, torsoTop, torsoW, torsoH + 18, [torsoW * 0.42, torsoW * 0.42, torsoW * 0.28, torsoW * 0.28]);
  g.fillStyle = grd; g.fill(); g.stroke();
  // shirt triangle + lapels + tie (Baru suit dressing, scaled to the hulk)
  g.fillStyle = "#f4f1ea";
  g.beginPath(); g.moveTo(cx - torsoW * 0.17, torsoTop + 4); g.lineTo(cx + torsoW * 0.17, torsoTop + 4); g.lineTo(cx, torsoTop + torsoH * 0.55); g.closePath(); g.fill();
  g.strokeStyle = darker(suit, 0.55); g.lineWidth = 5;
  g.beginPath(); g.moveTo(cx - torsoW * 0.19, torsoTop + 6); g.lineTo(cx - 3, torsoTop + torsoH * 0.45); g.moveTo(cx + torsoW * 0.19, torsoTop + 6); g.lineTo(cx + 3, torsoTop + torsoH * 0.45); g.stroke();
  g.fillStyle = "#3a3a46"; g.lineWidth = 4; g.strokeStyle = INK;
  g.beginPath(); g.moveTo(cx - 10, torsoTop + 8); g.lineTo(cx + 10, torsoTop + 8); g.lineTo(cx + 6, torsoTop + 28); g.lineTo(cx - 6, torsoTop + 28); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(cx - 7, torsoTop + 28); g.lineTo(cx + 7, torsoTop + 28); g.lineTo(cx + 11, torsoTop + torsoH * 0.48); g.lineTo(cx, torsoTop + torsoH * 0.56); g.lineTo(cx - 11, torsoTop + torsoH * 0.48); g.closePath(); g.fill(); g.stroke();

  // ---- thick neck + NECK BOLTS ----
  const neckY = headY + ry * 0.72;
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 7;
  g.fillRect(cx - rx * 0.55, neckY, rx * 1.1, torsoTop - neckY + 8); g.strokeRect(cx - rx * 0.55, neckY, rx * 1.1, torsoTop - neckY + 8);
  const boltY = neckY + 14;
  for (const side of [-1, 1]) {
    g.fillStyle = "#c8ccd0"; g.lineWidth = 5;
    g.beginPath(); g.roundRect(cx + side * rx * 1.28 - (side < 0 ? 34 : 0), boltY - 8, 34, 16, 6); g.fill(); g.stroke();
    g.beginPath(); g.arc(cx + side * rx * 1.28, boltY, 12, 0, Math.PI * 2); g.fill(); g.stroke();
  }

  // ---- head: FLAT TOP, wide square jaw ----
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 10;
  g.beginPath();
  g.roundRect(cx - rx, headY - ry, rx * 2, ry * 2, [10, 10, 70, 70]); // flat top, rounded jaw
  g.fill(); g.stroke();
  // soft shading on the lower face
  const sh = g.createRadialGradient(cx - rx * 0.3, headY - ry * 0.4, headR * 0.2, cx, headY, headR * 1.05);
  sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(60,80,30,0.20)");
  g.fillStyle = sh;
  g.beginPath(); g.roundRect(cx - rx, headY - ry, rx * 2, ry * 2, [10, 10, 70, 70]); g.fill();
  // ears
  for (const sd of [-1, 1]) {
    g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath(); g.ellipse(cx + sd * rx * 0.99, headY + ry * 0.05, headR * 0.12, headR * 0.16, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  }
  // flat-top black hair: a straight-topped cap across the skull
  g.fillStyle = "#141210"; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath();
  g.moveTo(cx - rx * 1.02, headY - ry * 0.68);
  g.lineTo(cx - rx * 1.02, headY - ry * 1.14);
  g.lineTo(cx + rx * 1.02, headY - ry * 1.14);
  g.lineTo(cx + rx * 1.02, headY - ry * 0.68);
  g.quadraticCurveTo(cx, headY - ry * 0.52, cx - rx * 1.02, headY - ry * 0.68);
  g.closePath(); g.fill(); g.stroke();

  // ---- face: heavy brow blocks, dot eyes, flat nose, stitches ----
  const ex = rx * 0.36, ey = headY - ry * 0.05;
  g.fillStyle = INK; g.strokeStyle = INK;
  for (const side of [-1, 1]) {
    const x = cx + side * ex;
    if (eyes === "wide") {
      g.fillStyle = "#fff"; g.lineWidth = 5;
      g.beginPath(); g.arc(x, ey, 20, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = INK; g.beginPath(); g.arc(x, ey, 8, 0, Math.PI * 2); g.fill();
    } else if (eyes === "happy") {
      g.lineWidth = 6; g.beginPath(); g.arc(x, ey + 6, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    } else if (eyes === "half") {
      g.beginPath(); g.ellipse(x, ey + 3, 9, 7, 0, 0, Math.PI * 2); g.fill();
      g.lineWidth = 6; g.beginPath(); g.moveTo(x - 15, ey - 3); g.lineTo(x + 15, ey - 3); g.stroke();
    } else {
      g.beginPath(); g.ellipse(x, ey, 8.5, 11.5, 0, 0, Math.PI * 2); g.fill();
    }
    // heavy brow BLOCKS, inner ends dropped (stern monster glare)
    const by = ey - headR * 0.30;
    g.save(); g.translate(x, by); g.rotate(-side * 0.17);
    g.fillStyle = INK;
    g.beginPath(); g.roundRect(-29, -8, 58, 16, 8); g.fill();
    g.restore(); g.fillStyle = INK; g.strokeStyle = INK;
  }
  // flat nose: short bridge + two nostrils
  g.strokeStyle = skinD; g.lineWidth = 5; g.lineCap = "round";
  g.beginPath(); g.moveTo(cx, headY + ry * 0.08); g.lineTo(cx, headY + ry * 0.26); g.stroke();
  g.fillStyle = skinD;
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(cx + sd * 12, headY + ry * 0.30, 4.5, 3.2, 0, 0, Math.PI * 2); g.fill(); }
  // mouth
  const my = headY + ry * 0.45;
  g.lineWidth = 6; g.strokeStyle = INK; g.fillStyle = "#5a1a1a";
  if (mouth === "grin") { // open grin with square teeth
    g.beginPath(); g.moveTo(cx - 30, my - 8); g.quadraticCurveTo(cx, my + 26, cx + 30, my - 8); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#f4f1ea";
    for (let i = -1; i <= 1; i++) g.fillRect(cx + i * 16 - 7, my - 8, 14, 12);
    g.strokeStyle = INK; g.lineWidth = 3;
    for (let i = -1; i <= 1; i++) g.strokeRect(cx + i * 16 - 7, my - 8, 14, 12);
  } else if (mouth === "open") {
    g.beginPath(); g.ellipse(cx, my, 14, 12, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  } else if (mouth === "frown") {
    g.beginPath(); g.arc(cx, my + 16, 17, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
  } else {
    g.beginPath(); g.moveTo(cx - 16, my); g.lineTo(cx + 16, my); g.stroke();
  }
  // stitches: forehead (vertical) + left cheek (diagonal)
  g.strokeStyle = "#3a3a3a"; g.lineWidth = 4; g.lineCap = "round";
  const stitch = (x: number, y: number, len: number, angle: number) => {
    g.save(); g.translate(x, y); g.rotate(angle);
    g.beginPath(); g.moveTo(0, -len / 2); g.lineTo(0, len / 2); g.stroke();
    for (const dy of [-len / 4, 0, len / 4]) {
      g.beginPath(); g.moveTo(-8, dy); g.lineTo(8, dy); g.stroke();
    }
    g.restore();
  };
  stitch(cx + rx * 0.52, headY - ry * 0.55, 44, 0.15);
  stitch(cx - rx * 0.58, headY + ry * 0.38, 36, 0.7);
};

export const Monster: React.FC<{ pos: V3; h?: number; eyes?: MonsterEyes; mouth?: MonsterMouth }> = ({ pos, h = 2.6, eyes = "dot", mouth = "flat" }) => {
  const card = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 768; c.height = 1024;
    const g = c.getContext("2d")!;
    drawMonster(g, eyes, mouth);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 });
    return { tex: t, depth };
  }, [eyes, mouth]);
  const grp = useRef<THREE.Group>(null);
  useFrame(({ camera }) => {
    if (!grp.current) return;
    grp.current.rotation.y = Math.atan2(camera.position.x - grp.current.position.x, camera.position.z - grp.current.position.z);
  });
  const W = h * 0.75, feet = (24 / 1024) * h;
  return (
    <group ref={grp} position={[pos[0], pos[1] - feet, pos[2]]}>
      <mesh layers={LAYER_CHAR} position={[0, h / 2, 0]} castShadow customDepthMaterial={card.depth}>
        <planeGeometry args={[W, h]} />
        <meshStandardMaterial map={card.tex} alphaTest={0.5} side={THREE.DoubleSide} roughness={1} metalness={0} emissive="#ffffff" emissiveMap={card.tex} emissiveIntensity={0.32} />
      </mesh>
    </group>
  );
};

// ---------- failed-harvest set dressing ----------
// Small open stable: posts + slanted roof + tipped oats sack + empty feed trough.
export const StableSet: React.FC<{ pos: V3 }> = ({ pos }) => {
  const wood = "#6a4a2c";
  return (
    <group position={pos}>
      {/* four posts */}
      {[-1.4, 1.4].map((x) => [-1.0, 1.0].map((z) => (
        <Box key={x + "/" + z} size={[0.16, 2.2, 0.16]} pos={[x, 1.1, z]} color={wood} />
      )))}
      {/* slanted roof */}
      <Box size={[3.5, 0.09, 2.7]} pos={[0, 2.45, 0]} rot={[0, 0, 0.16]} color="#8a6a3a" />
      <Box size={[3.5, 0.09, 0.09]} pos={[0, 2.18, 1.32]} color={wood} />
      {/* back rail */}
      <Box size={[2.96, 0.12, 0.12]} pos={[0, 1.5, -1.0]} color={wood} />
      {/* tipped-over oats sack, lying on its side, mouth spilling */}
      <group position={[-0.7, 0, 0.35]} rotation={[0, 0.5, 0]}>
        <Cyl r={0.26} r2={0.3} h={0.62} pos={[0, 0.27, 0]} rot={[0, 0, Math.PI / 2]} color="#d8c9a8" />
        <Cyl r={0.12} h={0.1} pos={[0.36, 0.27, 0]} rot={[0, 0, Math.PI / 2]} color="#b8a888" />
        {/* spilled oats */}
        <mesh position={[0.62, 0.05, 0.1]} castShadow><sphereGeometry args={[0.22, 10, 6]} /><meshStandardMaterial color="#e8dcc0" roughness={1} /></mesh>
        <mesh position={[0.62, 0.05, 0.1]} scale={[1, 0.3, 1]}><sphereGeometry args={[0.22, 10, 6]} /><meshStandardMaterial color="#e8dcc0" roughness={1} /></mesh>
      </group>
      {/* empty feed trough */}
      <group position={[0.7, 0, -0.3]}>
        <Box size={[1.2, 0.09, 0.5]} pos={[0, 0.22, 0]} color={wood} />
        <Box size={[1.2, 0.3, 0.07]} pos={[0, 0.36, 0.22]} color={wood} />
        <Box size={[1.2, 0.3, 0.07]} pos={[0, 0.36, -0.22]} color={wood} />
        <Box size={[0.07, 0.3, 0.5]} pos={[-0.6, 0.36, 0]} color={wood} />
        <Box size={[0.07, 0.3, 0.5]} pos={[0.6, 0.36, 0]} color={wood} />
        {[-0.5, 0.5].map((x, i) => <Box key={i} size={[0.09, 0.22, 0.09]} pos={[x, 0.11, 0.22]} color={wood} />)}
        {[-0.5, 0.5].map((x, i) => <Box key={"b" + i} size={[0.09, 0.22, 0.09]} pos={[x, 0.11, -0.22]} color={wood} />)}
      </group>
    </group>
  );
};

// Row of dead crop stalks leaning at random angles, in a strip of pale dry soil.
export const DeadCrops: React.FC<{ pos: V3; n?: number }> = ({ pos, n = 8 }) => {
  const stalks = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: n }).map((_, i) => ({
      x: (i - (n - 1) / 2) * 0.45 + (r() - 0.5) * 0.12,
      z: (r() - 0.5) * 0.7,
      lean: (r() - 0.5) * 0.7,
      leanZ: (r() - 0.5) * 0.3,
      h: 0.85 + r() * 0.45,
      leaf: r() * Math.PI,
    }));
  }, [n]);
  // No base plank: stalks grow straight out of the ground. Thick enough that
  // the toon outline does not swallow the fill (thin cylinders read purple).
  return (
    <group position={pos}>
      {stalks.map((s, i) => (
        <group key={i} position={[s.x, 0, s.z]} rotation={[s.leanZ, 0, s.lean]}>
          <Cyl r={0.05} r2={0.065} h={s.h} pos={[0, s.h / 2, 0]} color="#4a3420" />
          {/* drooping brown leaves */}
          <Box size={[0.3, 0.03, 0.1]} pos={[0.1, s.h * 0.62, 0]} rot={[0, s.leaf, 0.9]} color="#6a4a24" />
          <Box size={[0.26, 0.03, 0.09]} pos={[-0.09, s.h * 0.45, 0]} rot={[0, s.leaf + 1.2, -1.0]} color="#5a3d1e" />
        </group>
      ))}
    </group>
  );
};

// ---------- small tabletop globe (closing shot: "satu dunia") ----------
export const TableGlobe: React.FC<{ pos: V3 }> = ({ pos }) => {
  const t = useMemo(() => tex(512, 256, (g) => {
    g.fillStyle = "#3a6ab8"; g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#4a8a4a";
    const blob = (x: number, y: number, r: number) => { g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0.4, 0, Math.PI * 2); g.fill(); };
    blob(90, 90, 55); blob(150, 150, 40); blob(300, 80, 60); blob(380, 170, 45); blob(450, 100, 30);
    g.strokeStyle = "rgba(240,230,200,0.5)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, 128); g.lineTo(512, 128); g.stroke();
  }), []);
  return (
    <group position={pos}>
      <Cyl r={0.16} h={0.1} pos={[0, 0.05, 0]} color="#3a2c1a" />
      <Cyl r={0.05} h={0.9} pos={[0, 0.5, 0]} color="#6a4a2c" />
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.5, 24, 18]} />
        <meshStandardMaterial map={t} roughness={0.7} />
      </mesh>
    </group>
  );
};

// ---------- 1816 Europe backdrop ----------
// Large flat wall panel with a vintage-engraving crosshatch texture.
export const HatchBackdrop: React.FC<{ pos: V3; w?: number; h?: number }> = ({ pos, w = 14, h = 8 }) => {
  const t = useMemo(() => tex(1024, 640, (g) => {
    g.fillStyle = "#a8906a"; g.fillRect(0, 0, 1024, 640);
    // fine diagonal hatch lines in brown ink, both directions
    g.strokeStyle = "rgba(96,64,32,0.55)"; g.lineWidth = 1.5;
    for (let i = -640; i < 1024 + 640; i += 14) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 640, 640); g.stroke();
    }
    g.strokeStyle = "rgba(96,64,32,0.16)"; g.lineWidth = 1.5;
    for (let i = -640; i < 1024 + 640; i += 14) {
      g.beginPath(); g.moveTo(i + 640, 0); g.lineTo(i, 640); g.stroke();
    }
    // slightly darker at the edges (vignette)
    const vg = g.createRadialGradient(512, 320, 220, 512, 320, 720);
    vg.addColorStop(0, "rgba(60,40,20,0)");
    vg.addColorStop(1, "rgba(60,40,20,0.38)");
    g.fillStyle = vg; g.fillRect(0, 0, 1024, 640);
    // paper grain
    const r = rng(55);
    for (let i = 0; i < 1200; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)";
      g.fillRect(r() * 1024, r() * 640, 2, 2);
    }
  }), []);
  return (
    <group position={pos}>
      <mesh position={[0, h / 2, 0]} receiveShadow>
        <boxGeometry args={[w, h, 0.08]} />
        <meshStandardMaterial map={t} roughness={0.95} />
      </mesh>
    </group>
  );
};
