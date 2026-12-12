// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep7/sets.tsx
// Episode 7 sets (Krakatau 1883): an ISLAND volcano in the middle of the
// Sunda Strait (sea on all sides, faint Java/Sumatra coastlines on the
// horizons), the ash-covered strait, the Java-coast village the tsunami
// hits, a telegraph office, a red-sky European street, and the modern
// monitoring shore. Geography per CONSISTENCY.md (Sunpeb 2026-12-07).
import React from "react";
import { Box, Cyl, Ground, Lamp, House, Tree, PalmTree, Snow } from "./base";
import { painted, water, cobbles, planks, wallpaper, sky } from "./tex";
import type { Look } from "./stage-compat";
import { dayLook, indoorLook } from "./sets-ep5";
import { volcanoLook } from "./sets-ep6";
import { Volcano, Coastline, MonitorMast } from "./props-ep7";

export { dayLook, indoorLook };

// ---------- looks ----------
export const islandLook = (): Look => ({
  ...volcanoLook(),
  sky: sky("#3d5a7a", "#7d99b5", "#cfd4c2", "#9db3c4"),
  fog: "#a8b0a0", fogNear: 45, fogFar: 190,
  sun: { pos: [16, 20, 12], color: "#f0d9ae", intensity: 2.3, shadow: 34 },
  saturation: 0.98,
});
export const eruptLook = (): Look => ({
  ...volcanoLook(),
  sky: sky("#2e2c30", "#5c4a3e", "#a8763e", "#6e5a4a"),
  fog: "#7a6a58", fogNear: 38, fogFar: 170,
  sun: { pos: [10, 14, 8], color: "#e8a05c", intensity: 1.7, shadow: 30 },
  saturation: 0.88, vignette: 0.62,
});
export const ashLook = (): Look => ({
  ...volcanoLook(),
  sky: sky("#4a4a4c", "#6e6c66", "#9a968c", "#7e7a72"),
  fog: "#8a867e", fogNear: 30, fogFar: 130,
  sun: { pos: [8, 14, 6], color: "#cfc8b8", intensity: 1.7, shadow: 24 },
  saturation: 0.55, exposure: 1.06,
});
export const coastLook = (): Look => ({
  ...dayLook(),
  sky: sky("#3d5a7a", "#7d99b5", "#d8dfc8", "#9db3c4"),
  fog: "#aebba6", fogNear: 42, fogFar: 180,
});
export const redSkyLook = (): Look => ({
  ...volcanoLook(),
  sky: sky("#5c1620", "#a02c22", "#e07a2a", "#7e2430"),
  fog: "#8a4438", fogNear: 34, fogFar: 150,
  sun: { pos: [6, 7, -20], color: "#ff7a3a", intensity: 1.5, shadow: 26 },
  hemi: { sky: "#c96a4a", ground: "#3a2426", intensity: 0.8 },
  saturation: 0.92, vignette: 0.6,
});
export const coldLook = (): Look => ({
  ...dayLook(),
  sky: sky("#4c5a6a", "#77879a", "#b9c2cc", "#93a2b2"),
  fog: "#9aa6b2", fogNear: 36, fogFar: 150,
  sun: { pos: [-10, 13, 8], color: "#cfd8e2", intensity: 1.2, shadow: 24 },
  saturation: 0.6,
});
export const telegraphLook = (): Look => ({
  ...indoorLook(),
  sky: sky("#2c2620", "#4a3d2e", "#6e5a40", "#54452e"),
});
export const munchLook = (): Look => ({
  ...volcanoLook(),
  sky: sky("#6e1a24", "#b8351f", "#e88a3a", "#8c2a30"),
  fog: "#96604a", fogNear: 30, fogFar: 140,
  sun: { pos: [-8, 10, 10], color: "#f0b27a", intensity: 1.3, shadow: 22 },
  hemi: { sky: "#d89a6a", ground: "#3c2a24", intensity: 0.75 },
  saturation: 0.8, vignette: 0.62,
});
export const modernLook = (): Look => ({
  ...dayLook(),
  sky: sky("#35608a", "#7fa8c9", "#d5e4ee", "#a8c4da"),
  fog: "#b3c6d2", fogNear: 48, fogFar: 200,
});

