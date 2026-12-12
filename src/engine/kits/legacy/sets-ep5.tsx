// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep5/sets.tsx
// Episode 5 sets: palace room, constitution book, VP office, MPR hall, press stage,
// cabinet room, street + billboard, living room, lineup & prop-sheet stages.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl, Ground, Sign, Lamp } from "./base";
import { painted, planks, sky } from "./tex";
import type { Look, V3 } from "./stage-compat";

// Wide banner with its own fitted canvas (the kit Sign texture clips long lines)
export const Banner: React.FC<{ text: string; pos: V3; w?: number; bg?: string; fg?: string; ink?: number }> = ({ text, pos, w = 8, bg = "#f0ead6", fg = "#8c1f28", ink = 1 }) => {
  const t = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 2048; c.height = 256;
    const g = c.getContext("2d")!;
    g.fillStyle = bg; g.fillRect(0, 0, 2048, 256);
    g.strokeStyle = fg; g.lineWidth = 10 * ink; g.strokeRect(20, 20, 2008, 216);
    g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    const fs = Math.min(150, 1900 / (text.length * 0.60));
    g.font = `900 ${fs}px Arial`;
    g.fillText(text, 1024, 134);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }, [text, bg, fg, ink]);
  return <mesh position={pos} castShadow><boxGeometry args={[w, w / 8, 0.1]} /><meshStandardMaterial map={t} roughness={0.85} /></mesh>;
};
import { BenderaRI, KursiBesar, KursiRapat, MejaPanjang, MejaPimpinan, DeretKursi, MejaWapres, KalenderBesar, JamDinding, KaranganBunga, MobilDinas, TVBerita, Baliho } from "./props-ep5";

// ---------- looks (same measured grade family as the other episodes) ----------
export const dayLook = (): Look => ({
  sky: sky("#2f6fd6", "#6fa6f0", "#cfe2ff", "#ffffff"),
  fog: "#b9cdf2", fogNear: 38, fogFar: 170,
  sun: { pos: [16, 15, 12], color: "#ffd9a6", intensity: 3.4, shadow: 30 },
  hemi: { sky: "#a8c8ff", ground: "#5a4a86", intensity: 1.05 },
  ambient: 0.1, exposure: 1.06, aperture: 0.35, warm: "#ffb070", cool: "#5546c8", vignette: 0.45, saturation: 1.22,
});
export const indoorLook = (): Look => ({
  fog: "#241a12", fogNear: 15, fogFar: 52,
  sun: { pos: [4, 10, 7], color: "#ffd2a0", intensity: 1.6, shadow: 14 },
  hemi: { sky: "#ffcf96", ground: "#40304e", intensity: 0.85 },
  ambient: 0.14, exposure: 1.35, aperture: 0.5, warm: "#ffa040", cool: "#52389e", vignette: 0.7, saturation: 1.15,
});
export const somberLook = (): Look => ({
  sky: sky("#46536a", "#6d7f9a", "#a9b6c8", "#ccd5e2"),
  fog: "#8b99ad", fogNear: 30, fogFar: 140,
  sun: { pos: [-10, 16, 10], color: "#d5dce8", intensity: 1.5, shadow: 26 },
  hemi: { sky: "#93a5bd", ground: "#3c3a5e", intensity: 0.8 },
  ambient: 0.14, exposure: 1.02, aperture: 0.35, warm: "#d8b28a", cool: "#46539e", vignette: 0.6, saturation: 0.95,
});
export const nightLook = (): Look => ({
  sky: sky("#0d1530", "#1d2c55", "#31498a", "#42599e", true),
  fog: "#131c38", fogNear: 26, fogFar: 120,
  sun: { pos: [-8, 18, 6], color: "#b9c8ff", intensity: 0.9, shadow: 26 },
  hemi: { sky: "#5a6ea8", ground: "#2c2144", intensity: 0.55 },
  ambient: 0.12, exposure: 1.15, aperture: 0.4, warm: "#ffb070", cool: "#3c46a0", vignette: 0.6, saturation: 1.1,
});

