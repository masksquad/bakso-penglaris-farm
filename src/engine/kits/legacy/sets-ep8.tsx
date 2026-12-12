// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep8/sets.tsx
// Episode 8 sets (Kucing Oren): Bu Tini's warung on a kampung street, the
// kampung road, and the empty gudang (outside + inside). Layout locks in
// ~/workspace/shorts/kucing-oren/CONSISTENCY.md:
//  - warung stall RIGHT-BACK, houses LEFT, dirt road in front
//  - gudang door on the RIGHT of its front face, hinge on the door's left
//  - gudang interior: sacks LEFT, crates RIGHT, hay pile CENTRE-BACK
import React from "react";
import { Box, Cyl, Ground, Lamp, House, Tree, Sign, Roof } from "./base";
import { painted, planks, sky } from "./tex";
import type { Look } from "./stage-compat";
import { dayLook, indoorLook } from "./sets-ep5";
import { Fish, Sack, Crate, HayPile } from "./props-ep8";

export const kampungLook = (): Look => ({ ...dayLook(), aperture: 0, saturation: 1.18 });
export const goldenLook = (): Look => ({
  ...dayLook(), aperture: 0, saturation: 1.22, vignette: 0.52,
  sky: sky("#3a6ab0", "#e8a56a", "#ffd9a0", "#f7c489"),
  sun: { pos: [11, 6.5, 10], color: "#ffc07a", intensity: 3.1, shadow: 30 },
});
export const gudangIntLook = (): Look => ({ ...indoorLook(), aperture: 0, exposure: 1.28, vignette: 0.55 });

// ---------- the warung street ----------
export const WarungSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#8a7350", [18, 18], 400)} size={160} />
    <Box size={[7.5, 0.07, 46]} pos={[0.3, 0.035, 2]} color="#a89061" shadow={false} />
    {/* --- the stall, RIGHT-BACK (lock) --- */}
    <group position={[2.4, 0, -2.6]}>
      {[-1.7, 1.7].map((x, i) => <Cyl key={i} r={0.07} h={2.9} pos={[x, 1.45, 0.9]} color="#6a4a2c" />)}
      {[-1.7, 1.7].map((x, i) => <Cyl key={i + 4} r={0.07} h={3.3} pos={[x, 1.65, -0.9]} color="#6a4a2c" />)}
      {/* sloped terracotta slab roof — the prism Roof renders as a dark
          navy slab from the front, so the warung gets a simple seng slab */}
      <Box size={[4.4, 0.09, 3.1]} pos={[0, 3.52, 0.1]} color="#b06a4a" rot={[-0.15, 0, 0]} />
      <Cyl r={0.055} h={4.4} pos={[0, 3.72, -0.62]} color="#8a4f33" rot={[0, 0, Math.PI / 2]} />
      <Box size={[3.9, 2.2, 0.15]} pos={[0, 1.1, -0.95]} map={planks("#96683c", [2, 1])} />
      {/* counter + fish tray */}
      <Box size={[3.5, 0.95, 1.05]} pos={[0, 0.48, 0.55]} map={planks("#8a6844", [2, 1])} />
      <Box size={[1.6, 0.09, 0.62]} pos={[-0.7, 1.0, 0.55]} color="#5f4a30" />
      {[-1.25, -0.85, -0.45, -0.05].map((x, i) => <Fish key={i} pos={[x + 0.62, 1.10, 0.55]} s={0.92} rot={[0, 0.06 * (i - 1.5), 0]} />)}
      {/* jars on the back shelf */}
      <Box size={[3.2, 0.08, 0.4]} pos={[0, 1.72, -0.78]} color="#6a4a2c" />
      {[0.9, 1.35, 1.8].map((x, i) => <Cyl key={i} r={0.13} h={0.34} pos={[x, 1.93, -0.78]} color={["#c9d4c2", "#d9c9a8", "#b8c9d4"][i]} />)}
      {/* hanging packets on a bar */}
      <Cyl r={0.03} h={3.3} pos={[0, 2.28, 0.95]} color="#4a3826" rot={[0, 0, Math.PI / 2]} />
      {[-1.2, -0.6, 0.1, 0.75, 1.3].map((x, i) => (
        <Box key={i} size={[0.20, 0.30, 0.045]} pos={[x, 2.05, 0.95]} color={["#c2262e", "#e8a41c", "#3f7a3a", "#2e5aa8", "#e8e0cc"][i]} />
      ))}
      <Sign lines={["WARUNG", "BU TINI"]} pos={[0, 2.78, 1.02]} w={2.3} h={0.72} bg="#274435" fg="#f2e8c9" />
      {/* side crate + a bucket */}
      <Crate pos={[-2.15, 0, 0.75]} s={0.9} />
      <Cyl r={0.24} h={0.42} pos={[2.05, 0.21, 0.8]} color="#7a4a3a" />
    </group>
    {/* --- houses LEFT (lock) --- */}
    <House pos={[-6.2, 0, -4.5]} w={4.4} h={4.9} d={4.4} rotY={0.14} brick="#9b6a35" door="#2c4a34" />
    <House pos={[-7.0, 0, 2.2]} w={3.8} h={4.4} d={4.0} rotY={-0.1} brick="#8a5a38" door="#203a5c" />
    <House pos={[-5.6, 0, -10.5]} w={4.0} h={4.6} d={4.2} rotY={0.3} brick="#7a4a3a" door="#33241a" />
    {/* bamboo fence + tree + laundry + plants (lived-in) */}
    {[-1.2, -0.4, 0.4, 1.2].map((z, i) => <Box key={i} size={[0.09, 1.0, 0.7]} pos={[-4.1, 0.5, z - 2]} color="#a8895a" />)}
    <Box size={[0.06, 0.08, 3.6]} pos={[-4.1, 0.92, -0.8]} color="#8a6f45" />
    <Tree pos={[-4.8, 0, -7.5]} s={0.95} canopy="#42663a" />
    <Cyl r={0.05} h={2.4} pos={[-4.6, 1.2, 4.6]} color="#5a4630" />
    <Cyl r={0.05} h={2.4} pos={[-2.6, 1.2, 4.6]} color="#5a4630" />
    <Box size={[2.05, 0.05, 0.03]} pos={[-3.6, 2.15, 4.6]} color="#8a7f68" />
    {[[-4.15, "#c95d63"], [-3.55, "#e8e0cc"], [-2.95, "#5a7a9c"]].map(([x, c], i) => (
      <Box key={i} size={[0.55, 0.75, 0.03]} pos={[x as number, 1.78, 4.6]} color={c as string} />
    ))}
    {[[-3.2, 0.8], [-5.4, -1.4], [4.9, 1.8], [-3.6, -3.4]].map(([x, z], i) => (
      <Cyl key={i} r={0.16} h={0.3} pos={[x, 0.15, z]} color="#7a4a30" />
    ))}
    {[[-3.2, 0.8], [-5.4, -1.4], [4.9, 1.8], [-3.6, -3.4]].map(([x, z], i) => (
      <Box key={i} size={[0.42, 0.3, 0.42]} pos={[x, 0.42, z]} color="#4a7038" />
    ))}
    {children}
  </group>
);

