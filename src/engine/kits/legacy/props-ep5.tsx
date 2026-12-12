// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep5/kit5.tsx
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
// ep5 prop kit — every object the Triumvirat script mentions, as reusable components,
// scaled against the cast (adult character ≈ 1.75 units tall, head ≈ 0.56 wide).
// Character-scale reference: podium top 1.2, chair seat 0.55, desk 0.78, door 2.2.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl, Sign } from "./base";
import { painted, planks } from "./tex";
import type { V3 } from "./stage-compat";
import { drawBaru, type BaruPose, type BaruSpec } from "./drawBaru";
import { C } from "./cast-ep5";

const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

// ---------- flags ----------
// Red-white flag on a tall pole; halfMast drops the flag to ~60% (the somber beat)
export const BenderaRI: React.FC<{ pos?: V3; h?: number; halfMast?: boolean; rotY?: number }> = ({ pos = [0, 0, 0], h = 6.4, halfMast, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Cyl r={0.055} h={h} pos={[0, h / 2, 0]} color="#c9ccd4" />
    <mesh position={[0, h + 0.08, 0]} castShadow><sphereGeometry args={[0.11, 10, 8]} /><meshStandardMaterial color="#c9a227" roughness={0.4} metalness={0.5} /></mesh>
    <group position={[0, halfMast ? h * 0.58 : h - 0.62, 0]}>
      <Box size={[1.7, 0.58, 0.03]} pos={[0.88, 0.29, 0]} color="#c2262e" />
      <Box size={[1.7, 0.58, 0.03]} pos={[0.88, -0.29, 0]} color="#f2f0e8" />
    </group>
    <Box size={[0.9, 0.18, 0.9]} pos={[0, 0.09, 0]} color="#4a4a52" />
  </group>
);
// pair of small desk flags (red-white + plain gold-fringe state flag)
export const BenderaMeja: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {[-0.28, 0.28].map((x, i) => (
      <group key={i} position={[x, 0, 0]} rotation={[0, 0, i === 0 ? 0.16 : -0.16]}>
        <Cyl r={0.016} h={0.62} pos={[0, 0.31, 0]} color="#8a6a2a" />
        <Box size={[0.34, 0.12, 0.012]} pos={[0.17, 0.52, 0]} color="#c2262e" />
        <Box size={[0.34, 0.12, 0.012]} pos={[0.17, 0.40, 0]} color="#f2f0e8" />
      </group>
    ))}
    <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#5a4028" />
  </group>
);