// ---------- S1/S2: the island alone in the strait ----------
// LOCK: island disc centred (0,0,-4), volcano at (0,2,-8) — h 26, r 16,
// ~15x a person. Sea on ALL sides; faint coastlines on both horizons;
// two fisher huts + palms on the island's own shore (screen-left).
export const IslandSet: React.FC<{ grey?: number; children?: React.ReactNode }> = ({ grey = 0, children }) => (
  <group>
    <Ground map={water(grey ? "#5a5c58" : "#2e5a74", [10, 10])} size={280} />
    <Cyl r={24} r2={28} h={2} pos={[0, 1, -5]} color={grey ? "#6e6a60" : "#77684e"} seg={36} />
    <Volcano pos={[0, 1.8, -9]} h={26} r={11.5} seed={7} grey={grey} />
    <House pos={[-13.5, 2, 3]} w={3.4} h={4.2} d={3.8} rotY={0.35} brick="#8a5a38" door="#2c4a34" />
    <House pos={[-15.5, 2, -0.5]} w={3.0} h={3.9} d={3.4} rotY={0.1} brick="#7a4c30" door="#203a5c" />
    <PalmTree pos={[-11, 2, 6.5]} s={0.95} />
    <PalmTree pos={[-16.5, 2, 2.5]} s={0.8} lean={-0.14} />
    <PalmTree pos={[10, 2, 5]} s={0.85} lean={0.1} />
    <Tree pos={[12.5, 2, 0]} s={0.8} canopy="#3f6034" />
    <Coastline pos={[-52, 0, -78]} w={90} rotY={0.12} />
    <Coastline pos={[55, 0, -72]} w={80} rotY={-0.1} />
    {children}
  </group>
);

// ---------- S3: the stump — what was left of the island ----------
// Same island, volcano builder at stump scale (h 8, r 13, ash grey),
// smoking over a grey ash sea.
export const StumpSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={water("#5a5c58", [10, 10])} size={280} />
    <Cyl r={15} r2={18} h={2} pos={[0, 1, -4]} color="#6e6a60" seg={36} />
    <Volcano pos={[0, 1.6, -8]} h={10} r={10.5} seed={11} grey={0.85} rocks={0} />
    <Coastline pos={[-52, 0, -78]} w={90} rotY={0.12} />
    <Coastline pos={[55, 0, -72]} w={80} rotY={-0.1} />
    <Snow count={500} area={[46, 12, 36]} center={[0, 3, -2]} speed={0.5} size={0.09} />
    {children}
  </group>
);

// ---------- S4: the ash sea — ships in the strait, stump behind-left ----------
export const AshSeaSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={water("#5f6058", [10, 10])} size={280} />
    <group position={[-21, 0, -34]} scale={0.62}>
      <Cyl r={15} r2={18} h={2} pos={[0, 1, -4]} color="#6e6a60" seg={30} />
      <Volcano pos={[0, 1.6, -8]} h={10} r={10.5} seed={11} grey={0.85} rocks={0} />
    </group>
    <Coastline pos={[58, 0, -66]} w={85} rotY={-0.14} />
    <Snow count={800} area={[44, 12, 34]} center={[0, 3, -2]} speed={0.6} size={0.085} />
    {children}
  </group>
);

