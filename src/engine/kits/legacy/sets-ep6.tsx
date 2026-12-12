// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep6/sets.tsx
// Episode 6 sets (Tambora 1815): volcano + Sumbawa village, snowy New England,
// Villa Diodati exterior + interior, Drais stable. Looks reuse the ep5 grade
// family; engravingLook is the lemo-opuscar vintage-engraving treatment for the
// 1816 Europe scenes (sepia, low saturation, hatch-textured walls).
import React from "react";
import * as THREE from "three";
import { Box, Cyl, Ground, Sign, Lamp, House, Tree, PalmTree, Snow, Rain, Fire, Window, RainClouds } from "./base";
import { painted, planks, sky, snowGround, water, wallpaper } from "./tex";
import type { Look, V3 } from "./stage-compat";
import { dayLook, indoorLook, somberLook, nightLook } from "./sets-ep5";
import { Banner } from "./sets-ep5";
import { VolcanoCone, AshPlume, HatchBackdrop, DeadCrops, StableSet } from "./props-ep6";

export { dayLook, indoorLook, somberLook, nightLook };

// ---------- looks ----------
export const volcanoLook = (): Look => ({
  sky: sky("#3d4a63", "#6d7f9a", "#b9a68e", "#8a7f6e"),
  fog: "#8a8074", fogNear: 30, fogFar: 150,
  sun: { pos: [14, 18, 10], color: "#e8c9a0", intensity: 2.2, shadow: 30 },
  hemi: { sky: "#a8b8d0", ground: "#4a3a30", intensity: 0.9 },
  ambient: 0.12, exposure: 1.05, aperture: 0.35, warm: "#d8a06a", cool: "#4a4a8a", vignette: 0.55, saturation: 0.9,
});
export const snowLook = (): Look => ({
  sky: sky("#5a6f8f", "#8a9dbd", "#cfd8e8", "#e8eef8"),
  fog: "#b9c4d6", fogNear: 30, fogFar: 140,
  sun: { pos: [-12, 16, 8], color: "#e8eef8", intensity: 1.6, shadow: 26 },
  hemi: { sky: "#b9c8e8", ground: "#5a5a7a", intensity: 0.9 },
  ambient: 0.16, exposure: 1.08, aperture: 0.35, warm: "#d8c9a8", cool: "#4a5a9e", vignette: 0.5, saturation: 0.85,
});
// lemo-opuscar vintage engraving: sepia paper light, saturation crushed, warm shadows
export const engravingLook = (): Look => ({
  sky: sky("#8a7a5a", "#a89878", "#d8c9a8", "#e8dcc0"),
  fog: "#b8a888", fogNear: 26, fogFar: 130,
  sun: { pos: [6, 12, 8], color: "#e8cf9e", intensity: 1.0, shadow: 20 },
  hemi: { sky: "#d8c9a8", ground: "#4a3a28", intensity: 0.7 },
  ambient: 0.14, exposure: 1.0, aperture: 0.45, warm: "#c9a25a", cool: "#5a4a3a", vignette: 0.65, saturation: 0.55,
});
export const rainLook = (): Look => ({
  sky: sky("#3a4456", "#5a6a80", "#8a99ad", "#a8b6c8"),
  fog: "#6a7688", fogNear: 28, fogFar: 130,
  sun: { pos: [-8, 16, 10], color: "#c9d5e8", intensity: 1.3, shadow: 24 },
  hemi: { sky: "#93a5bd", ground: "#3c3a4a", intensity: 0.75 },
  ambient: 0.14, exposure: 1.0, aperture: 0.4, warm: "#c9a25a", cool: "#46539e", vignette: 0.6, saturation: 0.8,
});