// ---------- podiums & mics ----------
// THE presidential podium: taller, dark wood, gold emblem disc, "PRESIDEN" plate
export const PodiumPresiden: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.35, 1.28, 0.66]} pos={[0, 0.64, 0]} map={planks("#4a2c14", [1, 1])} />
    <Box size={[1.55, 0.09, 0.8]} pos={[0, 1.32, 0]} color="#2e1a0a" />
    <mesh position={[0, 0.88, 0.35]} castShadow><cylinderGeometry args={[0.21, 0.21, 0.05, 24]} /><meshStandardMaterial color="#c9a227" roughness={0.35} metalness={0.55} /></mesh>
    <mesh position={[0, 0.88, 0.385]}><circleGeometry args={[0.13, 20]} /><meshStandardMaterial color="#8c1f28" roughness={0.5} /></mesh>
    <Sign lines={["PRESIDEN"]} pos={[0, 0.34, 0.35]} w={0.95} h={0.3} bg="#20242e" fg="#e8c45a" />
    <MicMeja pos={[-0.3, 1.36, -0.1]} lean={0.5} />
    <MicMeja pos={[0.3, 1.36, -0.1]} lean={0.5} />
  </group>
);
// generic official podium (ministers / MPR speaker) with a text plate
export const PodiumResmi: React.FC<{ pos?: V3; rotY?: number; plate?: string }> = ({ pos = [0, 0, 0], rotY = 0, plate = "MENTERI" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.25, 1.18, 0.62]} pos={[0, 0.59, 0]} map={planks("#5a3018", [1, 1])} />
    <Box size={[1.45, 0.08, 0.76]} pos={[0, 1.22, 0]} color="#3a2416" />
    <Sign lines={[plate]} pos={[0, 0.6, 0.33]} w={1.05} h={0.34} bg="#20242e" fg="#e8c45a" />
    <MicMeja pos={[0, 1.26, -0.08]} lean={0.5} />
  </group>
);
// gooseneck mic on a surface
export const MicMeja: React.FC<{ pos?: V3; lean?: number }> = ({ pos = [0, 0, 0], lean = 0.35 }) => (
  <group position={pos}>
    <Cyl r={0.09} h={0.03} pos={[0, 0.015, 0]} color="#191920" />
    <Cyl r={0.02} h={0.42} pos={[0, 0.22, 0.05]} rot={[lean, 0, 0]} color="#191920" />
    <mesh position={[0, 0.44, 0.05 + Math.sin(lean) * 0.2]} castShadow><sphereGeometry args={[0.065, 10, 8]} /><meshStandardMaterial color="#26262e" roughness={0.6} /></mesh>
  </group>
);
// the long press-conference table for the trio (3 mics + 3 nameplates)
export const MejaPers: React.FC<{ pos?: V3; rotY?: number; plates?: string[] }> = ({ pos = [0, 0, 0], rotY = 0, plates = ["MENLU", "MENDAGRI", "MENHAN"] }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[5.6, 0.1, 0.9]} pos={[0, 0.78, 0]} map={planks("#4a2c14", [3, 1])} />
    <Box size={[5.6, 0.72, 0.08]} pos={[0, 0.4, 0.42]} color="#33200f" />
    {[-1.9, 0, 1.9].map((x, i) => (
      <group key={i} position={[x, 0.83, 0.1]}>
        <MicMeja pos={[0, 0, 0]} lean={0.45} />
        <Sign lines={[plates[i]]} pos={[0, 0.02, 0.3]} w={0.85} h={0.24} bg="#f0ead6" fg="#26262e" />
      </group>
    ))}
  </group>
);

// ---------- chairs & tables ----------
// THE president's chair: high back, gold trim — also the fought-over middle chair
export const KursiBesar: React.FC<{ pos?: V3; rotY?: number; color?: string }> = ({ pos = [0, 0, 0], rotY = 0, color = "#7a1f28" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.05, 0.16, 0.95]} pos={[0, 0.52, 0]} color={color} />
    <Box size={[1.05, 1.5, 0.16]} pos={[0, 1.25, -0.42]} color={color} />
    <Box size={[1.13, 0.1, 0.2]} pos={[0, 2.02, -0.42]} color="#c9a227" />
    <mesh position={[0, 1.78, -0.33]}><circleGeometry args={[0.13, 20]} /><meshStandardMaterial color="#c9a227" roughness={0.4} metalness={0.5} /></mesh>
    {[-0.44, 0.44].map((x, i) => (
      <group key={i}>
        <Box size={[0.13, 0.52, 0.8]} pos={[x, 0.26, 0]} color="#4a2c14" />
        <Box size={[0.16, 0.09, 0.7]} pos={[x + (i === 0 ? -0.06 : 0.06), 0.86, 0.02]} color="#4a2c14" />
        <Cyl r={0.05} h={0.34} pos={[x + (i === 0 ? -0.06 : 0.06), 0.68, 0.3]} color="#4a2c14" />
      </group>
    ))}
  </group>
);
// plain meeting / assembly chair
export const KursiRapat: React.FC<{ pos?: V3; rotY?: number; color?: string }> = ({ pos = [0, 0, 0], rotY = 0, color = "#8c2f39" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.62, 0.09, 0.58]} pos={[0, 0.5, 0]} color={color} />
    <Box size={[0.62, 0.66, 0.09]} pos={[0, 0.86, -0.26]} color={color} />
    {[-0.26, 0.26].map((x, i) => <Box key={i} size={[0.07, 0.5, 0.07]} pos={[x, 0.25, 0.22]} color="#3a3a40" />)}
    {[-0.26, 0.26].map((x, i) => <Box key={i} size={[0.07, 0.5, 0.07]} pos={[x, 0.25, -0.22]} color="#3a3a40" />)}
  </group>
);
// long cabinet table
export const MejaPanjang: React.FC<{ pos?: V3; rotY?: number; w?: number }> = ({ pos = [0, 0, 0], rotY = 0, w = 6.4 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[w, 0.1, 1.5]} pos={[0, 0.76, 0]} map={planks("#4a2c14", [4, 1])} />
    {[-w / 2 + 0.4, w / 2 - 0.4].map((x, i) => <Box key={i} size={[0.14, 0.76, 1.3]} pos={[x, 0.38, 0]} color="#33200f" />)}
  </group>
);