// a carpeted palace floor + paneled back wall, reused by the indoor sets
const Room: React.FC<{ w?: number; wall?: string; floor?: string; children?: React.ReactNode }> = ({ w = 30, wall = "#4c3a2a", floor = "#7a2e35", children }) => (
  <group>
    <Ground map={painted(floor, [16, 16], 300)} size={80} />
    <Box size={[w, 9, 0.4]} pos={[0, 4.5, -6.5]} map={painted(wall, [10, 3], 400)} />
    <Box size={[w, 0.5, 0.5]} pos={[0, 8.6, -6.4]} color="#c9a227" />
    {children}
  </group>
);

// ---------- S1/S7: two great chairs, one flag — the empty-seat beats ----------
export const IstanaSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room>
    <Box size={[13, 0.14, 6]} pos={[0, 0.07, -2.6]} color="#5e1f26" />
    <KursiBesar pos={[-1.7, 0.14, -3.4]} color="#7a1f28" />
    <KursiBesar pos={[1.7, 0.14, -3.4]} color="#5e4a68" />
    <BenderaRI pos={[4.6, 0, -4.6]} h={5.6} />
    <BenderaRI pos={[-4.6, 0, -4.6]} h={5.6} />
    {children}
  </Room>
);

// ---------- S2/S8: the giant constitution book ----------
export const BukuBesar: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#5e4a68", [14, 14], 300)} size={70} />
    <group position={[0, 0, -3]} rotation={[-0.35, 0, 0]}>
      <Box size={[5.4, 0.5, 3.9]} pos={[0, 1.5, 0]} color="#5e1f26" />
      <Box size={[5.0, 0.34, 3.5]} pos={[0, 1.72, 0]} color="#f6f1e0" />
      <Sign lines={["UUD", "1945"]} pos={[0, 1.78, 1.78]} w={2.2} h={1.1} bg="#5e1f26" fg="#e8c45a" />
    </group>
    <Lamp pos={[-4.5, 0, 0.5]} />
    <Lamp pos={[4.5, 0, 0.5]} />
    {children}
  </group>
);

// ---------- S3: the VP's office (desk, nameplate, the letter) ----------
export const KantorWapres: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room wall="#3d4a3a">
    <MejaWapres pos={[0, 0, -3.2]} />
    <JamDinding pos={[3.4, 3.4, -6.2]} hour={9} />
    {children}
  </Room>
);

// ---------- S4/S14/S16: the MPR assembly hall ----------
export const MprHall: React.FC<{ children?: React.ReactNode; calDays?: number }> = ({ children, calDays }) => (
  <group>
    <Ground map={painted("#6e2a30", [16, 16], 300)} size={90} />
    <Box size={[34, 11, 0.4]} pos={[0, 5.5, -9]} map={painted("#433020", [12, 4], 400)} />
    <Box size={[34, 0.5, 0.5]} pos={[0, 10.2, -8.9]} color="#c9a227" />
    <MejaPimpinan pos={[0, 0.55, -6.4]} />
    <Box size={[12, 0.55, 3.4]} pos={[0, 0.27, -6.2]} color="#4c3421" />
    {[-3.4, -1.7, 0, 1.7, 3.4].map((x, i) => <KursiRapat key={i} pos={[x, 0.55, -7.3]} color="#5e4a68" />)}
    <DeretKursi pos={[0, 0, -2.6]} n={7} />
    <DeretKursi pos={[0, 0, 0.6]} n={7} color="#7a3542" />
    <DeretKursi pos={[0, 0, 3.8]} n={7} />
    <BenderaRI pos={[-6.4, 0, -7.6]} h={6.0} />
    <BenderaRI pos={[6.4, 0, -7.6]} h={6.0} />
    {calDays ? <KalenderBesar pos={[3.6, 0, -5.4]} rotY={-0.2} days={calDays} /> : null}
    {children}
  </group>
);