// ---------- S1/S2: Tambora cone + Sumbawa village at its base ----------
// LOCK: cone centred x=0, crater rim z=-6; village screen-left at the cone's base.
// SCALE LOCK (QA round 7): cone h=24, r=7.5 — the mountain DWARFS the village.
// Houses are SMALL cottages (h 4.2–4.8 walls, ~7.5–8 total incl. roof+chimney),
// set in the foreground-left OUTSIDE the cone footprint (r 7.5 + half-diagonal).
// Mountain >> houses >> people, peak always in frame.
export const VolcanoSet: React.FC<{ plume?: number; children?: React.ReactNode }> = ({ plume = 0, children }) => (
  <group>
    <Ground map={painted("#5a4a34", [18, 18], 400)} size={110} />
    <VolcanoCone pos={[0, 0, -6]} h={24} r={7.5} />
    {plume > 0 ? <group position={[0, 23.6, -6]} scale={1.2}><AshPlume pos={[0, 0, 0]} t={plume} /></group> : null}
    {/* Sumbawa village, screen-left at the cone's base — small cottages, lived-in, never bare */}
    <House pos={[-5.2, 0, 4.2]} w={4.0} h={4.8} d={4.4} rotY={0.15} brick="#8a4a30" door="#203a5c" />
    <House pos={[-6.6, 0, 2.2]} w={3.4} h={4.4} d={4.0} rotY={-0.2} brick="#9b6a35" door="#4a2c14" />
    <House pos={[-3.8, 0, 5.0]} w={3.4} h={4.2} d={4.0} rotY={0.4} brick="#7a4a3a" door="#2c4a34" />
    <PalmTree pos={[-7.2, 0, 3.0]} s={0.9} />
    <PalmTree pos={[-3.2, 0, 5.6]} s={0.8} lean={-0.1} />
    <Tree pos={[1.5, 0, 4.5]} s={0.8} />
    {/* fences, baskets, firewood — the yard dressing */}
    <Box size={[3.2, 0.08, 0.08]} pos={[-6.2, 0.55, 6.0]} color="#6a4a2c" />
    <Box size={[0.08, 0.08, 2.4]} pos={[-4.8, 0.55, 5.0]} color="#6a4a2c" />
    <Cyl r={0.5} h={0.7} pos={[-7.4, 0.35, 5.6]} color="#8a6a42" />
    <Cyl r={0.42} h={0.6} pos={[-6.8, 0.3, 5.8]} color="#7a5a34" />
    <Box size={[1.6, 0.5, 0.5]} pos={[-4.0, 0.25, 6.2]} color="#5a3a22" />
    {children}
  </group>
);

// ---------- S3: the two-cone comparison (Tambora vs Krakatau) ----------
// SCALE LOCK (QA round 7): Tambora h=20 r=7 vs Krakatau h=7 r=3 —
// ~2.9x taller, ~11x the volume, matching the "10X KRAKATAU" card at a glance.
// Krakatau sits further back (z=-12) so the two footprints never intersect.
export const CompareSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#6a5a44", [18, 18], 400)} size={100} />
    <VolcanoCone pos={[-2.5, 0, -6]} h={20} r={7} />
    <VolcanoCone pos={[6, 0, -12]} h={7} r={3} />
    <Sign lines={["TAMBORA", "1815"]} pos={[-2.5, 0.35, 1.5]} w={2.2} h={0.9} bg="#26262e" fg="#f0ead6" />
    <Sign lines={["KRAKATAU", "1883"]} pos={[6, 0.35, -5]} w={2.2} h={0.9} bg="#26262e" fg="#f0ead6" />
    {children}
  </group>
);

// ---------- S6: the somber empty village (no graphic content) ----------
export const EmptyVillageSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#5a5148", [18, 18], 400)} size={100} />
    <House pos={[-6.5, 0, -2]} w={5} h={6.4} d={6} rotY={0.1} brick="#7a5a48" door="#3a3230" lit={0} />
    <House pos={[5.8, 0, -2.6]} w={4.6} h={5.8} d={5.4} rotY={-0.15} brick="#6e5646" door="#3a3230" lit={0} />
    <House pos={[0.5, 0, -4.5]} w={4.2} h={5.4} d={5} rotY={0.05} brick="#74604e" door="#3a3230" lit={0} />
    <Tree pos={[-3.2, 0, 0.5]} s={0.8} canopy="#5a4a34" />
    <Tree pos={[3.4, 0, 0.8]} s={0.7} canopy="#54462f" />
    {/* a lone half-mast pole + one abandoned basket */}
    <Cyl r={0.07} h={6.5} pos={[-1.6, 3.25, -1.2]} color="#3a3230" />
    <Box size={[1.1, 0.7, 0.06]} pos={[-1.6, 4.6, -1.2]} color="#8c8578" />
    <Cyl r={0.45} h={0.6} pos={[2.2, 0.3, 1.4]} color="#7a5a34" />
    {children}
  </group>
);

// ---------- S7/S8: New England, June snow + dead crops ----------
export const SnowFarmSet: React.FC<{ dead?: boolean; children?: React.ReactNode }> = ({ dead, children }) => (
  <group>
    <Ground map={snowGround([4, 4])} size={110} />
    <Snow count={900} area={[40, 14, 34]} center={[0, 2, -2]} speed={0.9} size={0.1} />
    <House pos={[-3.6, 0, -5]} w={4.2} h={5.5} d={5} rotY={0.2} brick="#8a5a44" door="#203a5c" />
    <Tree pos={[-1.8, 0, -3.5]} s={0.7} canopy="#7a8a9a" />
    <Tree pos={[6.2, 0, -2.5]} s={0.7} canopy="#7a8a9a" />
    <Box size={[1.6, 0.9, 1.2]} pos={[1.6, 0.45, -0.5]} color="#6a4a2c" />
    {dead ? <DeadCrops pos={[0, 0, 2.6]} n={9} /> : null}
    {children}
  </group>
);