// ---------- documents & signing ----------
// stack of official folders + loose sheets (the triple-signature desk dressing)
export const TumpukanDokumen: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {["#8c1f28", "#2c4a7c", "#8c1f28"].map((c, i) => (
      <Box key={i} size={[0.62, 0.045, 0.86]} pos={[i * 0.02 - 0.02, 0.03 + i * 0.05, 0]} rot={[0, i * 0.14 - 0.1, 0]} color={c} />
    ))}
    <Box size={[0.56, 0.012, 0.78]} pos={[0.01, 0.185, 0]} rot={[0, 0.05, 0]} color="#f6f1e0" />
  </group>
);
// gold desk pen on a stand
export const PenaEmas: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.3, 0.03, 0.1]} pos={[0, 0.015, 0]} color="#2e1a0a" />
    <Cyl r={0.016} h={0.3} pos={[0, 0.05, 0]} rot={[0, 0, 1.25]} color="#c9a227" />
  </group>
);

// ---------- deadlines: calendar + clock ----------
// big tear-off countdown calendar: "SISA XX HARI" + a giant number
export const KalenderBesar: React.FC<{ pos?: V3; rotY?: number; days: number; label?: string }> = ({ pos = [0, 0, 0], rotY = 0, days, label = "HARI LAGI" }) => {
  const t = useMemo(() => tex(512, 640, (g) => {
    g.fillStyle = "#f6f1e0"; g.fillRect(0, 0, 512, 640);
    g.fillStyle = "#8c1f28"; g.fillRect(0, 0, 512, 120);
    g.fillStyle = "#ffffff"; g.font = "900 62px Arial"; g.textAlign = "center"; g.fillText("DEADLINE", 256, 82);
    g.fillStyle = "#26262e"; g.font = "900 300px Arial"; g.fillText(String(days), 256, 430);
    g.font = "900 64px Arial"; g.fillText(label, 256, 540);
    g.fillStyle = "rgba(38,38,46,0.25)"; g.fillRect(40, 150, 432, 6);
  }), [days, label]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[1.5, 0.08, 0.5]} pos={[0, 0.04, 0]} color="#4a4a52" />
      <Cyl r={0.04} h={1.0} pos={[0, 0.5, -0.1]} color="#4a4a52" />
      <mesh position={[0, 1.85, 0]} castShadow><boxGeometry args={[1.35, 1.7, 0.07]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
    </group>
  );
};
// wall clock (hands set by prop, for the waiting beats)
export const JamDinding: React.FC<{ pos?: V3; rotY?: number; hour?: number }> = ({ pos = [0, 0, 0], rotY = 0, hour = 4 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <mesh castShadow><cylinderGeometry args={[0.42, 0.42, 0.07, 28]} /><meshStandardMaterial color="#26262e" roughness={0.6} /></mesh>
    <mesh position={[0, 0, 0.045]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.36, 28]} /><meshStandardMaterial color="#f6f1e0" roughness={0.9} /></mesh>
    <Box size={[0.045, 0.24, 0.02]} pos={[Math.sin(hour * Math.PI / 6) * 0.09, Math.cos(hour * Math.PI / 6) * 0.09, 0.06]} rot={[0, 0, -hour * Math.PI / 6]} color="#26262e" />
    <Box size={[0.035, 0.32, 0.02]} pos={[Math.sin(hour * Math.PI / 3.4) * 0.12, Math.cos(hour * Math.PI / 3.4) * 0.12, 0.06]} rot={[0, 0, -hour * Math.PI / 3.4]} color="#8c1f28" />
  </group>
);