// ---------- S5: officials lounging (deadline? what deadline?) ----------
export const LoungeSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room wall="#54432c" floor="#5d6e8c">
    <Box size={[4.6, 0.75, 1.5]} pos={[0, 0.37, -3.4]} color="#7a4a34" />
    <Box size={[4.6, 0.9, 0.35]} pos={[0, 1.1, -4.05]} color="#7a4a34" />
    {[-1.9, 1.9].map((x, i) => <Box key={i} size={[0.35, 0.55, 1.4]} pos={[x, 0.85, -3.4]} color="#6b3d2a" />)}
    <Box size={[1.7, 0.45, 0.8]} pos={[0, 0.22, -1.7]} map={planks("#4a2c14", [1, 1])} />
    <JamDinding pos={[-3.6, 3.2, -6.2]} hour={4} />
    <KalenderBesar pos={[4.3, 0, -4.4]} rotY={-0.35} days={60} />
    {children}
  </Room>
);

// ---------- S6: the somber beat — gate, half-mast flag, flower boards, official car ----------
export const GerbangSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#5a6068", [18, 18], 300)} size={90} />
    <Box size={[16, 3.4, 0.5]} pos={[0, 1.7, -8]} color="#3c4048" />
    {[-7.6, 7.6].map((x, i) => <Box key={i} size={[0.7, 4.6, 0.7]} pos={[x, 2.3, -8]} color="#4c5058" />)}
    <Sign lines={["ISTANA"]} pos={[0, 3.9, -7.9]} w={3.4} h={0.8} bg="#26262e" fg="#e8c45a" />
    <BenderaRI pos={[0, 0, -5.4]} h={7.2} halfMast />
    <KaranganBunga pos={[-3.9, 0, -3.4]} rotY={0.25} from="RAKYAT" />
    <KaranganBunga pos={[3.9, 0, -3.4]} rotY={-0.25} from="WARGA" />
    <KaranganBunga pos={[-5.6, 0, -1.4]} rotY={0.5} from="TETANGGA" />
    {children}
  </group>
);

// ---------- S9/S10: press stage — THREE podiums, one banner ----------
export const PressSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#31456a", [16, 16], 300)} size={80} />
    <Box size={[26, 7.6, 0.4]} pos={[0, 3.8, -5.6]} map={painted("#22355a", [10, 3], 400)} />
    <Banner text="KONFERENSI PERS" pos={[0, 5.7, -5.35]} w={8.4} />
    <Box size={[15, 0.3, 7]} pos={[0, 0.15, -1.6]} color="#5e1f26" />
    <BenderaRI pos={[-6.8, 0, -4.8]} h={5.4} />
    <BenderaRI pos={[6.8, 0, -4.8]} h={5.4} />
    {children}
  </group>
);

// ---------- S11: the signing desk (one document, three pens) ----------
export const SigningSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room wall="#3a3f4a">
    <MejaPanjang pos={[0, 0, -2.6]} w={7.2} />
    {children}
  </Room>
);

// ---------- S12: cabinet room — long table, ONE middle chair ----------
export const CabinetSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room wall="#433020">
    <MejaPanjang pos={[0, 0, -2.2]} w={8.6} />
    <KursiBesar pos={[0, 0, -3.6]} color="#7a1f28" />
    {[-3.4, -1.8, 1.8, 3.4].map((x, i) => <KursiRapat key={i} pos={[x, 0, -3.55]} color="#5e4a68" />)}
    {[-2.6, 2.6].map((x, i) => <KursiRapat key={i} pos={[x, 0, -0.9]} rotY={Math.PI} color="#5e4a68" />)}
    <BenderaRI pos={[-5.6, 0, -5.2]} h={5.2} />
    <BenderaRI pos={[5.6, 0, -5.2]} h={5.2} />
    {children}
  </Room>
);

// ---------- S13: state-visit carpet (three hosts, one confused guest) ----------
export const DiplomatSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room floor="#7a2e35">
    <Box size={[3.4, 0.06, 12]} pos={[0, 0.03, 0.5]} color="#8c1f28" />
    <BenderaRI pos={[-3.4, 0, -4.8]} h={5.4} />
    <BenderaRI pos={[3.4, 0, -4.8]} h={5.4} />
    {children}
  </Room>
);