// ---------- the kampung road (the follow) ----------
export const RoadSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#7d6a45", [18, 18], 400)} size={200} />
    <Box size={[4.6, 0.07, 62]} pos={[0, 0.035, -12]} color="#a89061" shadow={false} />
    <House pos={[-6.4, 0, -5]} w={4.2} h={4.8} d={4.4} rotY={0.12} brick="#8a5a38" door="#2c4a34" />
    <House pos={[6.6, 0, -9]} w={4.0} h={4.5} d={4.2} rotY={-0.14} brick="#9b6a35" door="#203a5c" />
    {/* dressing BEHIND the group's start (visible when S3's camera looks back up the road) */}
    <House pos={[-6.8, 0, 7]} w={4.0} h={4.6} d={4.2} rotY={0.18} brick="#96603a" door="#203a5c" />
    <House pos={[7.0, 0, 10]} w={4.2} h={4.7} d={4.3} rotY={-0.16} brick="#8a5a38" door="#2c4a34" />
    <House pos={[-7.2, 0, 15]} w={3.8} h={4.4} d={4.0} rotY={0.1} brick="#7a4a3a" door="#33241a" />
    <Tree pos={[5.2, 0, 5]} s={0.95} canopy="#476b3a" />
    <Tree pos={[-5.0, 0, 11]} s={0.9} canopy="#3f6034" />
    <House pos={[-6.8, 0, -15]} w={3.8} h={4.4} d={4.0} rotY={0.06} brick="#7a4a3a" door="#33241a" />
    <House pos={[6.4, 0, -19]} w={4.3} h={4.9} d={4.4} rotY={-0.08} brick="#96603a" door="#2c4a34" />
    <Tree pos={[-4.6, 0, -11]} s={0.9} canopy="#3f6034" />
    <Tree pos={[4.8, 0, -15.5]} s={1.0} canopy="#476b3a" />
    <Tree pos={[-4.9, 0, -21]} s={0.85} canopy="#42663a" />
    {[-8, -13, -18].map((z, i) => (
      <group key={i} position={[-3.1, 0, z]}>
        {[-1.05, -0.35, 0.35, 1.05].map((dz, j) => <Box key={j} size={[0.08, 0.9, 0.14]} pos={[0, 0.45, dz]} color="#a8895a" />)}
        <Box size={[0.06, 0.09, 2.5]} pos={[0, 0.78, 0]} color="#8a6f45" />
        <Box size={[0.06, 0.09, 2.5]} pos={[0, 0.38, 0]} color="#8a6f45" />
      </group>
    ))}
    {[4, 9].map((z, i) => (
      <group key={i + 20} position={[-3.1, 0, z]}>
        {[-1.05, -0.35, 0.35, 1.05].map((dz, j) => <Box key={j} size={[0.08, 0.9, 0.14]} pos={[0, 0.45, dz]} color="#a8895a" />)}
        <Box size={[0.06, 0.09, 2.5]} pos={[0, 0.78, 0]} color="#8a6f45" />
        <Box size={[0.06, 0.09, 2.5]} pos={[0, 0.38, 0]} color="#8a6f45" />
      </group>
    ))}
    {[-6, -11, -16].map((z, i) => (
      <group key={i + 9} position={[3.1, 0, z]}>
        {[-1.05, -0.35, 0.35, 1.05].map((dz, j) => <Box key={j} size={[0.08, 0.9, 0.14]} pos={[0, 0.45, dz]} color="#9a7c4e" />)}
        <Box size={[0.06, 0.09, 2.5]} pos={[0, 0.78, 0]} color="#7d6238" />
        <Box size={[0.06, 0.09, 2.5]} pos={[0, 0.38, 0]} color="#7d6238" />
      </group>
    ))}
    {/* the gudang, far ahead-left — where the road leads */}
    <group position={[-4.6, 0, -27]} scale={0.8}>
      <Box size={[7, 4.2, 6]} pos={[0, 2.1, 0]} map={planks("#6e5136", [3, 2])} />
      <Roof w={7.8} d={6.8} h={1.1} pos={[0, 4.25, 0]} color="#8a8172" />
    </group>
    {children}
  </group>
);