// ---------- MPR hall pieces ----------
// a row of assembly seats with little desks
export const DeretKursi: React.FC<{ pos?: V3; rotY?: number; n?: number; color?: string }> = ({ pos = [0, 0, 0], rotY = 0, n = 6, color = "#8c2f39" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {Array.from({ length: n }).map((_, i) => (
      <group key={i} position={[(i - (n - 1) / 2) * 0.95, 0, 0]}>
        <KursiRapat pos={[0, 0, 0]} color={color} />
        <Box size={[0.8, 0.05, 0.34]} pos={[0, 0.68, 0.42]} map={planks("#5a3018", [1, 1])} />
      </group>
    ))}
  </group>
);
// speaker's desk + gavel (palu sidang)
export const MejaPimpinan: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[4.6, 0.1, 1.0]} pos={[0, 0.8, 0]} map={planks("#4a2c14", [3, 1])} />
    <Box size={[4.6, 0.76, 0.08]} pos={[0, 0.4, 0.46]} color="#33200f" />
    <PaluSidang pos={[0.5, 0.85, 0.15]} />
    <MicMeja pos={[-0.6, 0.85, 0]} lean={0.4} />
    <MicMeja pos={[1.4, 0.85, 0]} lean={0.4} />
  </group>
);
export const PaluSidang: React.FC<{ pos?: V3 }> = ({ pos = [0, 0, 0] }) => (
  <group position={pos}>
    <Cyl r={0.14} h={0.03} pos={[0, 0.015, 0]} color="#2e1a0a" />
    <group position={[0.05, 0.06, 0]} rotation={[0, 0, 0.9]}>
      <Cyl r={0.018} h={0.3} pos={[0, 0.1, 0]} color="#8a5a2a" />
      <Cyl r={0.045} h={0.13} pos={[0, 0.26, 0]} rot={[0, 0, Math.PI / 2]} color="#6b4423" />
    </group>
  </group>
);

// ---------- the empty VP desk ----------
// desk + nameplate "WAKIL PRESIDEN" + chair pushed back, nobody home
export const MejaWapres: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.9, 0.09, 0.85]} pos={[0, 0.76, 0]} map={planks("#4a2c14", [2, 1])} />
    {[-0.8, 0.8].map((x, i) => <Box key={i} size={[0.1, 0.76, 0.7]} pos={[x, 0.38, 0]} color="#33200f" />)}
    <Sign lines={["WAKIL", "PRESIDEN"]} pos={[0, 0.86, 0.3]} w={0.9} h={0.34} bg="#20242e" fg="#e8c45a" />
    <BenderaMeja pos={[-0.7, 0.81, -0.15]} />
    <TumpukanDokumen pos={[0.62, 0.81, -0.05]} rotY={0.4} />
    <KursiBesar pos={[0, 0, -0.95]} rotY={0.35} color="#5e4a68" />
  </group>
);

