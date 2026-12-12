// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep10/kit10.tsx
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
import React from "react";
import * as THREE from "three";
import { Roof as ERoof, Sign as ESign } from "./base";
import { planks } from "./tex";
import { lagSway, breath } from "./motion";
// ep10 prop kit — "KIT SEBANYAK MUNGKIN" (46 props). Conventions like kit9:
// ground y=0, front +z, metres, animated props take t and move eased/lagged.
export type P10 = { p?: [number, number, number]; r?: [number, number, number]; s?: number; t?: number };
const G = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1, children }: P10 & { children: React.ReactNode }) => (
  <group position={p} rotation={r} scale={s}>{children}</group>
);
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
const Card: React.FC<{ tex: THREE.Texture; w: number; h: number; p?: V3; r?: V3 }> =
  ({ tex, w, h, p = [0, 0, 0], r = [0, 0, 0] }) => (
    <mesh position={p} rotation={r} renderOrder={5}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.02} toneMapped={false} side={THREE.DoubleSide} />
    </mesh>
  );
// steam puffs: eased rise + swell + fade, phase-offset per puff
const Steam: React.FC<{ t?: number; n?: number; spread?: number }> = ({ t = 0, n = 5, spread = 0.12 }) => (
  <group>{Array.from({ length: n }, (_, i) => {
    const ph = ((t * 0.45 + i / n) % 1);
    const y = 0.12 + ph * 0.85;
    const x = Math.sin(ph * 5 + i * 2.1) * spread * ph;
    const r = 0.07 + ph * 0.16;
    return <Sph key={i} p={[x, y, 0]} r={r} c="#ffffff" opacity={0.5 * (1 - ph) * Math.min(1, ph * 5)} s={[1, 0.82, 1]} />;
  })}</group>
);