// ---------- S9: Villa Diodati exterior, Lake Geneva, rain ----------
// LOCK: villa facade faces the lake (camera side), lake strip in front, rain falling.
export const VillaExteriorSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#5a6a52", [18, 18], 400)} size={110} />
    <Box size={[60, 0.06, 9]} pos={[0, 0.03, 4.5]} map={water("#3a5a6a", [2, 2])} />
    <House pos={[0, 0, -5.5]} w={9} h={11} d={8} rotY={0} brick="#c9b896" door="#3a2c1a" lit={0.9} />
    <House pos={[-8.5, 0, -4.5]} w={5} h={7} d={6} rotY={0.3} brick="#b8a888" door="#3a2c1a" lit={0.7} />
    <Tree pos={[-5.5, 0, -2.5]} s={0.9} canopy="#3a5a34" />
    <Tree pos={[6.8, 0, -3]} s={0.85} canopy="#3a5a34" />
    <Rain count={1400} area={[44, 18, 36]} center={[0, 4, 0]} speed={2.6} />
    <RainClouds y={13} spread={34} n={8} dark="#3a4456" />
    {children}
  </group>
);

// ---------- S10–S14: Villa Diodati interior ----------
// LOCK: door on the LEFT wall, handle on the door's RIGHT side; fireplace on the
// RIGHT wall; long table centre; window on the BACK wall showing rain + lake.
// Mary always sits screen-left at the table, Byron screen-right by the fireplace.
export const VillaSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={planks("#5a3a22", [2, 2])} size={80} />
    {/* back wall with hatch texture (engraving) + window showing rain and lake */}
    {/* NOTE: HatchBackdrop's mesh sits at h/2 inside its group, so group y=0
        puts the panel at 0..8 — group y=4 left the lower wall bare and the
        sky showed through as a white rectangle (QA rounds 1–3). */}
    <HatchBackdrop pos={[0, 0, -6.6]} w={16} h={8} />
    <Window w={2.6} h={3.2} pos={[-3.2, 3.4, -6.3]} lit={false} frame="#e8dcc0" />
    <Window w={2.6} h={3.2} pos={[3.2, 3.4, -6.3]} lit={false} frame="#e8dcc0" />
    {/* left wall + DOOR (handle on the door's right side, from the room's view) */}
    <Box size={[0.4, 8, 16]} pos={[-7, 4, 0]} map={wallpaper("#6e4a34", "#7a5540", [3, 1])} />
    <Box size={[0.24, 3.4, 1.9]} pos={[-6.75, 1.7, -2]} color="#3a2c1a" />
    <Box size={[0.1, 0.12, 0.12]} pos={[-6.6, 1.55, -1.25]} color="#c9a227" />
    {/* right wall + FIREPLACE */}
    <Box size={[0.4, 8, 16]} pos={[7, 4, 0]} map={wallpaper("#6e4a34", "#7a5540", [3, 1])} />
    <Box size={[0.7, 3.2, 3.4]} pos={[6.6, 1.6, 0.5]} color="#5a4a3a" />
    <Box size={[0.9, 1.6, 2.2]} pos={[6.5, 0.8, 0.5]} color="#2c2018" />
    <Fire pos={[6.3, 0.4, 0.5]} scale={1.1} light={10} />
    {/* long table, centre, with candles + books + manuscript */}
    <Box size={[6.4, 0.18, 2.4]} pos={[0, 0.78, -1.2]} map={planks("#4a2c14", [1, 1])} />
    {[-2.9, 2.9].map((x, i) => <Box key={i} size={[0.18, 0.78, 2.2]} pos={[x, 0.39, -1.2]} color="#3a2410" />)}
    <Lamp pos={[-4.4, 0, -1.2]} light={5} dist={9} />
    <Lamp pos={[4.4, 0, -1.2]} light={5} dist={9} />
    <Box size={[0.9, 0.12, 0.65]} pos={[-2.6, 0.93, -1.9]} color="#7a1f28" />
    <Box size={[0.8, 0.1, 0.6]} pos={[1.3, 0.92, -0.9]} color="#f6f1e0" />
    {children}
  </group>
);

// ---------- S15: Drais's stable ----------
export const DraisSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#6a5a44", [18, 18], 400)} size={100} />
    <StableSet pos={[-3.5, 0, -3]} />
    <House pos={[6.5, 0, -4]} w={5} h={6.4} d={6} rotY={-0.25} brick="#9b6a35" door="#3a2c1a" />
    <Tree pos={[4.6, 0, -3.5]} s={0.7} canopy="#5a6a3a" />
    {children}
  </group>
);

// ---------- lineup stage (character approval still) ----------
export const LineupStage: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#8a8578", [16, 16], 400)} size={90} />
    <Box size={[30, 13, 0.4]} pos={[0, 6.5, -7]} map={painted("#31456a", [12, 4], 400)} />
    <Banner text="TAMBORA — CAST BARU" pos={[0, 6.2, -6.75]} w={9.0} fg="#26262e" />
    <Box size={[11.5, 0.55, 3.2]} pos={[0, 0.27, -3.0]} color="#5e4a68" />
    <Box size={[13, 0.1, 10]} pos={[0, 0.05, 0.6]} color="#6e685c" />
    {children}
  </group>
);