// ---------- billboards & posters ----------
// Pair portraits are drawn by the REAL character renderer: Sunpeb's direct order
// (2026-12-04) — the banner/poster faces must be THE leads' faces from the close-up,
// i.e. drawBaru itself running the cast specs (cast.ts), NOT a hand-redrawn look-alike.
// bustOf renders one lead onto a scratch 768x1024 canvas; drawBust composites the
// head+shoulders crop (peci/hair top → mid-torso) into the target texture.
const bustOf = (spec: BaruSpec, pose: BaruPose): HTMLCanvasElement => {
  const c = document.createElement("canvas"); c.width = 768; c.height = 1024;
  drawBaru(c.getContext("2d")!, spec, pose);
  return c;
};
const BUST = { x: 134, y: 70, w: 500, h: 530 }; // crop inside the character canvas
const drawBust = (g: CanvasRenderingContext2D, spec: BaruSpec, pose: BaruPose, cx: number, top: number, w: number) => {
  g.drawImage(bustOf(spec, pose), BUST.x, BUST.y, BUST.w, BUST.h, cx - w / 2, top, w, (w * BUST.h) / BUST.w);
};
// the pair as they appear on printed matter — same faces/poses as the approved
// leads close-up (presiden stern + flat, wapres happy grin)
const pairOnPrint = (num: string) => ({
  // PASLON 02 RULE (Sunpeb, 2026-12-04): on the 02 banner/poster BOTH leads wear the
  // pair's light-blue campaign shirts (the wapres blue); other tickets keep own outfits
  pres: (num === "02" ? { ...C.presiden, outfit: "blueshirt", outfitColor: "#86b6e6", tie: undefined } : C.presiden) as BaruSpec,
  presPose: { t: 1.0, eyes: "dot", mouth: "flat" } as BaruPose,
  wap: C.wapres,
  wapPose: { t: 1.0, eyes: "happy", mouth: "grin" } as BaruPose,
});
const pairTex = (bg: string, num: string, tag: string) => tex(1024, 640, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 640);
  g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(0, 470, 1024, 170);
  const { pres, presPose, wap, wapPose } = pairOnPrint(num);
  drawBust(g, pres, presPose, 322, 112, 336);
  drawBust(g, wap, wapPose, 674, 112, 336);
  g.fillStyle = "#ffffff"; g.font = "900 92px Arial"; g.textAlign = "center";
  g.fillText("PASLON " + num, 512, 90);
  g.font = "900 54px Arial"; g.fillText(tag, 512, 590);
});
// big street billboard (baliho): standing, fallen, or rolled up
export const Baliho: React.FC<{ pos?: V3; rotY?: number; state?: "up" | "down" | "rolled"; num?: string }> = ({ pos = [0, 0, 0], rotY = 0, state = "up", num = "02" }) => {
  const t = useMemo(() => pairTex("#2e5aa8", num, "KAMI KEMBALI!"), [num]);
  if (state === "rolled") return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Cyl r={0.32} h={4.6} pos={[0, 0.32, 0]} rot={[0, 0, Math.PI / 2]} color="#d8d2c2" />
      <Box size={[0.5, 0.08, 0.5]} pos={[-1.6, 0.04, 0.3]} color="#8c1f28" />
    </group>
  );
  if (state === "down") return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0.75, 0]} rotation={[-0.5, 0, 0.06]} castShadow><boxGeometry args={[5.6, 3.4, 0.1]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
      <Cyl r={0.09} h={3.4} pos={[-2.2, 0.5, -0.7]} rot={[0.5, 0, 0.25]} color="#6a6f78" />
      <Cyl r={0.09} h={3.4} pos={[2.2, 0.5, -0.7]} rot={[0.5, 0, -0.2]} color="#6a6f78" />
    </group>
  );
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {[-2.2, 2.2].map((x, i) => <Cyl key={i} r={0.1} h={5.6} pos={[x, 2.8, -0.15]} color="#6a6f78" />)}
      <mesh position={[0, 4.1, 0]} castShadow><boxGeometry args={[5.9, 3.6, 0.12]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
      <Box size={[6.1, 0.16, 0.2]} pos={[0, 5.95, 0]} color="#3c4048" />
    </group>
  );
};
// framed pair poster (walls, MPR lobby, the two-ticket reveal)
export const PosterPaslon: React.FC<{ pos?: V3; rotY?: number; num?: string; win?: boolean }> = ({ pos = [0, 0, 0], rotY = 0, num = "01", win = true }) => {
  const t = useMemo(() => pairTex(win ? "#8c1f28" : "#2e5aa8", num, win ? "PEMENANG" : "JUARA DUA"), [num, win]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <mesh castShadow><boxGeometry args={[2.5, 1.56, 0.07]} /><meshStandardMaterial map={t} roughness={0.9} /></mesh>
      <Box size={[2.62, 0.08, 0.05]} pos={[0, 0.82, 0]} color="#c9a227" />
      <Box size={[2.62, 0.08, 0.05]} pos={[0, -0.82, 0]} color="#c9a227" />
    </group>
  );
};
// big ballot paper showing the two pairs (the "nyoblos buat apa" visual)
export const SuratSuara: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => {
  const t = useMemo(() => tex(768, 640, (g) => {
    g.fillStyle = "#f6f1e0"; g.fillRect(0, 0, 768, 640);
    g.strokeStyle = "#26262e"; g.lineWidth = 6; g.strokeRect(16, 16, 736, 608);
    g.fillStyle = "#26262e"; g.font = "900 44px Arial"; g.textAlign = "center"; g.fillText("SURAT SUARA", 384, 74);
    for (const [x, num, c] of [[196, "01", "#8c1f28"], [572, "02", "#2e5aa8"]] as const) {
      g.fillStyle = c; g.fillRect(x - 130, 120, 260, 300);
      if (num === "02") {
        // the 02 pair on the ballot = the leads themselves, same bust art as the banner
        const { pres, presPose, wap, wapPose } = pairOnPrint(num);
        drawBust(g, wap, wapPose, x + 44, 168, 128);
        drawBust(g, pres, presPose, x - 44, 168, 128);
      } else {
        g.fillStyle = "#d9a06b"; g.beginPath(); g.ellipse(x - 40, 235, 42, 48, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#eec79c"; g.beginPath(); g.ellipse(x + 45, 235, 42, 48, 0, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = "#ffffff"; g.font = "900 74px Arial"; g.fillText(num, x, 500);
      g.strokeStyle = "#26262e"; g.lineWidth = 5; g.strokeRect(x - 34, 528, 68, 68);
    }
    g.fillStyle = "#8c1f28"; g.font = "900 40px Arial"; g.fillText("COBLOS!", 384, 470 + 130);
  }), []);
  return <mesh position={pos} rotation={[0, rotY, 0]} castShadow><boxGeometry args={[1.7, 1.42, 0.04]} /><meshStandardMaterial map={t} roughness={0.95} /></mesh>;
};
// ballot box (KotakSuara)
export const KotakSuara: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.95, 0.95, 0.95]} pos={[0, 0.48, 0]} color="#9aa0a8" />
    <Box size={[0.6, 0.05, 0.1]} pos={[0, 0.98, 0]} color="#3c4048" />
    <Sign lines={["KOTAK", "SUARA"]} pos={[0, 0.52, 0.49]} w={0.7} h={0.44} bg="#f0ead6" fg="#26262e" />
    <Box size={[0.99, 0.1, 0.99]} pos={[0, 0.93, 0]} color="#7c828a" />
  </group>
);

