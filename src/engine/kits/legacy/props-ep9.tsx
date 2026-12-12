// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep9/kit9.tsx
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
import React from "react";
import * as THREE from "three";
import { Roof as ERoof, Sign as ESign } from "./base";
import { planks } from "./tex";
import { lagSway, breath } from "./motion";
// ep9 prop kit — Sunpeb 2026-12-11: "KIT SEBANYAK MUNGKIN". Every scripted
// object + rich lived-in dressing. Conventions: ground y=0, front faces +z
// (camera side), sizes in metres, animated props take t (shot-local seconds)
// and move with eased/lag motion only (no linear robot motion).
export type P9 = { p?: [number, number, number]; r?: [number, number, number]; s?: number; t?: number };
const G = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1, children }: P9 & { children: React.ReactNode }) => (
  <group position={p} rotation={r} scale={s}>{children}</group>
);
// shorthand primitives (p=pos, s=size/scale, c=colour, r=rotation)
type V3 = [number, number, number];
const Mat: React.FC<{ c?: string; tex?: THREE.Texture; opacity?: number; rough?: number }> =
  ({ c = "#ffffff", tex, opacity, rough = 0.92 }) => (
    <meshStandardMaterial color={tex ? "#ffffff" : c} map={tex} roughness={rough} metalness={0}
      transparent={opacity !== undefined} opacity={opacity ?? 1} />
  );
const Box: React.FC<{ p?: V3; s: V3; c?: string; r?: V3; tex?: THREE.Texture; opacity?: number; rough?: number }> =
  ({ p = [0, 0, 0], s, r = [0, 0, 0], ...m }) => (
    <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><Mat {...m} /></mesh>
  );
const Cyl: React.FC<{ p?: V3; r: number; h: number; c?: string; rot?: V3; opacity?: number; rough?: number }> =
  ({ p = [0, 0, 0], r, h, rot = [0, 0, 0], ...m }) => (
    <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r, r, h, 20]} /><Mat {...m} /></mesh>
  );
const Cone: React.FC<{ p?: V3; r: number; h: number; c?: string; s?: V3; r2?: V3; opacity?: number }> =
  ({ p = [0, 0, 0], r, h, s = [1, 1, 1], r2 = [0, 0, 0], ...m }) => (
    <mesh position={p} rotation={r2} scale={s} castShadow receiveShadow><coneGeometry args={[r, h, 20]} /><Mat {...m} /></mesh>
  );
const Sph: React.FC<{ p?: V3; r: number; c?: string; s?: V3; opacity?: number }> =
  ({ p = [0, 0, 0], r, s = [1, 1, 1], ...m }) => (
    <mesh position={p} scale={s} castShadow receiveShadow><sphereGeometry args={[r, 20, 14]} /><Mat {...m} /></mesh>
  );
const Tor: React.FC<{ p?: V3; r: number; tube: number; c?: string; arc?: number; r2?: V3 }> =
  ({ p = [0, 0, 0], r, tube, arc = Math.PI * 2, r2 = [0, 0, 0], ...m }) => (
    <mesh position={p} rotation={r2} castShadow receiveShadow><torusGeometry args={[r, tube, 10, 28, arc]} /><Mat {...m} /></mesh>
  );
const Roof: React.FC<{ p: V3; w: number; d: number; h: number; c?: string }> =
  ({ p, w, d, h, c = "#7a3a2e" }) => <ERoof pos={p} w={w} d={d} h={h} color={c} />;
// canvas texture helper (cached)
const texC = new Map<string, THREE.CanvasTexture>();
function ctex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  let t = texC.get(key);
  if (!t) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d")!, w, h);
    t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    texC.set(key, t);
  }
  return t;
}
const Card: React.FC<{ tex: THREE.Texture; w: number; h: number; p?: [number, number, number]; r?: [number, number, number] }> =
  ({ tex, w, h, p = [0, 0, 0], r = [0, 0, 0] }) => (
    <mesh position={p} rotation={r} renderOrder={5}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.02} toneMapped={false} side={THREE.DoubleSide} />
    </mesh>
  );