// 1. GerobakBakso — cart: glass case, wheels, handle, roof strip
export const GerobakBakso: React.FC<P10 & { c?: string }> = ({ c = "#2e7a3a", ...props }) => (
  <G {...props}>
    <Box p={[0, 0.62, 0]} s={[1.5, 0.72, 0.72]} tex={planks("#9a6a3e")} />
    <Box p={[0, 1.0, 0]} s={[1.56, 0.06, 0.78]} c={c} />
    <Box p={[-0.38, 1.32, 0]} s={[0.72, 0.58, 0.62]} c="#dfe8e4" opacity={0.3} />
    <Box p={[-0.38, 1.63, 0]} s={[0.78, 0.05, 0.68]} c={c} />
    {[0, 1, 2].map((i) => <Sph key={i} p={[-0.58 + i * 0.2, 1.14, 0.1]} r={0.075} c="#a85a3a" />)}
    {[0, 1, 2].map((i) => <Sph key={i + 3} p={[-0.58 + i * 0.2, 1.14, -0.12]} r={0.07} c="#8a4a2e" />)}
    <Tor p={[-0.45, 0.3, 0.4]} r={0.28} tube={0.045} c="#22242a" />
    <Tor p={[0.45, 0.3, 0.4]} r={0.28} tube={0.045} c="#22242a" />
    <Cyl p={[0.95, 0.85, -0.22]} r={0.025} h={0.55} c="#6a4a2c" rot={[0, 0, 1.1]} />
    <Cyl p={[0.95, 0.85, 0.22]} r={0.025} h={0.55} c="#6a4a2c" rot={[0, 0, 1.1]} />
    <Box p={[0.42, 1.18, 0.18]} s={[0.5, 0.3, 0.3]} c="#c8ccd2" rough={0.4} />
  </G>
);
// 2. DandangKukus — big steamer pot, lid ajar, steam
export const DandangKukus: React.FC<P10> = ({ t = 0, ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.3, 0]} r={0.34} h={0.6} c="#b8bcc2" rough={0.35} />
    <Cyl p={[0, 0.62, 0]} r={0.36} h={0.05} c="#9aa0a8" rough={0.35} />
    <group position={[0.16, 0.68, 0]} rotation={[0, 0, -0.32]}>
      <Cone p={[0, 0.06, 0]} r={0.34} h={0.16} c="#c8ccd2" />
      <Sph p={[0, 0.17, 0]} r={0.045} c="#3a3f4a" />
    </group>
    <group position={[-0.08, 0.62, 0]}><Steam t={t} n={6} /></group>
    <Tor p={[-0.36, 0.45, 0]} r={0.07} tube={0.016} c="#6a6f76" arc={Math.PI} r2={[0, 0, Math.PI / 2]} />
    <Tor p={[0.36, 0.45, 0]} r={0.07} tube={0.016} c="#6a6f76" arc={Math.PI} r2={[0, 0, -Math.PI / 2]} />
  </G>
);
// 3. MangkokBakso — bowl w/ meatballs, noodles, greens, steam wisp
export const MangkokBakso: React.FC<P10> = ({ t = 0, ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.045, 0]} r={0.105} h={0.09} c="#f2ead8" />
    <Tor p={[0, 0.09, 0]} r={0.1} tube={0.012} c="#2e7a3a" r2={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0.085, 0]} r={0.092} h={0.015} c="#d9a45a" />
    <Sph p={[-0.04, 0.105, 0.02]} r={0.035} c="#8a4a2e" />
    <Sph p={[0.035, 0.105, -0.03]} r={0.032} c="#a85a3a" />
    <Sph p={[0.01, 0.1, 0.05]} r={0.028} c="#7a3f26" />
    <Sph p={[-0.01, 0.1, -0.055]} r={0.03} c="#3f7a3a" s={[1.2, 0.5, 1]} />
    <group position={[0, 0.1, 0]} scale={0.55}><Steam t={t} n={3} spread={0.05} /></group>
  </G>
);
// 4. SendokGarpu
export const SendokGarpu: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[-0.03, 0.012, 0]} r={0.008} h={0.16} c="#a8adb4" rot={[Math.PI / 2, 0, 0.15]} />
    <Sph p={[-0.042, 0.012, 0.095]} r={0.026} c="#c8ccd2" s={[0.85, 0.3, 1.3]} />
    <Cyl p={[0.035, 0.012, 0]} r={0.007} h={0.15} c="#a8adb4" rot={[Math.PI / 2, 0, -0.12]} />
    {[0, 1, 2].map((i) => <Box key={i} p={[0.028 + i * 0.014, 0.012, 0.09]} s={[0.006, 0.008, 0.035]} c="#c8ccd2" />)}
  </G>
);
// 5-7. Botol kecap / sambal / cuka
const Botol: React.FC<P10 & { c: string; label: string; cap: string }> = ({ c, label, cap, ...props }) => {
  const tex = ctex("botol-" + label, 128, 160, (g, w, h) => {
    g.fillStyle = "#f6efdc"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#a02c2c"; g.font = "bold 30px sans-serif"; g.textAlign = "center";
    g.fillText(label, w / 2, 78); g.font = "22px sans-serif"; g.fillStyle = "#555";
    g.fillText("asli", w / 2, 112);
  });
  return (<G {...props}>
    <Cyl p={[0, 0.11, 0]} r={0.042} h={0.22} c={c} rough={0.3} />
    <Cone p={[0, 0.245, 0]} r={0.042} h={0.05} c={c} />
    <Cyl p={[0, 0.285, 0]} r={0.02} h={0.035} c={cap} />
    <Card tex={tex} w={0.062} h={0.078} p={[0, 0.11, 0.043]} />
  </G>);
};
export const BotolKecap: React.FC<P10> = (p) => <Botol {...p} c="#2a1608" label="KECAP" cap="#c2262c" />;
export const BotolSambal: React.FC<P10> = (p) => <Botol {...p} c="#c2262c" label="SAMBAL" cap="#e8b81c" />;
export const BotolCuka: React.FC<P10> = (p) => <Botol {...p} c="#dfe8d8" label="CUKA" cap="#2e7a3a" />;
// 8. KerupukKaleng — big cracker tin, glass front full of kerupuk
export const KerupukKaleng: React.FC<P10> = (props) => (
  <G {...props}>
    <Box p={[0, 0.26, 0]} s={[0.34, 0.52, 0.34]} c="#2e6ea8" rough={0.4} />
    <Box p={[0, 0.26, 0.175]} s={[0.28, 0.44, 0.012]} c="#dfe8e4" opacity={0.35} />
    {[[0, 0.14], [-0.07, 0.28], [0.07, 0.3], [0, 0.42], [-0.08, 0.44]].map(([x, y], i) => (
      <Sph key={i} p={[x, y, 0.1]} r={0.075} c="#f2e3c2" s={[1, 0.85, 0.55]} />
    ))}
    <Cyl p={[0, 0.545, 0]} r={0.13} h={0.045} c="#c2262c" />
  </G>
);
// 9. BannerBakso — fluttering banner w/ text (thin ink border)
export const BannerBakso: React.FC<P10 & { text?: string; sub?: string; bg?: string; fg?: string; w?: number }> =
  ({ text = "BAKSO 5 RIBU", sub = "KENYANG • MURAH • RAME", bg = "#1c7a3a", fg = "#ffffff", w = 2.9, t = 0, ...props }) => {
    const tex = ctex("banner-" + text + bg, 1024, 256, (g, W, H) => {
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(14, 14, W - 28, H - 28);
      g.fillStyle = fg; g.textAlign = "center";
      g.font = `900 ${Math.min(118, 940 / (text.length * 0.62))}px Arial`;
      g.fillText(text, W / 2, 128);
      g.font = "bold 44px Arial"; g.fillStyle = "#f2e3a0";
      g.fillText(sub, W / 2, 200);
    });
    const wave = lagSway(t, 0.7, 0) * 0.022;
    return (<G {...props}>
      <Cyl p={[-w / 2, 1.55, 0]} r={0.035} h={3.1} c="#8a5a34" />
      <Cyl p={[w / 2, 1.55, 0]} r={0.035} h={3.1} c="#8a5a34" />
      <group position={[0, 2.72, 0]} rotation={[wave, 0, wave * 0.6]}>
        <Card tex={tex} w={w} h={w * 0.25} />
      </group>
    </G>);
  };