// ---------- TV breaking news ----------
export const TVBerita: React.FC<{ pos?: V3; rotY?: number; headline?: string }> = ({ pos = [0, 0, 0], rotY = 0, headline = "PRESIDEN MANGKAT" }) => {
  const t = useMemo(() => tex(1024, 640, (g) => {
    g.fillStyle = "#1c2a44"; g.fillRect(0, 0, 1024, 640);
    g.fillStyle = "#31456a"; g.fillRect(60, 60, 560, 380);
    g.fillStyle = "#d9a06b"; g.beginPath(); g.ellipse(340, 230, 62, 72, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#26262e"; g.beginPath(); g.roundRect(250, 320, 180, 120, 30); g.fill();
    g.fillStyle = "#8c1f28"; g.fillRect(0, 470, 1024, 90);
    g.fillStyle = "#ffffff"; g.font = "900 58px Arial"; g.textAlign = "left"; g.fillText("BREAKING NEWS", 36, 532);
    g.fillStyle = "#f2c64b"; g.fillRect(0, 560, 1024, 80);
    g.fillStyle = "#26262e"; g.font = "900 52px Arial"; g.fillText(headline, 36, 618);
    g.fillStyle = "#ffffff"; g.font = "900 44px Arial"; g.textAlign = "right"; g.fillText("LIVE", 980, 110);
  }), [headline]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[0.9, 0.75, 0.12]} pos={[0, 0.38, 0]} color="#3a3a40" />
      <mesh position={[0, 1.35, 0]} castShadow><boxGeometry args={[2.3, 1.44, 0.09]} /><meshStandardMaterial map={t} roughness={0.7} /></mesh>
      <Box size={[2.44, 1.58, 0.06]} pos={[0, 1.35, -0.045]} color="#191920" />
    </group>
  );
};