// ---------- S5/S7/S8: the Java-coast village ----------
// LOCK: land + houses screen-LEFT (x -3..-10), open sea screen-RIGHT
// (x > 3). The wave comes from the right. Jetty reaches into the sea.
export const CoastSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#7a7a52", [18, 18], 400)} size={240} />
    <Box size={[130, 0.12, 90]} pos={[68, 0.04, -5]} map={water("#2e5a74", [8, 8])} shadow={false} />
    <Box size={[7.5, 0.1, 30]} pos={[0.5, 0.05, -2]} color="#a89468" shadow={false} />
    <House pos={[-6.2, 0, -3.5]} w={4.2} h={4.8} d={4.6} rotY={0.12} brick="#8a4a30" door="#203a5c" />
    <House pos={[-7.8, 0, 2.8]} w={3.6} h={4.4} d={4.2} rotY={-0.15} brick="#9b6a35" door="#4a2c14" />
    <House pos={[-4.6, 0, -8.5]} w={3.8} h={4.5} d={4.2} rotY={0.3} brick="#7a4a3a" door="#2c4a34" />
    <House pos={[-9.5, 0, -7.5]} w={3.2} h={4.1} d={3.8} rotY={0.05} brick="#96603a" door="#33241a" />
    <PalmTree pos={[-3.4, 0, 1.5]} s={0.95} />
    <PalmTree pos={[-8.8, 0, 5.2]} s={0.85} lean={-0.12} />
    <Tree pos={[-5.5, 0, -12]} s={0.85} canopy="#42663a" />
    {/* jetty: planks + posts reaching into the sea */}
    <Box size={[5.5, 0.14, 1.1]} pos={[4.6, 0.55, 1.8]} map={planks("#6a4a2c", [2, 1])} />
    {[2.6, 6.6].map((x, i) => <Cyl key={i} r={0.09} h={1.1} pos={[x, 0.05, 1.35]} color="#4a3826" />)}
    {[2.6, 6.6].map((x, i) => <Cyl key={i + 9} r={0.09} h={1.1} pos={[x, 0.05, 2.25]} color="#4a3826" />)}
    {/* yard dressing: baskets, firewood, a drying net pole */}
    <Cyl r={0.48} h={0.65} pos={[-5.2, 0.33, 3.6]} color="#8a6a42" />
    <Cyl r={0.4} h={0.55} pos={[-4.5, 0.28, 4.1]} color="#7a5a34" />
    <Box size={[1.5, 0.45, 0.45]} pos={[-7.2, 0.23, 4.6]} color="#5a3a22" />
    <Cyl r={0.05} h={2.6} pos={[-2.8, 1.3, 5.4]} color="#5a4630" />
    <Cyl r={0.05} h={2.6} pos={[-0.9, 1.3, 5.4]} color="#5a4630" />
    <Box size={[1.95, 0.06, 0.03]} pos={[-1.85, 2.2, 5.4]} color="#8a7f68" />
    <Box size={[1.95, 0.06, 0.03]} pos={[-1.85, 1.55, 5.4]} color="#8a7f68" />
    <Box size={[1.95, 0.06, 0.03]} pos={[-1.85, 0.9, 5.4]} color="#8a7f68" />
    {children}
  </group>
);

// ---------- S7 extra: the huge dim red sun over the strait ----------
export const RedSun: React.FC = () => (
  <mesh position={[10, 6.5, -60]}>
    <circleGeometry args={[5.2, 28]} />
    <meshStandardMaterial color="#d43a1e" emissive="#c22e12" emissiveIntensity={1.1} roughness={1} />
  </mesh>
);