// ---------- the gudang, outside ----------
// LOCK: door on the RIGHT of the front face (world x +0.9 area), hinge on
// the door's LEFT edge, door ajar.
export const GudangExtSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={painted("#84744e", [18, 18], 400)} size={160} />
    <group position={[-1.2, 0, -6]}>
      <Box size={[7, 4.2, 6]} pos={[0, 2.1, 0]} map={planks("#6e5136", [3, 2])} />
      <Roof w={7.9} d={6.9} h={1.15} pos={[0, 4.28, 0]} color="#8a8172" />
      {/* door, RIGHT of the front face, hinged on its left edge, ajar */}
      <group position={[0.15, 0, 3.02]} rotation={[0, -0.62, 0]}>
        <Box size={[1.5, 2.7, 0.1]} pos={[0.75, 1.35, 0]} map={planks("#86603a", [1, 2])} />
        <Box size={[0.09, 0.09, 0.14]} pos={[1.32, 1.3, 0.06]} color="#c9a227" />
      </group>
      <Box size={[1.1, 0.9, 0.12]} pos={[-1.9, 2.9, 3.02]} color="#2e2a24" />
    </group>
    <Sack pos={[-4.6, 0, -2.2]} />
    <Sack pos={[-4.0, 0, -1.5]} s={0.85} color="#8f7a54" />
    <Crate pos={[3.1, 0, -2.6]} rotY={0.3} />
    <Crate pos={[3.2, 0.72, -2.7]} s={0.8} rotY={-0.2} />
    <Cyl r={0.36} h={0.8} pos={[4.3, 0.36, -1.9]} color="#d9b968" rot={[0, 0, Math.PI / 2]} seg={14} />
    <Tree pos={[-6.4, 0, -3.5]} s={0.9} canopy="#3f6034" />
    <House pos={[7.6, 0, -8]} w={3.6} h={4.3} d={3.8} rotY={-0.25} brick="#8a5a38" door="#203a5c" />
    {children}
  </group>
);

// ---------- the gudang, inside ----------
// LOCK: sacks LEFT, crates RIGHT, hay pile CENTRE-BACK (the puppies' bed),
// daylight spilling from the door on the RIGHT.
export const GudangIntSet: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <Ground map={planks("#5f4630", [3, 3])} size={60} />
    <Box size={[13, 6.5, 0.35]} pos={[0, 3.25, -4.6]} map={planks("#54401f", [4, 2])} />
    <Box size={[0.35, 6.5, 11]} pos={[-5.6, 3.25, 0]} map={planks("#4e3a1e", [3, 2])} />
    <Box size={[0.35, 6.5, 11]} pos={[5.6, 3.25, 0]} map={planks("#4e3a1e", [3, 2])} />
    <Box size={[13, 0.3, 11]} pos={[0, 5.6, 0]} color="#3c2c17" />
    {/* sacks LEFT */}
    <Sack pos={[-3.9, 0, -2.9]} />
    <Sack pos={[-3.1, 0, -3.3]} s={0.9} color="#8f7a54" />
    <Sack pos={[-3.6, 0.78, -3.0]} s={0.8} color="#97835e" />
    <Sack pos={[-4.4, 0, -1.6]} s={0.85} />
    {/* crates RIGHT */}
    <Crate pos={[3.6, 0, -2.8]} rotY={0.2} />
    <Crate pos={[3.7, 0.72, -2.9]} s={0.85} rotY={-0.15} />
    <Crate pos={[4.3, 0, -1.7]} s={0.9} rotY={0.4} />
    {/* hay pile CENTRE-BACK */}
    <HayPile pos={[0, 0, -2.7]} s={1.15} />
    <HayPile pos={[-1.5, 0, -2.2]} s={0.6} />
    {/* the door gap, RIGHT: bright slit + lamp glow */}
    <Box size={[1.5, 3.0, 0.1]} pos={[3.4, 1.5, 3.4]} color="#ffe9bb" shadow={false} />
    <Lamp pos={[3.1, 0, 2.2]} light={7} dist={10} />
    {children}
  </group>
);