// ---------- S15: the two-ticket wall ----------
export const PosterWallSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room wall="#31456a" floor="#4c5058">
    {children}
  </Room>
);

// ---------- S18: street with billboards (one up, one down, one rolled) ----------
export const BillboardSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#6a6f66", [18, 18], 500)} size={100} />
    <Box size={[60, 0.06, 5]} pos={[0, 0.03, 3.4]} color="#3f434a" />
    <Baliho pos={[-1.6, 0, -4.2]} state="up" num="02" />
    <Baliho pos={[-9.5, 0, -6.5]} rotY={0.4} state="down" num="01" />
    <Baliho pos={[7.8, 0, -2.2]} rotY={-0.3} state="rolled" />
    {/* crate stack the worker stands on, next to the ladder */}
    <Box size={[0.95, 0.95, 0.95]} pos={[2.55, 0.48, -3.15]} color="#8a6a42" />
    <Box size={[0.75, 0.75, 0.75]} pos={[2.55, 1.33, -3.15]} color="#9a7a4e" />
    {/* ladder against the fresh billboard */}
    <group position={[2.6, 0, -3.4]} rotation={[0, 0, 0.0]}>
      {[-0.35, 0.35].map((x, i) => <Box key={i} size={[0.07, 4.6, 0.07]} pos={[x, 2.3, 0]} rot={[0.28, 0, 0]} color="#8a8f98" />)}
      {[0.7, 1.4, 2.1, 2.8, 3.5, 4.2].map((y, i) => <Box key={i} size={[0.72, 0.05, 0.05]} pos={[0, y, -Math.sin(0.28) * (y / 2) * 0.5 + 0.28]} color="#8a8f98" />)}
    </group>
    {children}
  </group>
);

// ---------- S19: living room, TV breaking news, one baffled voter ----------
export const LivingRoomSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Room wall="#6e5136" floor="#7a5a34">
    <TVBerita pos={[0, 0, -4.4]} headline="ADA PRESIDEN BARU?!" />
    <Box size={[3.6, 0.7, 1.3]} pos={[0, 0.35, -0.6]} color="#5d6e8c" />
    <Box size={[3.6, 0.8, 0.3]} pos={[0, 1.0, -1.2]} color="#5d6e8c" />
    {children}
  </Room>
);

// ---------- S20/S21: the plaza — one chair, everybody wants it ----------
export const PlazaSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#7a7466", [18, 18], 500)} size={100} />
    <Box size={[10, 0.35, 7]} pos={[0, 0.17, -2.6]} color="#8c8578" />
    <KursiBesar pos={[0, 0.35, -3.2]} color="#7a1f28" />
    <BenderaRI pos={[-4.8, 0, -5]} h={5.6} />
    <BenderaRI pos={[4.8, 0, -5]} h={5.6} />
    {children}
  </group>
);

// ---------- lineup stage (character approval still) ----------
export const LineupStage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#8a8578", [16, 16], 400)} size={90} />
    <Box size={[30, 13, 0.4]} pos={[0, 6.5, -7]} map={painted("#31456a", [12, 4], 400)} />
    <Banner text="TRIUMVIRAT — CAST BARU" pos={[0, 7.6, -6.75]} w={9.0} fg="#26262e" />
    <Box size={[11.5, 0.55, 3.2]} pos={[0, 0.27, -3.0]} color="#5e4a68" />
    <Box size={[13, 0.1, 10]} pos={[0, 0.05, 0.6]} color="#6e685c" />
    {children}
  </group>
);

// ---------- prop-sheet stage ----------
export const PropStage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#8a8578", [16, 16], 400)} size={110} />
    <Box size={[36, 11, 0.4]} pos={[0, 5.5, -9]} map={painted("#3d4a3a", [12, 4], 400)} />
    <Banner text="KIT PROPERTI — TRIUMVIRAT" pos={[0, 9.4, -8.75]} w={10.5} fg="#26262e" />
    {children}
  </group>
);