// ---------- S6: the telegraph office ----------
// LOCK: desk centre; operator sits screen-RIGHT of the desk; door on the
// RIGHT wall (handle on its left edge, from the room's view); window on
// the BACK wall left half; clock + office sign on the back wall.
export const TelegraphSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={planks("#5a3a22", [2, 2])} size={80} />
    <Box size={[17, 9, 0.4]} pos={[0, 4.5, -6.6]} map={wallpaper("#5e4a34", "#6b563e", [3, 1])} />
    <Box size={[0.4, 9, 15]} pos={[-7.2, 4.5, 0]} map={wallpaper("#54402c", "#5f4a34", [3, 1])} />
    <Box size={[0.4, 9, 15]} pos={[7.2, 4.5, 0]} map={wallpaper("#54402c", "#5f4a34", [3, 1])} />
    {/* window, back wall left — daylight + a glimpse of masts outside */}
    <Box size={[2.5, 3.1, 0.15]} pos={[-3.6, 3.6, -6.35]} color="#cfe0ea" />
    <Box size={[2.7, 0.14, 0.2]} pos={[-3.6, 5.2, -6.3]} color="#e8dcc0" />
    <Box size={[2.7, 0.14, 0.2]} pos={[-3.6, 2.0, -6.3]} color="#e8dcc0" />
    <Box size={[0.14, 3.3, 0.2]} pos={[-3.6, 3.6, -6.3]} color="#e8dcc0" />
    {/* door, RIGHT wall */}
    <Box size={[0.24, 3.6, 2.0]} pos={[6.95, 1.8, -2.5]} color="#3a2c1a" />
    <Box size={[0.12, 0.13, 0.13]} pos={[6.8, 1.6, -3.3]} color="#c9a227" />
    {/* the desk, centre */}
    <Box size={[5.6, 0.18, 2.2]} pos={[0, 0.82, -1.4]} map={planks("#4a2c14", [1, 1])} />
    {[-2.6, 2.6].map((x, i) => <Box key={i} size={[0.18, 0.82, 2.0]} pos={[x, 0.41, -1.4]} color="#3a2410" />)}
    <Lamp pos={[-4.6, 0, -1.4]} light={5} dist={9} />
    <Lamp pos={[4.8, 0, -2.8]} light={4} dist={8} />
    {/* cable coils + a spare battery jar on the floor */}
    <Cyl r={0.5} h={0.35} pos={[-4.2, 0.18, -3.6]} color="#2c2622" />
    <Cyl r={0.42} h={0.3} pos={[-4.2, 0.5, -3.6]} color="#37302a" />
    <Cyl r={0.28} h={0.6} pos={[4.4, 0.3, -4.4]} color="#5c6a58" />
    {children}
  </group>
);

// ---------- S9: a European street under the red sky ----------
export const EuropeSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={cobbles("#6e6258", [6, 6])} size={160} />
    <House pos={[-7.5, 0, -6]} w={6} h={10} d={7} rotY={0.22} brick="#7a5a48" door="#2e2622" lit={0.75} />
    <House pos={[7.5, 0, -7]} w={6.4} h={11} d={7} rotY={-0.2} brick="#6e5646" door="#2e2622" lit={0.75} />
    <House pos={[-8.5, 0, -14]} w={5.4} h={9} d={6} rotY={0.1} brick="#83644e" door="#2e2622" lit={0.6} />
    <House pos={[8.5, 0, -15]} w={5.6} h={9.5} d={6} rotY={-0.08} brick="#77604e" door="#2e2622" lit={0.6} />
    <Lamp pos={[-3.4, 0, -3.5]} light={6} dist={11} />
    <Lamp pos={[3.6, 0, -9]} light={6} dist={11} />
    <Tree pos={[-4.6, 0, -11]} s={0.8} canopy="#4a4632" />
    {children}
  </group>
);

// ---------- S10/S11: the modern monitoring shore ----------
// LOCK: rocky Java-coast shore in front; Anak Krakatau island centre-
// back IN the strait (h 9, r 6, grey-young); hut + mast screen-RIGHT.
export const ModernSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#6e6255", [18, 18], 400)} size={260} />
    <Box size={[240, 0.12, 120]} pos={[0, 0.02, -66]} map={water("#2a5d7c", [10, 10])} shadow={false} />
    <Box size={[60, 0.14, 7]} pos={[0, 0.05, -3.5]} color="#8a7c62" shadow={false} />
    <group position={[0, 0, -38]}>
      <Cyl r={8.6} r2={11} h={1.3} pos={[0, 0.65, 0]} color="#5e584c" seg={30} />
      <Volcano pos={[0, 1.2, -2]} h={10} r={6} seed={21} grey={0.35} rocks={6} />
    </group>
    <House pos={[6.8, 0, -1]} w={3.6} h={4.3} d={4} rotY={-0.3} brick="#9aa0a4" door="#31435c" lit={0.4} />
    <MonitorMast pos={[4.6, 0, 1.8]} />
    {[[-3.5, 1.2, 0.9], [-5.2, 0.4, 0.6], [2.8, 2.6, 0.7], [-1.8, 3.4, 0.5]].map(([x, z, s], i) => (
      <mesh key={i} position={[x, 0.2, z]} scale={s} castShadow>
        <dodecahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial color="#5a5348" roughness={1} flatShading />
      </mesh>
    ))}
    <Coastline pos={[-58, 0, -70]} w={85} rotY={0.16} />
    {children}
  </group>
);