// 10. BangkuPlastik10 / 11. KursiPlastik10
export const BangkuPlastik10: React.FC<P10 & { c?: string }> = ({ c = "#2e6ea8", ...props }) => (
  <G {...props}>
    <Box p={[0, 0.42, 0]} s={[0.34, 0.04, 0.32]} c={c} />
    {[[-0.13, -0.12], [0.13, -0.12], [-0.13, 0.12], [0.13, 0.12]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.2, z]} s={[0.045, 0.42, 0.045]} c={c} r={[z > 0 ? 0.06 : -0.06, 0, x > 0 ? -0.06 : 0.06]} />
    ))}
  </G>
);
export const KursiPlastik10: React.FC<P10 & { c?: string }> = ({ c = "#3a8a4a", ...props }) => (
  <G {...props}><BangkuPlastik10 c={c} />
    <Box p={[0, 0.72, -0.16]} s={[0.34, 0.5, 0.035]} c={c} r={[-0.1, 0, 0]} /></G>
);
// 12. MejaPanjang — long communal table
export const MejaPanjang: React.FC<P10 & { w?: number }> = ({ w = 2.4, ...props }) => (
  <G {...props}>
    <Box p={[0, 0.72, 0]} s={[w, 0.06, 0.72]} tex={planks("#a87a4a")} />
    {[[-w / 2 + 0.15, -0.28], [w / 2 - 0.15, -0.28], [-w / 2 + 0.15, 0.28], [w / 2 - 0.15, 0.28]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.35, z]} s={[0.07, 0.7, 0.07]} c="#6e4a26" />
    ))}
    <Box p={[0, 0.2, 0]} s={[w - 0.3, 0.05, 0.05]} c="#6e4a26" />
  </G>
);
// 13. BukuCatatan — THE reveal book, READABLE text, open toward camera
export const BukuCatatan: React.FC<P10> = (props) => {
  const tex = ctex("buku-catatan", 768, 960, (g, w, h) => {
    g.fillStyle = "#fdf8ea"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#1c7a3a"; g.fillRect(0, 0, w, 120);
    g.fillStyle = "#fff"; g.font = "bold 58px sans-serif"; g.textAlign = "center";
    g.fillText("BUKU CATATAN", w / 2, 80);
    g.textAlign = "left"; g.fillStyle = "#a02c2c"; g.font = "bold 64px sans-serif";
    g.fillText("JUMAT: 100 PORSI", 48, 232);
    g.fillText("GRATIS", 48, 312);
    g.fillStyle = "#1c4a7a"; g.font = "bold 56px sans-serif";
    g.fillText("ANAK YATIM +", 48, 416);
    g.fillText("TUKANG BECAK", 48, 488);
    g.fillStyle = "#333"; g.font = "40px sans-serif";
    ["Jumat lalu .... 100 ✓", "Jumat ini ..... 100 ✓", "Jumat depan ... 100", "Sedekah, bukan", "penglaris."].forEach((s, i) => {
      g.fillText(s, 48, 592 + i * 68);
      g.strokeStyle = "#d8cbb0"; g.beginPath(); g.moveTo(40, 608 + i * 68); g.lineTo(w - 40, 608 + i * 68); g.stroke();
    });
  });
  return (<G {...props}>
    <Box p={[0, 0.015, -0.006]} s={[0.52, 0.03, 0.66]} c="#1c7a3a" />
    <Card tex={tex} w={0.48} h={0.6} p={[0, 0.032, 0]} r={[-Math.PI / 2, 0, 0]} />
    <Cyl p={[0.2, 0.04, 0.18]} r={0.009} h={0.17} c="#c2262c" rot={[Math.PI / 2, 0, 0.4]} />
  </G>
  );
};
// 14. Becak — pedicab: bench seat, canopy, 3 wheels, handlebar
export const Becak: React.FC<P10 & { c?: string }> = ({ c = "#2e6ea8", ...props }) => (
  <G {...props}>
    <Box p={[0, 0.62, 0.25]} s={[1.05, 0.14, 0.55]} c="#8a3a2e" />
    <Box p={[0, 0.95, 0.52]} s={[1.05, 0.55, 0.12]} c="#8a3a2e" r={[0.12, 0, 0]} />
    <Box p={[0, 0.42, 0.05]} s={[1.0, 0.3, 0.7]} c={c} />
    <Tor p={[-0.52, 0.32, 0.3]} r={0.31} tube={0.04} c="#22242a" />
    <Tor p={[0.52, 0.32, 0.3]} r={0.31} tube={0.04} c="#22242a" />
    <Tor p={[0, 0.32, -0.85]} r={0.31} tube={0.04} c="#22242a" r2={[0, Math.PI / 2, 0]} />
    <Cyl p={[0, 0.62, -0.62]} r={0.03} h={0.7} c="#3a3f4a" rot={[0.5, 0, 0]} />
    <Cyl p={[0, 0.98, -0.78]} r={0.02} h={0.55} c="#22242a" rot={[0, 0, Math.PI / 2]} />
    <Box p={[0, 0.78, -0.45]} s={[0.42, 0.08, 0.3]} c="#22242a" />
    <group position={[0, 1.62, 0.32]} rotation={[0.28, 0, 0]}>
      <Box p={[0, 0, 0]} s={[1.15, 0.05, 0.85]} c="#e8b81c" />
    </group>
    <Cyl p={[-0.5, 1.2, 0.55]} r={0.025} h={0.95} c="#6a4a2c" rot={[0.2, 0, 0]} />
    <Cyl p={[0.5, 1.2, 0.55]} r={0.025} h={0.95} c="#6a4a2c" rot={[0.2, 0, 0]} />
    <Sph p={[0, 0.55, -0.95]} r={0.06} c="#f2e3a0" />
  </G>
);
// 15. SpandukSebelah — faded red banner of the jealous stall
export const SpandukSebelah: React.FC<P10 & { w?: number }> = ({ t = 0, ...p }) => (
  <BannerBakso {...p} t={t} text="BAKSO PAK JULID" sub="SEJAK DULU • TETAP ENAK" bg="#a83a32" fg="#f2e8d8" />
);
// 16. EtalaseKosong — empty glass case (contrast) / 17. EtalasePenuh
export const EtalaseKosong: React.FC<P10> = (props) => (
  <G {...props}>
    <Box p={[0, 0.45, 0]} s={[1.4, 0.9, 0.58]} tex={planks("#8a6844")} />
    <Box p={[0, 1.14, 0]} s={[1.4, 0.52, 0.54]} c="#dfe8e4" opacity={0.22} />
    <Box p={[0, 1.43, 0]} s={[1.46, 0.06, 0.6]} c="#6e4a26" />
    <Box p={[-0.3, 0.96, 0]} s={[0.4, 0.03, 0.42]} c="#a8adb4" />
    <Sph p={[0.32, 0.98, 0.05]} r={0.06} c="#8a6a4a" s={[1.1, 0.6, 0.9]} />
    <Box p={[0, 1.16, 0]} s={[1.34, 0.03, 0.48]} c="#a87a4a" />
  </G>
);
export const EtalasePenuh: React.FC<P10> = (props) => (
  <G {...props}>
    <Box p={[0, 0.45, 0]} s={[1.4, 0.9, 0.58]} tex={planks("#9a6a3e")} />
    <Box p={[0, 1.14, 0]} s={[1.4, 0.52, 0.54]} c="#dfe8e4" opacity={0.26} />
    <Box p={[0, 1.43, 0]} s={[1.46, 0.06, 0.6]} c="#2e7a3a" />
    {[-0.45, 0, 0.45].map((x, i) => (
      <group key={i} position={[x, 0.93, 0]}>
        <Box p={[0, 0.02, 0]} s={[0.4, 0.04, 0.42]} c="#c8ccd2" />
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <Sph key={j} p={[-0.12 + (j % 3) * 0.12, 0.075, -0.09 + Math.floor(j / 3) * 0.18]} r={0.052}
            c={["#a85a3a", "#8a4a2e", "#c96a3a"][j % 3]} />
        ))}
      </group>
    ))}
    <Box p={[0, 1.16, 0]} s={[1.34, 0.03, 0.48]} c="#a87a4a" />
    {[-0.5, -0.17, 0.17, 0.5].map((x, i) => (
      <Cyl key={i} p={[x, 1.27, 0]} r={0.07} h={0.18} c={["#d98a2e", "#c2264a", "#3f7a3a", "#2e5aa8"][i]} />
    ))}
  </G>
);
// 18. LampuGantung — hanging bulb, sways (secondary motion)
export const LampuGantung: React.FC<P10 & { on?: boolean }> = ({ t = 0, on = true, ...props }) => {
  const sway = lagSway(t, 2.2, 0.4) * 0.07;
  return (<G {...props}><group rotation={[sway, 0, sway * 0.7]}>
    <Cyl p={[0, -0.3, 0]} r={0.012} h={0.6} c="#22242a" />
    <Cone p={[0, -0.62, 0]} r={0.16} h={0.14} c="#2e7a3a" />
    <Sph p={[0, -0.72, 0]} r={0.055} c={on ? "#ffe9a8" : "#9aa0a8"} />
    {on && <pointLight position={[0, -0.75, 0.1]} intensity={2.2} distance={4.5} color="#ffd9a0" />}
  </group></G>);
};
// 19. Jemuran10 — clothesline (celana dalam gag lives here in shot 6)
export const Jemuran10: React.FC<P10 & { w?: number; celana?: boolean }> = ({ w = 2.6, celana = false, t = 0, ...props }) => {
  const items: [number, number, number, string][] = [
    [-1.0, 0.5, 0.62, "#e86a17"], [-0.5, 0.42, 0.5, "#5a8ac9"], [0.05, 0.55, 0.7, "#efe0c0"],
    [0.55, 0.4, 0.48, "#a02c5e"], [1.0, 0.48, 0.6, "#3f7a3a"],
  ];
  return (<G {...props}>
    <Cyl p={[-w / 2, 0.95, 0]} r={0.03} h={1.9} c="#8a5a34" />
    <Cyl p={[w / 2, 0.95, 0]} r={0.03} h={1.9} c="#8a5a34" />
    <Cyl p={[0, 1.82, 0]} r={0.008} h={w} c="#5a5a5a" rot={[0, 0, Math.PI / 2]} />
    {items.map(([x, iw, ih, c], i) => {
      const sway = lagSway(t, 1.1 + i * 0.17, i * 1.3) * 0.09;
      return (<group key={i} position={[x * (w / 2.6), 1.82, 0]} rotation={[sway, 0, sway * 0.4]}>
        <Box p={[0, -ih / 2, 0]} s={[iw, ih, 0.02]} c={c} />
      </group>);
    })}
    {celana && (
      <group position={[0.28, 1.82, 0.06]} rotation={[lagSway(t, 3.3, 0) * 0.12, 0, 0]}>
        <Box p={[0, -0.16, 0]} s={[0.34, 0.3, 0.02]} c="#f2f2f2" />
        <Box p={[0, -0.03, 0.012]} s={[0.34, 0.05, 0.005]} c="#c2262c" />
        <Box p={[-0.09, -0.34, 0]} s={[0.13, 0.1, 0.02]} c="#f2f2f2" />
        <Box p={[0.09, -0.34, 0]} s={[0.13, 0.1, 0.02]} c="#f2f2f2" />
      </group>
    )}
  </G>);
};
// 20. PotBunga10
export const PotBunga10: React.FC<P10 & { flower?: string }> = ({ flower = "#c2264a", ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.14, 0]} r={0.17} h={0.28} c="#b45a32" />
    <Cyl p={[0, 0.3, 0]} r={0.19} h={0.06} c="#9a4a28" />
    <Sph p={[0, 0.52, 0]} r={0.24} c="#3f7a3a" s={[1, 0.85, 1]} />
    <Sph p={[0.14, 0.62, 0.08]} r={0.15} c="#4a8a42" />
    {[[0.16, 0.66, 0.14], [-0.1, 0.72, 0.1], [0.02, 0.6, 0.2]].map(([x, y, z], i) => (
      <Sph key={i} p={[x, y, z]} r={0.045} c={flower} />
    ))}
  </G>
);
// 21. MotorParkir10
export const MotorParkir10: React.FC<P10 & { c?: string }> = ({ c = "#2e4a7a", ...props }) => (
  <G {...props}>
    <Tor p={[-0.52, 0.3, 0]} r={0.29} tube={0.055} c="#22242a" />
    <Tor p={[0.55, 0.3, 0]} r={0.29} tube={0.055} c="#22242a" />
    <Box p={[-0.05, 0.52, 0]} s={[0.85, 0.16, 0.24]} c={c} r={[0, 0, 0.06]} />
    <Box p={[-0.28, 0.68, 0]} s={[0.55, 0.09, 0.26]} c="#22242a" r={[0, 0, 0.05]} />
    <Box p={[0.38, 0.62, 0]} s={[0.3, 0.34, 0.2]} c={c} r={[0, 0, -0.25]} />
    <Cyl p={[0.58, 1.06, 0]} r={0.02} h={0.44} c="#22242a" rot={[Math.PI / 2, 0, 0]} />
    <Sph p={[0.56, 0.82, 0]} r={0.07} c="#f2e3a0" s={[0.7, 1, 1]} />
    <Box p={[0.05, 0.3, 0]} s={[0.4, 0.24, 0.26]} c="#4a4f56" />
  </G>
);
// 22. Sepeda10
export const Sepeda10: React.FC<P10 & { c?: string }> = ({ c = "#a83a32", ...props }) => (
  <G {...props}>
    <Tor p={[-0.42, 0.34, 0]} r={0.33} tube={0.025} c="#22242a" />
    <Tor p={[0.42, 0.34, 0]} r={0.33} tube={0.025} c="#22242a" />
    <Cyl p={[0, 0.55, 0]} r={0.022} h={0.72} c={c} rot={[0, 0, Math.PI / 2 - 0.18]} />
    <Cyl p={[-0.18, 0.52, 0]} r={0.022} h={0.55} c={c} rot={[0, 0, 0.5]} />
    <Cyl p={[0.34, 0.62, 0]} r={0.022} h={0.55} c={c} rot={[0, 0, -0.35]} />
    <Box p={[-0.3, 0.82, 0]} s={[0.26, 0.06, 0.16]} c="#5a4630" />
    <Cyl p={[0.48, 0.95, 0]} r={0.018} h={0.42} c="#3a3f4a" rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0.55, 0.72, 0]} s={[0.24, 0.2, 0.3]} c="#c9a86a" />
  </G>
);
// 23. Galon10
export const Galon10: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.24, 0]} r={0.16} h={0.48} c="#7ab8d9" opacity={0.85} />
    <Cone p={[0, 0.52, 0]} r={0.16} h={0.1} c="#7ab8d9" />
    <Cyl p={[0, 0.59, 0]} r={0.045} h={0.06} c="#2e6ea8" />
  </G>
);
// 24. Kompor10 — stove + blue flame flicker
export const Kompor10: React.FC<P10> = ({ t = 0, ...props }) => {
  const f = 0.85 + breath(t, 4.1) * 0.15;
  return (<G {...props}>
    <Box p={[0, 0.14, 0]} s={[0.42, 0.28, 0.42]} c="#3a6e5a" />
    <Cyl p={[0, 0.3, 0]} r={0.15} h={0.04} c="#22242a" />
    <Cone p={[0, 0.36, 0]} r={0.11 * f} h={0.12} c="#4a8ae8" opacity={0.85} />
    <Cyl p={[0.16, 0.14, 0.22]} r={0.035} h={0.05} c="#c2262c" rot={[Math.PI / 2, 0, 0]} />
  </G>);
};
// 25. PanciKuah — broth pot w/ ladle + steam
export const PanciKuah: React.FC<P10> = ({ t = 0, ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.17, 0]} r={0.24} h={0.34} c="#a8adb4" rough={0.4} />
    <Cyl p={[0, 0.345, 0]} r={0.22} h={0.015} c="#c98a3a" />
    <Cyl p={[0.14, 0.48, 0]} r={0.014} h={0.34} c="#8a8f96" rot={[0, 0, -0.5]} />
    <Sph p={[0.05, 0.36, 0]} r={0.055} c="#c8ccd2" s={[1, 0.45, 1]} />
    <group position={[0, 0.36, 0]} scale={0.8}><Steam t={t} n={4} /></group>
  </G>
);
// 26. TermosEsTeh — big iced-tea dispenser
export const TermosEsTeh: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.3, 0]} r={0.21} h={0.6} c="#d98a2e" opacity={0.9} />
    <Cyl p={[0, 0.63, 0]} r={0.22} h={0.06} c="#c2262c" />
    <Box p={[0, 0.12, 0.22]} s={[0.07, 0.09, 0.06]} c="#f2ead8" />
    <Tor p={[0.23, 0.42, 0]} r={0.09} tube={0.016} c="#3a3f4a" arc={Math.PI} r2={[0, 0, -Math.PI / 2]} />
  </G>
);
// 27. GelasEsTeh
export const GelasEsTeh: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.07, 0]} r={0.045} h={0.14} c="#dfe8e4" opacity={0.4} />
    <Cyl p={[0, 0.06, 0]} r={0.04} h={0.11} c="#b45a1c" opacity={0.92} />
    <Box p={[0.015, 0.12, 0.01]} s={[0.035, 0.035, 0.035]} c="#ffffff" opacity={0.85} r={[0.4, 0.3, 0]} />
    <Cyl p={[0.03, 0.16, 0]} r={0.006} h={0.16} c="#c2264a" rot={[0, 0, -0.25]} />
  </G>
);
// 28. TisuKotak / 29. TusukGigi
export const TisuKotak: React.FC<P10> = (props) => (
  <G {...props}>
    <Box p={[0, 0.045, 0]} s={[0.22, 0.09, 0.12]} c="#5a8ac9" />
    <Box p={[0, 0.11, 0]} s={[0.1, 0.05, 0.02]} c="#ffffff" r={[0, 0, 0.15]} />
  </G>
);
export const TusukGigi: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.04, 0]} r={0.032} h={0.08} c="#dfe8e4" opacity={0.5} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Cyl key={i} p={[-0.015 + (i % 3) * 0.015, 0.09, -0.01 + Math.floor(i / 3) * 0.02]}
        r={0.0025} h={0.07} c="#e8d9b0" rot={[(i - 2) * 0.09, 0, (i - 2) * 0.07]} />
    ))}
    <Cyl p={[0, 0.085, 0]} r={0.034} h={0.012} c="#c2262c" />
  </G>
);
// 30. KipasAngin10 — standing fan, blades spin eased
export const KipasAngin10: React.FC<P10> = ({ t = 0, ...props }) => (
  <G {...props}>
    <Cyl p={[0, 0.03, 0]} r={0.2} h={0.06} c="#3a3f4a" />
    <Cyl p={[0, 0.55, 0]} r={0.03} h={1.0} c="#6a6f76" />
    <group position={[0, 1.18, 0]} rotation={[0, Math.sin(t * 0.7) * 0.45, 0]}>
      <Tor p={[0, 0, 0.02]} r={0.3} tube={0.018} c="#8a8f96" />
      <group rotation={[0, 0, t * 14]}>
        {[0, 1, 2].map((i) => (
          <Sph key={i} p={[Math.cos(i * 2.09) * 0.15, Math.sin(i * 2.09) * 0.15, 0]} r={0.13} c="#c8d4dc" opacity={0.8} s={[1, 0.62, 0.18]} />
        ))}
      </group>
      <Sph p={[0, 0, 0.04]} r={0.06} c="#2e6ea8" />
    </group>
  </G>
);
// 31. PohonRindang — shade tree
export const PohonRindang: React.FC<P10> = ({ t = 0, ...props }) => {
  const sway = lagSway(t, 5.5, 0.8) * 0.012;
  return (<G {...props}>
    <Cyl p={[0, 1.1, 0]} r={0.17} h={2.2} c="#6a4526" />
    <Cyl p={[0.35, 2.0, 0]} r={0.09} h={1.1} c="#6a4526" rot={[0, 0, -0.6]} />
    <group rotation={[sway, 0, sway]}>
      <Sph p={[0, 3.1, 0]} r={1.25} c="#3a6e34" s={[1, 0.85, 1]} />
      <Sph p={[0.85, 2.75, 0.2]} r={0.8} c="#42663a" />
      <Sph p={[-0.85, 2.8, -0.15]} r={0.75} c="#35703a" />
      <Sph p={[0.1, 3.75, 0]} r={0.7} c="#4a7a3e" />
    </group>
  </G>);
};
// 32. Pagar10
export const Pagar10: React.FC<P10 & { w?: number; c?: string }> = ({ w = 3, c = "#3a5a4a", ...props }) => {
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
  </G>);
};
// 33. PosRonda10
export const PosRonda10: React.FC<P10> = (props) => (
  <G {...props}>
    {[[-0.8, -0.6], [0.8, -0.6], [-0.8, 0.6], [0.8, 0.6]].map(([x, z], i) => (
      <Box key={i} p={[x, 1.1, z]} s={[0.09, 2.2, 0.09]} c="#6e4a26" />
    ))}
    <Box p={[0, 0.55, -0.55]} s={[1.7, 0.08, 0.4]} tex={planks("#9a6a3e")} />
    <Box p={[0, 0.3, 0.45]} s={[1.7, 0.07, 0.35]} c="#8a5a34" />
    <Roof p={[0, 2.2, 0]} w={2.2} d={1.9} h={0.55} c="#7a3a2e" />
    <ESign ink={0.3} lines={["POS RONDA"]} pos={[0, 1.95, 0.68]} w={1.3} h={0.32} bg="#14555a" fg="#ffffff" />
  </G>
);
// 34. PapanHarga — readable price board
export const PapanHarga: React.FC<P10 & { gratis?: boolean }> = ({ gratis = false, ...props }) => {
  const tex = ctex("papan-harga-" + gratis, 512, 640, (g, w, h) => {
    g.fillStyle = "#20242e"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#f2e3a0"; g.lineWidth = 4; g.strokeRect(16, 16, w - 32, h - 32);
    g.fillStyle = "#f2e3a0"; g.textAlign = "center"; g.font = "bold 62px sans-serif";
    g.fillText("DAFTAR HARGA", w / 2, 96);
    g.fillStyle = "#fff"; g.font = "46px sans-serif"; g.textAlign = "left";
    [["Bakso biasa", "5rb"], ["Bakso urat", "8rb"], ["Es teh", "3rb"], ["Kerupuk", "1rb"]].forEach(([a, b], i) => {
      g.fillText(a, 48, 200 + i * 82); g.textAlign = "right"; g.fillText(b, w - 48, 200 + i * 82); g.textAlign = "left";
    });
    if (gratis) { g.fillStyle = "#7ae89a"; g.font = "bold 52px sans-serif"; g.textAlign = "center"; g.fillText("JUMAT GRATIS!", w / 2, 580); }
  });
  return (<G {...props}>
    <Box p={[-0.34, 0.5, -0.03]} s={[0.06, 1.0, 0.06]} c="#6e4a26" />
    <Box p={[0.34, 0.5, -0.03]} s={[0.06, 1.0, 0.06]} c="#6e4a26" />
    <Box p={[0, 1.05, 0]} s={[0.92, 1.15, 0.05]} c="#8a5a34" />
    <Card tex={tex} w={0.84} h={1.05} p={[0, 1.05, 0.032]} />
  </G>);
};
// 35. CelenganSedekah — charity box w/ coin slot + label
export const CelenganSedekah: React.FC<P10> = (props) => {
  const tex = ctex("celengan", 256, 192, (g, w, h) => {
    g.fillStyle = "#1c7a3a"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff"; g.font = "bold 44px sans-serif"; g.textAlign = "center";
    g.fillText("SEDEKAH", w / 2, 84); g.font = "32px sans-serif"; g.fillText("seikhlasnya", w / 2, 136);
  });
  return (<G {...props}>
    <Box p={[0, 0.16, 0]} s={[0.3, 0.32, 0.24]} c="#14552a" />
    <Box p={[0, 0.33, 0]} s={[0.16, 0.02, 0.035]} c="#0c2e16" />
    <Card tex={tex} w={0.26} h={0.195} p={[0, 0.16, 0.125]} />
    <Cyl p={[0.05, 0.37, 0]} r={0.035} h={0.008} c="#e8c45a" rot={[Math.PI / 2.4, 0, 0]} />
  </G>);
};
// 36. NampanBakso — tray of raw meatballs
export const NampanBakso: React.FC<P10> = (props) => (
  <G {...props}>
    <Box p={[0, 0.025, 0]} s={[0.52, 0.05, 0.38]} c="#c8ccd2" rough={0.4} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <Sph key={i} p={[-0.18 + (i % 4) * 0.12, 0.085, -0.09 + Math.floor(i / 4) * 0.18]} r={0.052}
        c={i % 2 ? "#a85a3a" : "#8a4a2e"} />
    ))}
  </G>
);
// 37. KeranjangMie — noodle basket
export const KeranjangMie: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.13, 0]} r={0.2} h={0.26} c="#c9a86a" />
    <Tor p={[0, 0.27, 0]} r={0.2} tube={0.02} c="#a87a4a" r2={[Math.PI / 2, 0, 0]} />
    <Sph p={[0, 0.28, 0]} r={0.17} c="#f2d98a" s={[1, 0.45, 1]} />
    {[0, 1, 2].map((i) => <Tor key={i} p={[-0.07 + i * 0.07, 0.33, 0.03]} r={0.045} tube={0.012} c="#e8c45a" r2={[Math.PI / 2.3, 0, i]} />)}
  </G>
);
// 38. EmberCuci — washing bucket w/ bowls
export const EmberCuci: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.19, 0]} r={0.23} h={0.38} c="#2e6ea8" />
    <Cyl p={[0, 0.35, 0]} r={0.21} h={0.02} c="#a8d4e8" opacity={0.9} />
    <Cyl p={[-0.07, 0.4, 0.03]} r={0.09} h={0.07} c="#f2ead8" />
    <Cyl p={[0.09, 0.41, -0.04]} r={0.085} h={0.07} c="#e8dcc0" />
    <Sph p={[0.02, 0.44, 0.08]} r={0.045} c="#ffffff" opacity={0.9} />
  </G>
);
// 39. Sapu10
export const Sapu10: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.62, 0]} r={0.016} h={1.05} c="#a87a4a" rot={[0, 0, 0.18]} />
    <Cone p={[-0.1, 0.14, 0]} r={0.11} h={0.34} c="#d9b45a" s={[1, 1, 0.55]} r2={[0, 0, 0.18]} />
    <Cyl p={[-0.065, 0.3, 0]} r={0.035} h={0.05} c="#c2262c" rot={[0, 0, 0.18]} />
  </G>
);
// 40. KucingWarung — sleeping cat, breathing
export const KucingWarung: React.FC<P10 & { c?: string }> = ({ t = 0, c = "#e86a17", ...props }) => {
  const br = 1 + breath(t, 7.7) * 0.03;
  return (<G {...props}>
    <Sph p={[0, 0.11, 0]} r={0.19} c={c} s={[1.25 * br, 0.62 * br, 0.95]} />
    <Sph p={[0.2, 0.13, 0.05]} r={0.11} c={c} />
    <Cone p={[0.15, 0.25, 0.0]} r={0.04} h={0.08} c={c} />
    <Cone p={[0.25, 0.25, 0.1]} r={0.04} h={0.08} c={c} />
    <Tor p={[-0.22, 0.08, 0.1]} r={0.13} tube={0.03} c={c} arc={Math.PI * 1.2} r2={[Math.PI / 2, 0, 0.6]} />
    <Box p={[0.26, 0.14, 0.13]} s={[0.05, 0.012, 0.012]} c="#5a3226" />
  </G>);
};
// 41. SendokSayur — big ladle held / resting
export const SendokSayur: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.22, 0]} r={0.016} h={0.44} c="#8a8f96" />
    <Sph p={[0, 0.0, 0]} r={0.085} c="#c8ccd2" s={[1, 0.5, 1]} />
    <Cyl p={[0, 0.025, 0]} r={0.07} h={0.012} c="#c98a3a" />
  </G>
);
// 42. UangLimaRibu — banknote
export const UangLimaRibu: React.FC<P10> = (props) => {
  const tex = ctex("uang5rb", 320, 160, (g, w, h) => {
    g.fillStyle = "#c9a86a"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#8a6a34"; g.lineWidth = 3; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = "#5a4218"; g.font = "bold 54px sans-serif"; g.textAlign = "center";
    g.fillText("Rp5.000", w / 2, 98);
  });
  return (<G {...props}>
    <Box p={[0, 0.006, -0.003]} s={[0.3, 0.012, 0.15]} c="#b8985a" />
    <Card tex={tex} w={0.29} h={0.145} p={[0, 0.013, 0]} r={[-Math.PI / 2, 0, 0]} />
  </G>);
};
// 43. TikarLesehan
export const TikarLesehan: React.FC<P10 & { w?: number; d?: number }> = ({ w = 2.2, d = 1.5, ...props }) => {
  const tex = ctex("tikar10", 512, 384, (g, W, H) => {
    const cols = ["#2e7a3a", "#e8d9b0", "#c96a3a", "#e8d9b0"];
    const cw = W / 12, ch = H / 9;
    for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) { g.fillStyle = cols[(i + j) % 4]; g.fillRect(i * cw, j * ch, cw, ch); }
  });
  return (<G {...props}><mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[w, d]} /><meshStandardMaterial map={tex} roughness={0.95} /></mesh></G>);
};
// 44. AntreanTali — queue rope between posts
export const AntreanTali: React.FC<P10 & { w?: number }> = ({ w = 2.2, t = 0, ...props }) => {
  const sag = 0.16 + lagSway(t, 1.9, 0) * 0.012;
  return (<G {...props}>
    {[-w / 2, w / 2].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 0.45, 0]} r={0.03} h={0.9} c="#8a8f96" />
        <Sph p={[x, 0.93, 0]} r={0.05} c="#c9a227" />
        <Cyl p={[x, 0.03, 0]} r={0.14} h={0.06} c="#3a3f4a" />
      </group>
    ))}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x0 = -w / 2 + (i * w) / 6, x1 = -w / 2 + ((i + 1) * w) / 6;
      const y0 = 0.88 - Math.sin((i / 6) * Math.PI) * sag;
      const y1 = 0.88 - Math.sin(((i + 1) / 6) * Math.PI) * sag;
      const len = Math.hypot(x1 - x0, y1 - y0);
      return <Cyl key={i} p={[(x0 + x1) / 2, (y0 + y1) / 2, 0]} r={0.022} h={len} c="#c2262c"
        rot={[0, 0, Math.PI / 2 + Math.atan2(y1 - y0, x1 - x0)]} />;
    })}
  </G>);
};
// 45. CelanaDalam — the gossip gag prop (also on jemuran)
export const CelanaDalam: React.FC<P10> = (props) => (
  <G {...props}>
    <Box p={[0, 0.2, 0]} s={[0.36, 0.32, 0.025]} c="#f2f2f2" />
    <Box p={[0, 0.34, 0.015]} s={[0.36, 0.06, 0.008]} c="#c2262c" />
    <Box p={[-0.1, 0.0, 0]} s={[0.14, 0.1, 0.025]} c="#f2f2f2" />
    <Box p={[0.1, 0.0, 0]} s={[0.14, 0.1, 0.025]} c="#f2f2f2" />
  </G>
);
// 46. ToplesSambalMeja — table chili jar w/ spoon
export const ToplesSambalMeja: React.FC<P10> = (props) => (
  <G {...props}>
    <Cyl p={[0, 0.06, 0]} r={0.055} h={0.12} c="#dfe8e4" opacity={0.45} />
    <Cyl p={[0, 0.05, 0]} r={0.048} h={0.09} c="#a81c1c" />
    <Cyl p={[0.04, 0.13, 0]} r={0.006} h={0.11} c="#a8adb4" rot={[0, 0, -0.4]} />
  </G>
);