// ---------- 1. BukuArisan — notebook w/ handwritten member lines ----------
export const BukuArisan: React.FC<P9 & { open?: boolean }> = (props) => {
  const tex = ctex("buku-arisan", 512, 640, (g, w, h) => {
    g.fillStyle = "#f6efdc"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#14555a"; g.fillRect(0, 0, w, 86);
    g.fillStyle = "#fff"; g.font = "bold 44px sans-serif"; g.textAlign = "center";
    g.fillText("BUKU ARISAN", w / 2, 58);
    g.fillStyle = "#333"; g.font = "30px sans-serif"; g.textAlign = "left";
    const names = ["Bu Sari .... 500rb ✓", "Bu Wati ... 500rb ✓", "Bu Ani ..... 500rb ✓", "Bu Tini .... 500rb ✓",
      "Bu Rina .... 500rb ✓", "Bu Dewi ... 500rb ✓", "Bu Maya ... 500rb ✓", "Bu Lilis .... 500rb ✓", "Bu Nia ..... 500rb ✓", "Bu Yuni .... 500rb ✓"];
    names.forEach((n, i) => { g.fillText(n, 44, 150 + i * 46); g.strokeStyle = "#cbb"; g.beginPath(); g.moveTo(36, 162 + i * 46); g.lineTo(w - 36, 162 + i * 46); g.stroke(); });
    g.fillStyle = "#a02c2c"; g.font = "bold 34px sans-serif";
    g.fillText("TOTAL: Rp5.000.000", 44, 150 + names.length * 46 + 16);
  });
  return (<G {...props}>
    <Box p={[0, 0.012, 0]} s={[0.34, 0.024, 0.44]} c="#7a2e3a" />
    <Card tex={tex} w={0.32} h={0.42} p={[0, 0.026, 0]} r={[-Math.PI / 2, 0, 0]} />
    <Cyl p={[0.13, 0.035, 0.1]} r={0.008} h={0.16} c="#1c3a8a" rot={[Math.PI / 2, 0, 0.5]} />
  </G>);
};
// ---------- 2. AmplopUang — white envelope, cash peeking ----------
export const AmplopUang: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.01, 0]} s={[0.3, 0.02, 0.16]} c="#f2ead8" />
    <Box p={[0, 0.022, -0.01]} s={[0.26, 0.012, 0.05]} c="#7fae7a" />
    <Box p={[-0.02, 0.03, -0.02]} s={[0.2, 0.01, 0.045]} c="#a8c8a0" r={[0, 0.15, 0]} />
  </G>
);
// ---------- 3. CashStack — bundle of banknotes w/ band ----------
export const CashStack: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.025, 0]} s={[0.16, 0.05, 0.075]} c="#8fb88a" />
    <Box p={[0, 0.051, 0]} s={[0.155, 0.004, 0.07]} c="#b8d4ae" />
    <Box p={[0, 0.026, 0]} s={[0.05, 0.054, 0.078]} c="#c9a227" />
  </G>
);
// ---------- 4. Tikar — woven mat w/ check pattern ----------
export const Tikar: React.FC<P9 & { w?: number; d?: number }> = ({ w = 2.6, d = 1.8, ...props }) => {
  const tex = ctex("tikar", 512, 384, (g, W, H) => {
    const cols = ["#c96a3a", "#e8d9b0", "#3a6e5a", "#e8d9b0"];
    const cw = W / 12, ch = H / 9;
    for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) { g.fillStyle = cols[(i + j) % 4]; g.fillRect(i * cw, j * ch, cw, ch); }
    g.strokeStyle = "rgba(0,0,0,.18)"; for (let i = 0; i <= 12; i++) { g.beginPath(); g.moveTo(i * cw, 0); g.lineTo(i * cw, H); g.stroke(); }
  });
  return (<G {...props}><mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[w, d]} /><meshStandardMaterial map={tex} roughness={0.95} /></mesh></G>);
};
// ---------- 5. ToplesKue — glass jar w/ cookies + coloured lid ----------
export const ToplesKue: React.FC<P9 & { lid?: string; fill?: string }> = ({ lid = "#c2264a", fill = "#d9a45a", ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.09, 0]} r={0.075} h={0.18} c={fill} />
    <Cyl p={[0, 0.1, 0]} r={0.082} h={0.2} c="#dfe8e4" opacity={0.35} />
    <Cyl p={[0, 0.215, 0]} r={0.085} h={0.035} c={lid} />
    <Sph p={[0, 0.245, 0]} r={0.022} c={lid} />
  </G>
);
// ---------- 6. GelasTeh — tea glass on saucer ----------
export const GelasTeh: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.008, 0]} r={0.055} h={0.014} c="#f2ead8" />
    <Cyl p={[0, 0.055, 0]} r={0.038} h={0.09} c="#dfe8e4" opacity={0.4} />
    <Cyl p={[0, 0.048, 0]} r={0.034} h={0.07} c="#8a4a1c" opacity={0.9} />
  </G>
);
// ---------- 7. KipasTangan — folding hand fan (animated flutter) ----------
export const KipasTangan: React.FC<P9> = ({ t = 0, ...props }) => {
  const a = Math.sin(t * 7) * 0.35 + Math.sin(t * 11.3) * 0.12;
  return (<G {...props}><group rotation={[0, 0, a]}>
    <Cone p={[0, 0.11, 0]} r={0.13} h={0.22} c="#e8b7c4" s={[1, 1, 0.12]} />
    <Cyl p={[0, 0.01, 0]} r={0.012} h={0.07} c="#8a5a34" />
  </group></G>);
};
// ---------- 8. TasIbu — handbag w/ handle ----------
export const TasIbu: React.FC<P9 & { c?: string }> = ({ c = "#a02c5e", ...props }) => (
  <G {...props}>
    <Box p={[0, 0.13, 0]} s={[0.3, 0.26, 0.11]} c={c} />
    <Box p={[0, 0.27, 0]} s={[0.3, 0.03, 0.115]} c="#2e2a26" />
    <Tor p={[0, 0.36, 0]} r={0.1} tube={0.014} c="#2e2a26" arc={Math.PI} />
    <Box p={[0, 0.14, 0.058]} s={[0.07, 0.05, 0.01]} c="#c9a227" />
  </G>
);
// ---------- 9. KulkasBaru — THE fridge: sticker, price tag, shine ----------
export const KulkasBaru: React.FC<P9> = (props) => {
  const sticker = ctex("kulkas-sticker", 256, 340, (g, w, h) => {
    g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#1c7a3a"; g.fillRect(0, 0, w, 70);
    g.fillStyle = "#fff"; g.font = "bold 34px sans-serif"; g.textAlign = "center"; g.fillText("HEMAT ENERGI", w / 2, 46);
    for (let i = 0; i < 5; i++) { g.fillStyle = i < 4 ? "#e8b81c" : "#ccc"; g.beginPath(); g.arc(38 + i * 46, 120, 18, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#333"; g.font = "26px sans-serif";
    g.fillText("2 PINTU • 220L", w / 2, 190); g.fillText("GARANSI 10 TAHUN", w / 2, 232);
    g.fillStyle = "#c2262c"; g.font = "bold 44px sans-serif"; g.fillText("BARU!", w / 2, 300);
  });
  const tag = ctex("kulkas-tag", 256, 150, (g, w, h) => {
    g.fillStyle = "#fff6d8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c2262c"; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = "#c2262c"; g.font = "bold 52px sans-serif"; g.textAlign = "center"; g.fillText("Rp3,2 JT", w / 2, 68);
    g.fillStyle = "#333"; g.font = "28px sans-serif"; g.fillText("LUNAS ✓", w / 2, 118);
  });
  return (<G {...props}>
    <Box p={[0, 0.85, 0]} s={[0.72, 1.7, 0.66]} c="#c8ccd2" rough={0.35} />
    <Box p={[0, 1.28, 0.335]} s={[0.68, 0.012, 0.01]} c="#8a8f96" />
    <Box p={[0.3, 1.05, 0.35]} s={[0.035, 0.5, 0.03]} c="#6a6f76" />
    <Box p={[0.3, 1.45, 0.35]} s={[0.035, 0.24, 0.03]} c="#6a6f76" />
    <Card tex={sticker} w={0.26} h={0.35} p={[-0.15, 1.38, 0.337]} />
    <Card tex={tag} w={0.3} h={0.175} p={[0.1, 0.72, 0.337]} r={[0, 0, -0.06]} />
    <Box p={[-0.2, 0.02, 0.2]} s={[0.1, 0.04, 0.1]} c="#3a3f4a" /><Box p={[0.2, 0.02, 0.2]} s={[0.1, 0.04, 0.1]} c="#3a3f4a" />
  </G>);
};
// ---------- 10. EtalaseWarung — glass display case w/ gorengan trays ----------
export const EtalaseWarung: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.45, 0]} s={[1.5, 0.9, 0.6]} c="#8a5a34" tex={planks("#9a6a3e")} />
    <Box p={[0, 1.15, 0]} s={[1.5, 0.55, 0.55]} c="#dfe8e4" opacity={0.28} />
    <Box p={[0, 1.45, 0]} s={[1.56, 0.06, 0.62]} c="#6e4a26" />
    {[-0.48, 0, 0.48].map((x, i) => (
      <group key={i} position={[x, 0.93, 0]}>
        <Box p={[0, 0.02, 0]} s={[0.42, 0.04, 0.44]} c="#c8ccd2" />
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <Sph key={j} p={[-0.13 + (j % 3) * 0.13, 0.07, -0.1 + Math.floor(j / 3) * 0.2]} r={0.055}
            c={["#d98a2e", "#c96a1e", "#e8a83e"][j % 3]} s={[1.15, 0.62, 0.9]} />
        ))}
      </group>
    ))}
    <Box p={[0, 1.18, 0]} s={[1.44, 0.03, 0.5]} c="#a87a4a" />
    {[-0.55, -0.2, 0.15, 0.5].map((x, i) => (
      <ToplesKue key={i} p={[x, 1.2, 0]} s={0.8} lid={["#c2264a", "#2e5aa8", "#3f7a3a", "#e86a17"][i]} />
    ))}
  </G>
);
// ---------- 11. BangkuPlastik / KursiPlastik ----------
export const BangkuPlastik: React.FC<P9 & { c?: string }> = ({ c = "#2e6ea8", ...props }) => (
  <G {...props}>
    <Box p={[0, 0.42, 0]} s={[0.34, 0.04, 0.32]} c={c} />
    {[[-0.13, -0.12], [0.13, -0.12], [-0.13, 0.12], [0.13, 0.12]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.2, z]} s={[0.045, 0.42, 0.045]} c={c} r={[z > 0 ? 0.06 : -0.06, 0, x > 0 ? -0.06 : 0.06]} />
    ))}
  </G>
);
export const KursiPlastik: React.FC<P9 & { c?: string }> = ({ c = "#3a8a4a", ...props }) => (
  <G {...props}>
    <BangkuPlastik c={c} />
    <Box p={[0, 0.72, -0.16]} s={[0.34, 0.5, 0.035]} c={c} r={[-0.1, 0, 0]} />
    <Box p={[0, 0.72, -0.145]} s={[0.26, 0.34, 0.02]} c="#00000022" />
  </G>
);
// ---------- 12. MotorParkir — parked motorbike (side profile, +x front) ----------
export const MotorParkir: React.FC<P9 & { c?: string }> = ({ c = "#2e4a7a", ...props }) => (
  <G {...props}>
    <Tor p={[-0.52, 0.3, 0]} r={0.29} tube={0.055} c="#22242a" />
    <Tor p={[0.55, 0.3, 0]} r={0.29} tube={0.055} c="#22242a" />
    <Cyl p={[-0.52, 0.3, 0]} r={0.09} h={0.07} c="#8a8f96" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.55, 0.3, 0]} r={0.09} h={0.07} c="#8a8f96" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[-0.05, 0.52, 0]} s={[0.85, 0.16, 0.24]} c={c} r={[0, 0, 0.06]} />
    <Box p={[-0.28, 0.68, 0]} s={[0.55, 0.09, 0.26]} c="#22242a" r={[0, 0, 0.05]} />
    <Box p={[0.38, 0.62, 0]} s={[0.3, 0.34, 0.2]} c={c} r={[0, 0, -0.25]} />
    <Cyl p={[0.5, 0.92, 0]} r={0.025} h={0.34} c="#3a3f4a" rot={[0, 0, -0.3]} />
    <Cyl p={[0.58, 1.06, 0]} r={0.02} h={0.44} c="#22242a" rot={[Math.PI / 2, 0, 0]} />
    <Sph p={[0.56, 0.82, 0]} r={0.07} c="#f2e3a0" s={[0.7, 1, 1]} />
    <Box p={[0.05, 0.3, 0]} s={[0.4, 0.24, 0.26]} c="#4a4f56" />
    <Cyl p={[-0.35, 0.22, 0.1]} r={0.035} h={0.5} c="#a8adb4" rot={[0, 0, Math.PI / 2 - 0.12]} />
    <Box p={[-0.72, 0.55, 0]} s={[0.04, 0.12, 0.18]} c="#c2262c" />
    <Box p={[0.62, 0.42, 0]} s={[0.03, 0.14, 0.2]} c="#f2f2f2" />
  </G>
);
// ---------- 13. Jemuran — clothesline w/ swaying laundry ----------
export const Jemuran: React.FC<P9 & { w?: number }> = ({ w = 2.6, t = 0, ...props }) => {
  const items: [number, number, number, string][] = [
    [-1.05, 0.5, 0.62, "#e86a17"], [-0.55, 0.42, 0.5, "#5a8ac9"], [-0.1, 0.55, 0.7, "#efe0c0"],
    [0.38, 0.4, 0.48, "#a02c5e"], [0.8, 0.48, 0.6, "#3f7a3a"], [1.15, 0.36, 0.44, "#e8b7c4"],
  ];
  return (<G {...props}>
    <Cyl p={[-w / 2, 0.95, 0]} r={0.03} h={1.9} c="#8a5a34" />
    <Cyl p={[w / 2, 0.95, 0]} r={0.03} h={1.9} c="#8a5a34" />
    <Cyl p={[0, 1.82, 0]} r={0.008} h={w} c="#5a5a5a" rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[0, 1.62, 0]} r={0.008} h={w} c="#5a5a5a" rot={[0, 0, Math.PI / 2]} />
    {items.map(([x, iw, ih, c], i) => {
      const sway = lagSway(t, 1.1 + i * 0.17, i * 1.3) * 0.09;
      return (<group key={i} position={[x * (w / 2.6), 1.82, 0]} rotation={[sway, 0, sway * 0.4]}>
        <Box p={[0, -ih / 2, 0]} s={[iw, ih, 0.02]} c={c} />
        <Box p={[-iw / 2 + 0.04, 0.02, 0]} s={[0.03, 0.07, 0.03]} c="#e8c45a" />
        <Box p={[iw / 2 - 0.04, 0.02, 0]} s={[0.03, 0.07, 0.03]} c="#e8c45a" />
      </group>);
    })}
  </G>);
};
// ---------- 14. PotBunga — flower pot w/ plant ----------
export const PotBunga: React.FC<P9 & { flower?: string }> = ({ flower = "#c2264a", ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.14, 0]} r={0.17} h={0.28} c="#b45a32" />
    <Cyl p={[0, 0.3, 0]} r={0.19} h={0.06} c="#9a4a28" />
    <Sph p={[0, 0.52, 0]} r={0.24} c="#3f7a3a" s={[1, 0.85, 1]} />
    <Sph p={[0.14, 0.62, 0.08]} r={0.15} c="#4a8a42" />
    <Sph p={[-0.15, 0.6, -0.06]} r={0.14} c="#35703a" />
    {[[0.16, 0.66, 0.14], [-0.1, 0.72, 0.1], [0.02, 0.6, 0.2], [-0.2, 0.55, 0.08], [0.2, 0.5, -0.05]].map(([x, y, z], i) => (
      <Sph key={i} p={[x, y, z]} r={0.045} c={flower} />
    ))}
  </G>
);
// ---------- 15. KwitansiRS — hospital receipt, CLOSE-UP READABLE ----------
export const KwitansiRS: React.FC<P9> = (props) => {
  const tex = ctex("kwitansi-rs", 640, 880, (g, w, h) => {
    g.fillStyle = "#fdfdf8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#14555a"; g.fillRect(0, 0, w, 118);
    g.fillStyle = "#fff"; g.textAlign = "center";
    g.font = "bold 46px sans-serif"; g.fillText("RUMAH SAKIT SEHAT", w / 2, 56);
    g.font = "28px sans-serif"; g.fillText("Jl. Merdeka No. 10 • IGD 24 JAM", w / 2, 96);
    g.fillStyle = "#222"; g.textAlign = "left"; g.font = "32px sans-serif";
    g.fillText("KWITANSI PEMBAYARAN", 48, 178);
    g.font = "29px sans-serif";
    const rows: [string, string][] = [
      ["Pasien", "Anak Bu Wati"], ["Tindakan", "Operasi + IGD"], ["Deposit awal", "Rp5.000.000"],
      ["Dibayar oleh", "Bu RT (tetangga)"], ["Tanggal", "Minggu lalu"],
    ];
    rows.forEach(([k, v], i) => {
      g.fillStyle = "#555"; g.fillText(k, 48, 238 + i * 58);
      g.fillStyle = "#111"; g.font = i === 2 ? "bold 36px sans-serif" : "29px sans-serif";
      g.fillText(": " + v, 250, 238 + i * 58); g.font = "29px sans-serif";
      g.strokeStyle = "#ddd"; g.beginPath(); g.moveTo(48, 254 + i * 58); g.lineTo(w - 48, 254 + i * 58); g.stroke();
    });
    g.fillStyle = "#a02c2c"; g.font = "bold 44px sans-serif";
    g.fillText("LUNAS — DEPOSIT", 48, 580);
    // stamp
    g.save(); g.translate(w - 190, h - 210); g.rotate(-0.18);
    g.strokeStyle = "#2e5aa8"; g.lineWidth = 2.5; g.strokeRect(-150, -70, 300, 140);
    g.fillStyle = "#2e5aa8"; g.textAlign = "center"; g.font = "bold 40px sans-serif";
    g.fillText("RS SEHAT", 0, -8); g.font = "30px sans-serif"; g.fillText("LUNAS ✓", 0, 38); g.restore();
    g.fillStyle = "#333"; g.textAlign = "left"; g.font = "28px sans-serif";
    g.fillText("Terima kasih.", 48, h - 60);
  });
  return (<G {...props}>
    <Box p={[0, 0.008, -0.004]} s={[0.46, 0.016, 0.64]} c="#e8e4d8" />
    <Card tex={tex} w={0.44} h={0.605} p={[0, 0.018, 0]} r={[-Math.PI / 2, 0, 0]} />
  </G>);
};
// ---------- 16. AmplopCoklat — brown document envelope ----------
export const AmplopCoklat: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.012, 0]} s={[0.34, 0.024, 0.46]} c="#b48a52" />
    <Box p={[0, 0.026, -0.16]} s={[0.34, 0.006, 0.12]} c="#a37a42" />
    <Cyl p={[0, 0.032, -0.1]} r={0.02} h={0.008} c="#c2262c" />
  </G>
);
// ---------- 17. HP — smartphone w/ glowing screen ----------
export const HP: React.FC<P9 & { t?: number }> = ({ t = 0, ...props }) => {
  const glow = 0.75 + breath(t, 0.8) * 0.25;
  return (<G {...props}>
    <Box p={[0, 0.008, 0]} s={[0.085, 0.016, 0.17]} c="#1c1e24" />
    <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.075, 0.155]} />
      <meshBasicMaterial color={new THREE.Color(0.45 * glow, 0.75 * glow, 0.95 * glow)} toneMapped={false} />
    </mesh>
  </G>);
};
// ---------- 18. Sapu — broom leaning ----------
export const Sapu: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.62, 0]} r={0.016} h={1.05} c="#a87a4a" rot={[0, 0, 0.18]} />
    <Cone p={[-0.1, 0.14, 0]} r={0.11} h={0.34} c="#d9b45a" s={[1, 1, 0.55]} r2={[0, 0, 0.18]} />
    <Cyl p={[-0.065, 0.3, 0]} r={0.035} h={0.05} c="#c2262c" rot={[0, 0, 0.18]} />
  </G>
);
// ---------- 19. Ember — bucket w/ water + dipper ----------
export const Ember: React.FC<P9 & { c?: string }> = ({ c = "#2e6ea8", ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.17, 0]} r={0.19} h={0.34} c={c} />
    <Cyl p={[0, 0.31, 0]} r={0.175} h={0.02} c="#7ab8d9" opacity={0.85} />
    <Tor p={[0, 0.36, 0]} r={0.18} tube={0.012} c="#3a3f4a" arc={Math.PI} />
    <Cyl p={[0.12, 0.36, 0.06]} r={0.055} h={0.07} c="#e86a17" />
  </G>
);
// ---------- 20. Pagar — front fence run w/ gate gap handled by placement ----------
export const Pagar: React.FC<P9 & { w?: number; c?: string }> = ({ w = 3, c = "#3a5a4a", ...props }) => {
  const n = Math.max(2, Math.round(w / 0.28));
  return (<G {...props}>
    <Box p={[0, 0.62, 0]} s={[w, 0.05, 0.04]} c={c} />
    <Box p={[0, 0.18, 0]} s={[w, 0.05, 0.04]} c={c} />
    {Array.from({ length: n + 1 }, (_, i) => (
      <group key={i} position={[-w / 2 + (i * w) / n, 0, 0]}>
        <Box p={[0, 0.4, 0]} s={[0.045, 0.8, 0.045]} c={c} />
        <Cone p={[0, 0.85, 0]} r={0.045} h={0.1} c={c} />
      </group>
    ))}
    <Box p={[-w / 2, 0.45, 0]} s={[0.12, 0.9, 0.12]} c="#c9bda6" />
    <Box p={[w / 2, 0.45, 0]} s={[0.12, 0.9, 0.12]} c="#c9bda6" />
    <Sph p={[-w / 2, 0.96, 0]} r={0.085} c="#b45a32" />
    <Sph p={[w / 2, 0.96, 0]} r={0.085} c="#b45a32" />
  </G>);
};
// ---------- 21. PosRonda — guard post w/ bench + sign ----------
export const PosRonda: React.FC<P9> = (props) => (
  <G {...props}>
    {[[-0.8, -0.6], [0.8, -0.6], [-0.8, 0.6], [0.8, 0.6]].map(([x, z], i) => (
      <Box key={i} p={[x, 1.1, z]} s={[0.09, 2.2, 0.09]} c="#6e4a26" />
    ))}
    <Box p={[0, 0.55, -0.55]} s={[1.7, 0.08, 0.4]} c="#8a5a34" tex={planks("#9a6a3e")} />
    <Box p={[0, 0.3, 0.45]} s={[1.7, 0.07, 0.35]} c="#8a5a34" />
    <Roof p={[0, 2.2, 0]} w={2.2} d={1.9} h={0.55} c="#7a3a2e" />
    <ESign ink={0.3} lines={["POS RONDA"]} pos={[0, 1.95, 0.68]} w={1.3} h={0.32} bg="#14555a" fg="#ffffff" />
    <Cyl p={[0.55, 0.72, -0.55]} r={0.05} h={0.22} c="#2e6ea8" />
  </G>
);
// ---------- 22. PapanPengumuman — RT notice board ----------
export const PapanPengumuman: React.FC<P9> = (props) => {
  const tex = ctex("papan-rt", 640, 480, (g, w, h) => {
    g.fillStyle = "#f6efdc"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#14555a"; g.fillRect(0, 0, w, 78);
    g.fillStyle = "#fff"; g.font = "bold 42px sans-serif"; g.textAlign = "center";
    g.fillText("PENGUMUMAN RT 05", w / 2, 54);
    g.fillStyle = "#222"; g.textAlign = "left"; g.font = "34px sans-serif";
    ["• Arisan ibu-ibu: Minggu, 15.00", "• Kerja bakti: Sabtu pagi", "• Ronda malam: bergiliran", "• Iuran sampah: Rp10rb/bln"].forEach((s, i) => g.fillText(s, 44, 150 + i * 64));
    g.fillStyle = "#a02c2c"; g.font = "bold 36px sans-serif";
    g.fillText("JAGA KERUKUNAN!", 44, 430);
  });
  return (<G {...props}>
    <Box p={[-0.55, 0.75, -0.03]} s={[0.08, 1.5, 0.08]} c="#6e4a26" />
    <Box p={[0.55, 0.75, -0.03]} s={[0.08, 1.5, 0.08]} c="#6e4a26" />
    <Box p={[0, 1.35, 0]} s={[1.36, 1.02, 0.05]} c="#8a5a34" />
    <Card tex={tex} w={1.26} h={0.94} p={[0, 1.35, 0.032]} />
    <Roof p={[0, 1.9, 0]} w={1.6} d={0.5} h={0.22} c="#7a3a2e" />
  </G>
  );
};
// ---------- 23. SpandukArisan — banner between poles, gentle wave ----------
export const SpandukArisan: React.FC<P9 & { w?: number }> = ({ w = 3.4, t = 0, ...props }) => {
  const tex = ctex("spanduk-arisan", 1024, 200, (g, W, H) => {
    g.fillStyle = "#c2264a"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fff"; g.font = "bold 84px sans-serif"; g.textAlign = "center";
    g.fillText("ARISAN IBU-IBU RT 05", W / 2, 128);
    g.fillStyle = "#f2e3a0"; g.font = "40px sans-serif";
    g.fillText("★ rukun • kompak • heboh ★", W / 2, 178);
  });
  const wave = lagSway(t, 0.7, 0) * 0.02;
  return (<G {...props}>
    <Cyl p={[-w / 2, 1.3, 0]} r={0.035} h={2.6} c="#8a5a34" />
    <Cyl p={[w / 2, 1.3, 0]} r={0.035} h={2.6} c="#8a5a34" />
    <group position={[0, 2.25, 0]} rotation={[wave, 0, wave * 0.5]}>
      <Card tex={tex} w={w} h={w * 0.195} />
    </group>
  </G>);
};
// ---------- 24. Termos — flask ----------
export const Termos: React.FC<P9 & { c?: string }> = ({ c = "#c2262c", ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.16, 0]} r={0.075} h={0.32} c={c} />
    <Cyl p={[0, 0.35, 0]} r={0.06} h={0.07} c="#f2ead8" />
    <Tor p={[0.085, 0.22, 0]} r={0.06} tube={0.012} c="#3a3f4a" arc={Math.PI} r2={[0, 0, -Math.PI / 2]} />
  </G>
);
// ---------- 25. PiringSendok — plate + spoon (+ gorengan) ----------
export const PiringSendok: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.015, 0]} r={0.11} h={0.03} c="#f2ead8" />
    <Sph p={[-0.03, 0.045, 0]} r={0.045} c="#d98a2e" s={[1.15, 0.6, 0.9]} />
    <Sph p={[0.035, 0.045, 0.03]} r={0.04} c="#c96a1e" s={[1.1, 0.6, 0.9]} />
    <Cyl p={[0.13, 0.02, 0.05]} r={0.008} h={0.13} c="#a8adb4" rot={[Math.PI / 2, 0, 0.4]} />
    <Sph p={[0.16, 0.02, 0.1]} r={0.022} c="#a8adb4" s={[1, 0.35, 1.4]} />
  </G>
);
// ---------- 26. JamDinding — wall clock, hands move with t ----------
export const JamDinding: React.FC<P9> = ({ t = 0, ...props }) => {
  const tex = ctex("jam", 320, 320, (g, w, h) => {
    g.fillStyle = "#fdfdf8"; g.beginPath(); g.arc(160, 160, 152, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#222"; g.font = "bold 44px sans-serif"; g.textAlign = "center";
    g.fillText("12", 160, 62); g.fillText("6", 160, 292); g.fillText("3", 272, 176); g.fillText("9", 48, 176);
  });
  const min = -t * 0.5, hr = -2.6 - t * 0.04;
  return (<G {...props}>
    <Cyl p={[0, 0, -0.02]} r={0.21} h={0.045} c="#7a2e3a" rot={[Math.PI / 2, 0, 0]} />
    <Card tex={tex} w={0.38} h={0.38} p={[0, 0, 0.006]} />
    <group position={[0, 0, 0.014]} rotation={[0, 0, hr]}><Box p={[0, 0.055, 0]} s={[0.02, 0.13, 0.006]} c="#222" /></group>
    <group position={[0, 0, 0.016]} rotation={[0, 0, min]}><Box p={[0, 0.08, 0]} s={[0.013, 0.18, 0.006]} c="#222" /></group>
    <Sph p={[0, 0, 0.018]} r={0.016} c="#c2262c" />
  </G>);
};
// ---------- 27. Kalender — wall calendar ----------
export const Kalender: React.FC<P9> = (props) => {
  const tex = ctex("kalender", 384, 512, (g, w, h) => {
    g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#c2262c"; g.fillRect(0, 0, w, 92);
    g.fillStyle = "#fff"; g.font = "bold 52px sans-serif"; g.textAlign = "center"; g.fillText("DESEMBER", w / 2, 64);
    g.font = "34px sans-serif";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
      const d = r * 7 + c + 1; if (d > 31) continue;
      g.fillStyle = c === 0 ? "#c2262c" : "#333";
      g.fillText(String(d), 36 + c * 52, 160 + r * 62);
      if (d === 14) { g.strokeStyle = "#c2262c"; g.lineWidth = 2.5; g.beginPath(); g.arc(36 + c * 52, 148 + r * 62, 26, 0, Math.PI * 2); g.stroke(); }
    }
    g.fillStyle = "#14555a"; g.font = "bold 30px sans-serif"; g.fillText("ARISAN → tgl 14", w / 2, h - 30);
  });
  return (<G {...props}><Card tex={tex} w={0.34} h={0.45} /></G>);
};
// ---------- 28. FotoKeluarga — framed family photo ----------
export const FotoKeluarga: React.FC<P9> = (props) => {
  const tex = ctex("foto-keluarga", 480, 360, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h); grad.addColorStop(0, "#a8c8e8"); grad.addColorStop(1, "#e8d9b0");
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    const person = (x: number, y: number, s: number, skin: string, shirt: string, hijab?: string) => {
      g.fillStyle = shirt; g.beginPath(); g.ellipse(x, y + 78 * s, 44 * s, 52 * s, 0, 0, Math.PI * 2); g.fill();
      if (hijab) { g.fillStyle = hijab; g.beginPath(); g.arc(x, y, 42 * s, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = skin; g.beginPath(); g.arc(x, y + 4 * s, 32 * s, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#222"; g.beginPath(); g.arc(x - 11 * s, y, 4 * s, 0, Math.PI * 2); g.arc(x + 11 * s, y, 4 * s, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#222"; g.lineWidth = 3 * s; g.beginPath(); g.arc(x, y + 10 * s, 13 * s, 0.2, Math.PI - 0.2); g.stroke();
    };
    person(120, 150, 1.05, "#c98a5a", "#14555a", "#14555a");
    person(245, 140, 1.1, "#a06a3c", "#4a5d6e");
    person(360, 185, 0.8, "#d99e6b", "#e86a17");
    g.fillStyle = "#fff"; g.font = "bold 30px sans-serif"; g.textAlign = "center";
    g.fillText("Keluarga Bu RT", w / 2, h - 24);
  });
  return (<G {...props}>
    <Box p={[0, 0, -0.015]} s={[0.56, 0.44, 0.03]} c="#6e4a26" />
    <Card tex={tex} w={0.5} h={0.375} p={[0, 0, 0.002]} />
  </G>);
};
// ---------- 29. LampuTeras — porch lamp (warm glow, subtle flicker) ----------
export const LampuTeras: React.FC<P9 & { on?: boolean }> = ({ t = 0, on = true, ...props }) => {
  const flick = on ? 0.92 + Math.sin(t * 23) * 0.03 + Math.sin(t * 7.7) * 0.05 : 0;
  return (<G {...props}>
    <Cyl p={[0, 0.16, 0]} r={0.012} h={0.32} c="#3a3f4a" />
    <Cone p={[0, 0.02, 0]} r={0.13} h={0.12} c="#14555a" />
    <Sph p={[0, -0.05, 0]} r={0.055} c={on ? "#ffe9a8" : "#d8d8d0"} />
    {on && <pointLight position={[0, -0.08, 0.15]} intensity={6 * flick} distance={6} color="#ffd98a" />}
  </G>);
};
// ---------- 30. GerobakSayur — vegetable cart ----------
export const GerobakSayur: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.85, 0]} s={[1.5, 0.12, 0.8]} c="#8a5a34" tex={planks("#9a6a3e")} />
    <Box p={[0, 0.55, 0]} s={[1.4, 0.5, 0.7]} c="#6e4a26" />
    <Tor p={[-0.45, 0.34, 0.42]} r={0.33} tube={0.035} c="#3a3f4a" />
    <Tor p={[0.45, 0.34, 0.42]} r={0.33} tube={0.035} c="#3a3f4a" />
    <Cyl p={[0.95, 0.55, 0]} r={0.025} h={0.7} c="#6e4a26" rot={[0, 0, 0.9]} />
    {[[-0.55, "#3f7a3a"], [-0.18, "#e86a17"], [0.18, "#c2262c"], [0.55, "#7fc4a8"]].map(([x, c], i) => (
      <group key={i} position={[x as number, 0.91, 0]}>
        <Cyl p={[0, 0.09, 0]} r={0.17} h={0.18} c="#b48a52" />
        <Sph p={[0, 0.22, 0]} r={0.15} c={c as string} s={[1, 0.7, 1]} />
        <Sph p={[0.08, 0.28, 0.05]} r={0.09} c={c as string} />
      </group>
    ))}
    <Box p={[0, 1.62, -0.3]} s={[1.6, 0.05, 0.05]} c="#6e4a26" />
    <Cyl p={[-0.75, 1.25, -0.3]} r={0.025} h={0.8} c="#6e4a26" />
    <Cyl p={[0.75, 1.25, -0.3]} r={0.025} h={0.8} c="#6e4a26" />
    <Box p={[0, 1.68, 0]} s={[1.7, 0.03, 0.95]} c="#3a6e5a" r={[0.1, 0, 0]} />
  </G>
);
// ---------- 31. Sepeda — bicycle ----------
export const Sepeda: React.FC<P9 & { c?: string }> = ({ c = "#a83a32", ...props }) => (
  <G {...props}>
    <Tor p={[-0.42, 0.34, 0]} r={0.33} tube={0.025} c="#22242a" />
    <Tor p={[0.42, 0.34, 0]} r={0.33} tube={0.025} c="#22242a" />
    <Cyl p={[0, 0.62, 0]} r={0.022} h={0.78} c={c} rot={[0, 0, Math.PI / 2 - 0.12]} />
    <Cyl p={[-0.2, 0.5, 0]} r={0.022} h={0.55} c={c} rot={[0, 0, 0.7]} />
    <Cyl p={[0.24, 0.52, 0]} r={0.022} h={0.6} c={c} rot={[0, 0, -0.55]} />
    <Box p={[-0.34, 0.82, 0]} s={[0.24, 0.05, 0.14]} c="#4a3220" />
    <Cyl p={[0.4, 0.88, 0]} r={0.018} h={0.42} c="#3a3f4a" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0.52, 0.72, 0]} s={[0.2, 0.18, 0.26]} c="#b48a52" />
    <Sph p={[0.52, 0.84, 0]} r={0.09} c="#3f7a3a" s={[1, 0.6, 1.2]} />
  </G>
);
// ---------- 32. Galon — water gallon on dispenser stand ----------
export const Galon: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.3, 0]} s={[0.34, 0.6, 0.34]} c="#e8e4da" />
    <Box p={[0, 0.42, 0.175]} s={[0.2, 0.16, 0.01]} c="#3a3f4a" />
    <Cyl p={[-0.06, 0.42, 0.19]} r={0.02} h={0.05} c="#c2262c" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.06, 0.42, 0.19]} r={0.02} h={0.05} c="#2e6ea8" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0.82, 0]} r={0.145} h={0.42} c="#7ab8d9" opacity={0.75} />
    <Cyl p={[0, 1.06, 0]} r={0.05} h={0.08} c="#2e6ea8" />
  </G>
);
// ---------- 33. KomporWajan — stove + wok w/ animated flame ----------
export const KomporWajan: React.FC<P9> = ({ t = 0, ...props }) => {
  const fl = 0.8 + Math.sin(t * 13) * 0.15 + Math.sin(t * 29) * 0.08;
  return (<G {...props}>
    <Box p={[0, 0.14, 0]} s={[0.42, 0.28, 0.36]} c="#4a7a8a" />
    <Cyl p={[0, 0.3, 0]} r={0.11} h={0.04} c="#22242a" />
    <Cone p={[0, 0.36, 0]} r={0.085} h={0.13 * fl} c="#3a7ad9" opacity={0.85} />
    <Cone p={[0, 0.35, 0]} r={0.05} h={0.09 * fl} c="#7ab8f2" opacity={0.9} />
    <Sph p={[0, 0.46, 0]} r={0.21} c="#2e2a26" s={[1, 0.42, 1]} />
    <Sph p={[0, 0.5, 0]} r={0.18} c="#d98a2e" s={[1, 0.3, 1]} />
    <Cyl p={[0.3, 0.5, 0]} r={0.016} h={0.24} c="#22242a" rot={[0, 0, Math.PI / 2 - 0.25]} />
    <Cyl p={[0.42, 0.16, 0.1]} r={0.09} h={0.3} c="#3f7a3a" />
  </G>);
};
// ---------- 34. KipasAngin — standing fan, blades spin (eased ramp-up) ----------
export const KipasAngin: React.FC<P9> = ({ t = 0, ...props }) => {
  const spin = t * t * 2.2; // ease-in spin-up, then fast
  return (<G {...props}>
    <Cyl p={[0, 0.04, 0]} r={0.19} h={0.07} c="#5a8ac9" />
    <Cyl p={[0, 0.55, 0]} r={0.03} h={1.0} c="#4a6a9a" />
    <group position={[0, 1.18, 0]} rotation={[0, Math.sin(t * 0.55) * 0.5, 0]}>
      <Tor p={[0, 0, 0.02]} r={0.27} tube={0.018} c="#8a8f96" />
      <group position={[0, 0, 0]} rotation={[0, 0, spin]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
            <Sph p={[0, 0.15, 0]} r={0.13} c="#a8c8e8" s={[0.62, 1, 0.14]} />
          </group>
        ))}
      </group>
      <Sph p={[0, 0, 0.045]} r={0.06} c="#5a8ac9" />
    </group>
  </G>
  );
};
// ---------- 35. TVTabung — old CRT TV w/ flickering screen ----------
export const TVTabung: React.FC<P9> = ({ t = 0, ...props }) => {
  const tex = ctex("tv-screen", 320, 240, (g, w, h) => {
    g.fillStyle = "#2e4a6e"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f2e3a0"; g.beginPath(); g.arc(90, 70, 34, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#3f7a3a"; g.fillRect(0, 170, w, 70);
    g.fillStyle = "#fff"; g.font = "bold 34px sans-serif"; g.textAlign = "center";
    g.fillText("SINETRON", w / 2, 215);
  });
  const fl = 0.88 + Math.sin(t * 17) * 0.06 + Math.sin(t * 41) * 0.04;
  return (<G {...props}>
    <Box p={[0, 0.3, 0]} s={[0.62, 0.5, 0.48]} c="#3a3f4a" />
    <mesh position={[-0.04, 0.31, 0.245]}>
      <planeGeometry args={[0.46, 0.36]} />
      <meshBasicMaterial map={tex} toneMapped={false} color={new THREE.Color(fl, fl, fl)} />
    </mesh>
    <Cyl p={[0.26, 0.42, 0.24]} r={0.028} h={0.03} c="#8a8f96" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.26, 0.3, 0.24]} r={0.028} h={0.03} c="#8a8f96" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[-0.18, 0.72, -0.05]} r={0.006} h={0.55} c="#a8adb4" rot={[0, 0, 0.5]} />
    <Cyl p={[0.18, 0.72, -0.05]} r={0.006} h={0.55} c="#a8adb4" rot={[0, 0, -0.5]} />
  </G>
  );
};
// ---------- 36. MejaKayu — wooden table ----------
export const MejaKayu: React.FC<P9 & { w?: number; d?: number; h?: number }> = ({ w = 1.2, d = 0.7, h = 0.62, ...props }) => (
  <G {...props}>
    <Box p={[0, h, 0]} s={[w, 0.05, d]} c="#9a6a3e" tex={planks("#a87a4a")} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => (
      <Box key={i} p={[(sx * (w / 2 - 0.07)), h / 2, (sz * (d / 2 - 0.07))]} s={[0.06, h, 0.06]} c="#6e4a26" />
    ))}
  </G>
);
// ---------- 37. KeranjangBelanja — shopping basket w/ groceries ----------
export const KeranjangBelanja: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.16, 0]} r={0.21} h={0.32} c="#b48a52" />
    <Tor p={[0, 0.34, 0]} r={0.2} tube={0.014} c="#8a5a34" arc={Math.PI} />
    <Sph p={[-0.08, 0.36, 0]} r={0.1} c="#3f7a3a" s={[1, 0.75, 1]} />
    <Sph p={[0.09, 0.37, 0.05]} r={0.085} c="#e86a17" />
    <Cyl p={[0.02, 0.42, -0.08]} r={0.035} h={0.2} c="#c2262c" rot={[0, 0, 0.3]} />
  </G>
);
// ---------- 38. Payung — umbrella (closed, leaning) ----------
export const Payung: React.FC<P9 & { c?: string }> = ({ c = "#2e5aa8", ...props }) => (
  <G {...props}>
    <Cone p={[0, 0.55, 0]} r={0.09} h={0.85} c={c} s={[1, 1, 0.6]} r2={[Math.PI, 0, 0.12]} />
    <Cyl p={[0.05, 1.05, 0]} r={0.012} h={0.3} c="#3a3f4a" rot={[0, 0, 0.12]} />
    <Tor p={[0.09, 1.18, 0]} r={0.045} tube={0.011} c="#6e4a26" arc={Math.PI} r2={[0, 0, Math.PI]} />
  </G>
);
// ---------- 39. Sandal — pair of flip-flops ----------
export const Sandal: React.FC<P9 & { c?: string }> = ({ c = "#3a8a4a", ...props }) => (
  <G {...props}>
    {[-0.07, 0.07].map((x, i) => (
      <group key={i} position={[x, 0, i * 0.03]} rotation={[0, i ? 0.25 : -0.1, 0]}>
        <Box p={[0, 0.012, 0]} s={[0.1, 0.024, 0.26]} c={c} />
        <Tor p={[0, 0.035, 0.05]} r={0.04} tube={0.009} c="#f2ead8" arc={Math.PI} r2={[0, Math.PI / 2, 0]} />
      </group>
    ))}
  </G>
);
// ---------- 40. BenderaRT — small red-white flag on pole, waving ----------
export const BenderaRT: React.FC<P9> = ({ t = 0, ...props }) => {
  const wave = lagSway(t, 1.6, 0) * 0.14;
  return (<G {...props}>
    <Cyl p={[0, 1.5, 0]} r={0.025} h={3} c="#c8ccd2" />
    <Sph p={[0, 3.04, 0]} r={0.045} c="#c9a227" />
    <group position={[0.02, 2.72, 0]} rotation={[0, wave, wave * 0.3]}>
      <Box p={[0.42, 0.14, 0]} s={[0.84, 0.28, 0.015]} c="#c2262c" />
      <Box p={[0.42, -0.14, 0]} s={[0.84, 0.28, 0.015]} c="#f6f2e8" />
    </group>
  </G>
  );
};
// ---------- 41. Panci — cooking pot w/ lid + steam ----------
export const Panci: React.FC<P9> = ({ t = 0, ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.13, 0]} r={0.17} h={0.26} c="#a8adb4" rough={0.4} />
    <Cyl p={[0, 0.28, 0]} r={0.175} h={0.035} c="#8a8f96" />
    <Sph p={[0, 0.325, 0]} r={0.035} c="#22242a" />
    <Tor p={[-0.18, 0.18, 0]} r={0.045} tube={0.011} c="#3a3f4a" arc={Math.PI} r2={[0, 0, Math.PI / 2]} />
    <Tor p={[0.18, 0.18, 0]} r={0.045} tube={0.011} c="#3a3f4a" arc={Math.PI} r2={[0, 0, -Math.PI / 2]} />
    {[0, 1, 2].map((i) => {
      const ph = ((t * 0.5 + i / 3) % 1);
      return <Sph key={i} p={[Math.sin(t * 2 + i * 2.1) * 0.05, 0.42 + ph * 0.35, 0]} r={0.035 + ph * 0.05} c="#ffffff" opacity={0.35 * (1 - ph)} />;
    })}
  </G>
);
// ---------- 42. RakSepatu — shoe rack w/ shoes ----------
export const RakSepatu: React.FC<P9> = (props) => (
  <G {...props}>
    {[0.12, 0.42].map((y, i) => <Box key={i} p={[0, y, 0]} s={[0.85, 0.035, 0.3]} c="#8a5a34" />)}
    {[[-0.4, -0.12], [0.4, -0.12], [-0.4, 0.12], [0.4, 0.12]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.27, z]} s={[0.04, 0.55, 0.04]} c="#6e4a26" />
    ))}
    {[[-0.25, 0.16, "#c2262c"], [0.05, 0.16, "#2e5aa8"], [-0.1, 0.46, "#3a8a4a"], [0.22, 0.46, "#e86a17"]].map(([x, y, c], i) => (
      <group key={i} position={[x as number, y as number, 0]}>
        <Box p={[0, 0.035, 0]} s={[0.1, 0.07, 0.27]} c={c as string} />
        <Box p={[0, 0.008, 0]} s={[0.105, 0.018, 0.28]} c="#f2f2f2" />
      </group>
    ))}
  </G>
);
// ---------- 43. DrumAir — blue water drum ----------
export const DrumAir: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.45, 0]} r={0.3} h={0.9} c="#2e5aa8" />
    <Tor p={[0, 0.68, 0]} r={0.305} tube={0.018} c="#244a8a" r2={[Math.PI / 2, 0, 0]} />
    <Tor p={[0, 0.24, 0]} r={0.305} tube={0.018} c="#244a8a" r2={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.12, 0.92, 0]} r={0.07} h={0.05} c="#1c3a6e" />
    <Ember p={[0.48, 0, 0.15]} s={0.85} c="#c2262c" />
  </G>
);
// ---------- 44. KotakSampah — trash bin ----------
export const KotakSampah: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.26, 0]} r={0.21} h={0.52} c="#3a6e5a" />
    <Cyl p={[0, 0.55, 0]} r={0.23} h={0.06} c="#2e5a4a" />
    <Box p={[0, 0.3, 0.205]} s={[0.2, 0.14, 0.01]} c="#f2ead8" />
  </G>
);
// ---------- 45. LampuJalan — street lamp ----------
export const LampuJalan: React.FC<P9 & { on?: boolean }> = ({ on = false, ...props }) => (
  <G {...props}>
    <Cyl p={[0, 2.1, 0]} r={0.05} h={4.2} c="#4a4f56" />
    <Cyl p={[0.45, 4.15, 0]} r={0.035} h={0.95} c="#4a4f56" rot={[0, 0, Math.PI / 2 - 0.12]} />
    <Box p={[0.92, 4.05, 0]} s={[0.34, 0.1, 0.2]} c="#3a3f4a" />
    <Sph p={[0.92, 3.98, 0]} r={0.075} c={on ? "#ffe9a8" : "#d8d8d0"} s={[1.4, 0.6, 1]} />
    {on && <pointLight position={[0.92, 3.9, 0]} intensity={14} distance={11} color="#ffd98a" />}
  </G>
);
// ---------- 46. KursiKayu — wooden chair ----------
export const KursiKayu: React.FC<P9> = (props) => (
  <G {...props}>
    <Box p={[0, 0.45, 0]} s={[0.42, 0.045, 0.4]} c="#9a6a3e" tex={planks("#a87a4a")} />
    {[[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.22, z]} s={[0.045, 0.45, 0.045]} c="#6e4a26" />
    ))}
    <Box p={[-0.18, 0.72, -0.18]} s={[0.045, 0.55, 0.045]} c="#6e4a26" />
    <Box p={[0.18, 0.72, -0.18]} s={[0.045, 0.55, 0.045]} c="#6e4a26" />
    <Box p={[0, 0.92, -0.18]} s={[0.4, 0.09, 0.035]} c="#8a5a34" />
    <Box p={[0, 0.7, -0.18]} s={[0.4, 0.07, 0.035]} c="#8a5a34" />
  </G>
);
// ---------- 47. TanggaBambu — bamboo ladder ----------
export const TanggaBambu: React.FC<P9> = (props) => (
  <G {...props}>
    <Cyl p={[-0.22, 1.1, 0]} r={0.035} h={2.3} c="#c9b45a" rot={[0.16, 0, 0]} />
    <Cyl p={[0.22, 1.1, 0]} r={0.035} h={2.3} c="#c9b45a" rot={[0.16, 0, 0]} />
    {[0.35, 0.75, 1.15, 1.55, 1.95].map((y, i) => (
      <Cyl key={i} p={[0, y, -0.16 * (y - 0.1)]} r={0.026} h={0.46} c="#b8a34a" rot={[0, 0, Math.PI / 2]} />
    ))}
  </G>
);
// ---------- 48. KucingTidur — sleeping kampung cat (ambient life) ----------
export const KucingTidur: React.FC<P9> = ({ t = 0, ...props }) => {
  const br = 1 + breath(t, 0.35) * 0.045;
  const tail = lagSway(t, 0.5, 2) * 0.3;
  return (<G {...props}>
    <Sph p={[0, 0.11, 0]} r={0.19} c="#d98a3e" s={[1.25 * br, 0.62 * br, 0.95]} />
    <Sph p={[0.22, 0.13, 0.05]} r={0.105} c="#e09a4e" />
    <Cone p={[0.16, 0.24, 0.0]} r={0.04} h={0.08} c="#d98a3e" />
    <Cone p={[0.27, 0.24, 0.09]} r={0.04} h={0.08} c="#d98a3e" />
    <group position={[-0.24, 0.08, 0]} rotation={[0, tail, 0.5]}>
      <Cyl p={[-0.14, 0.05, 0]} r={0.028} h={0.32} c="#c97a2e" rot={[0, 0, Math.PI / 2 - 0.5]} />
    </group>
    <Box p={[0.05, 0.2, 0]} s={[0.05, 0.03, 0.2]} c="#b46a24" />
    <Box p={[-0.1, 0.19, 0]} s={[0.05, 0.03, 0.19]} c="#b46a24" />
  </G>
  );
};