// ---------- flower board (karangan bunga duka — Indonesian standing board) ----------
export const KaranganBunga: React.FC<{ pos?: V3; rotY?: number; from?: string }> = ({ pos = [0, 0, 0], rotY = 0, from = "WARGA" }) => {
  const t = useMemo(() => tex(768, 512, (g) => {
    g.fillStyle = "#20301e"; g.fillRect(0, 0, 768, 512);
    const cols = ["#e2543e", "#f2c64b", "#e58bb1", "#f6f1e0", "#e2543e", "#f2c64b"];
    let k = 0;
    for (let x = 26; x < 768; x += 52) for (const y of [26, 486]) { g.fillStyle = cols[k++ % cols.length]; g.beginPath(); g.arc(x, y, 15, 0, Math.PI * 2); g.fill(); }
    for (let y = 26; y < 512; y += 52) for (const x of [26, 742]) { g.fillStyle = cols[k++ % cols.length]; g.beginPath(); g.arc(x, y, 15, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#f6f1e0"; g.font = "900 62px Georgia"; g.textAlign = "center";
    g.fillText("TURUT", 384, 190); g.fillText("BERDUKA CITA", 384, 262);
    g.font = "700 40px Georgia"; g.fillStyle = "#e8c45a"; g.fillText("— " + from + " —", 384, 360);
  }), [from]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <mesh position={[0, 1.25, 0]} castShadow><boxGeometry args={[2.2, 1.5, 0.07]} /><meshStandardMaterial map={t} roughness={0.95} /></mesh>
      {[-0.8, 0.8].map((x, i) => <Box key={i} size={[0.08, 1.0, 0.08]} pos={[x, 0.3, -0.15]} rot={[0.35, 0, 0]} color="#3a3a40" />)}
    </group>
  );
};

// ---------- official car (mobil dinas) ----------
export const MobilDinas: React.FC<{ pos?: V3; rotY?: number }> = ({ pos = [0, 0, 0], rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[3.9, 0.62, 1.6]} pos={[0, 0.62, 0]} color="#17181d" />
    <Box size={[2.1, 0.55, 1.45]} pos={[-0.2, 1.18, 0]} color="#1d1e24" />
    <Box size={[1.9, 0.4, 1.47]} pos={[-0.2, 1.2, 0]} color="#5d7ea6" />
    {[-1.25, 1.25].map((x, i) => (
      <group key={i}>
        {[-0.78, 0.78].map((z, j) => (
          <mesh key={j} position={[x, 0.36, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.36, 0.36, 0.14, 20]} /><meshStandardMaterial color="#101014" roughness={0.9} /></mesh>
        ))}
      </group>
    ))}
    <Box size={[0.06, 0.3, 0.02]} pos={[1.7, 1.1, 0.72]} color="#c9ccd4" />
    <Box size={[0.3, 0.17, 0.02]} pos={[1.87, 1.22, 0.72]} color="#c2262e" />
    <Box size={[0.5, 0.16, 0.04]} pos={[0, 0.62, 0.82]} color="#e8c45a" />
  </group>
);
