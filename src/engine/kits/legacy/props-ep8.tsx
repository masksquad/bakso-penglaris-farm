// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep8/kit8.tsx
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
// ep8 kit: animated 3D animal rigs (cat + puppies) with distance-driven
// planted-feet gait, plus the small props the script names (fish, broom,
// sacks, crates, hay). Animals face +Z at rotY 0; a path sets position AND
// yaw from the travel direction, and the leg phase comes from the distance
// travelled (phase = distance / stride), so feet plant instead of skating.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Box, Cyl } from "./base";
import type { V3 } from "./stage-compat";

export type AnimalPath = { from: V3; to: V3; start?: number; end?: number };
export type FurSet = { fur: string; dark: string; cream: string };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- a single fish (built along +X, head at +X) ----------
export const Fish: React.FC<{ pos: V3; s?: number; rot?: V3 }> = ({ pos, s = 1, rot = [0, 0, 0] }) => (
  <group position={pos} rotation={rot} scale={s}>
    <Box size={[0.30, 0.11, 0.05]} pos={[0, 0, 0]} color="#aebfc4" />
    <Box size={[0.30, 0.045, 0.052]} pos={[0, 0.035, 0]} color="#5f8296" />
    <Box size={[0.10, 0.13, 0.02]} pos={[-0.19, 0, 0]} color="#7fa0ae" rot={[0, 0, 0.5]} />
    <Box size={[0.10, 0.13, 0.02]} pos={[-0.19, 0, 0]} color="#7fa0ae" rot={[0, 0, -0.5]} />
    <Box size={[0.035, 0.035, 0.056]} pos={[0.11, 0.02, 0]} color="#1c1a18" />
  </group>
);

// ---------- one leg, pivoting at the hip ----------
const Leg: React.FC<{ pos: V3; swing: number; len: number; w: number; fur: string; cream: string; fold?: number }> = ({ pos, swing, len, w, fur, cream, fold = 0 }) => (
  <group position={pos} rotation={[swing + fold, 0, 0]}>
    <Box size={[w, len, w]} pos={[0, -len / 2, 0]} color={fur} />
    <Box size={[w * 1.05, 0.045, w * 1.7]} pos={[0, -len + 0.02, 0.02]} color={cream} />
  </group>
);

export type AnimalProps = {
  pos: V3; rotY?: number; path?: AnimalPath;
  mode?: "walk" | "sneak" | "stand" | "sit" | "eat";
  kind: "cat" | "puppy"; fur: FurSet;
  skinny?: boolean; tornEar?: boolean; carry?: boolean;
  seed?: number; s?: number;
};

export const Animal: React.FC<AnimalProps> = ({ pos, rotY = 0, path, mode = "stand", kind, fur, skinny = false, tornEar = false, carry = false, seed = 0, s = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  let p = pos, yaw = rotY, dist = 0, moving = false;
  if (path) {
    const st = path.start ?? 0, en = path.end ?? st + 3;
    const k = clamp01((t - st) / Math.max(0.01, en - st));
    p = [lerp(path.from[0], path.to[0], k), lerp(path.from[1], path.to[1], k), lerp(path.from[2], path.to[2], k)];
    const dx = path.to[0] - path.from[0], dz = path.to[2] - path.from[2];
    dist = k * Math.hypot(dx, dz);
    yaw = Math.atan2(dx, dz);
    moving = k > 0 && k < 1;
  }
  const isCat = kind === "cat";
  const stride = isCat ? 0.26 : 0.15;
  const phase = (dist / stride) * Math.PI + seed;
  const amp = moving ? (mode === "sneak" ? 0.42 : 0.55) : 0;
  const sw = (off: number) => Math.sin(phase + off) * amp;
  // dims
  const bodyL = isCat ? 0.58 : 0.48, bodyH = isCat ? 0.25 : 0.19;
  const bodyW = (isCat ? 0.27 : 0.21) * (skinny ? 0.68 : 1);
  const legLen = isCat ? 0.30 : 0.21, legW = isCat ? 0.06 : 0.045;
  const hipY = legLen + bodyH * 0.28;
  const bodyY = legLen + bodyH / 2 - 0.02;
  const headS = isCat ? 1 : 1.16; // puppies: bigger heads, but still puppies
  const headY = bodyY + bodyH * 0.42, headZ = bodyL / 2 + 0.06;
  const bob = moving ? Math.abs(Math.sin(phase)) * 0.018 : 0;
  const wobble = !isCat ? Math.sin(t * 2.3 + seed * 2.1) * 0.05 : 0; // weak puppy sway
  const sneakDrop = mode === "sneak" ? 0.055 : 0;
  const sit = mode === "sit";
  const eat = mode === "eat";
  const headPitch = eat ? 0.38 + Math.sin(t * 5 + seed * 3) * 0.10 : mode === "sneak" ? 0.22 : 0;
  const tailWag = eat || sit ? Math.sin(t * (isCat ? 2.2 : 7) + seed * 2) * 0.22 : Math.sin(t * 1.7 + seed) * 0.1;
  return (
    <group position={[p[0], p[1], p[2]]} rotation={[0, yaw, 0]} scale={s}>
      <group position={[0, bob - sneakDrop, 0]} rotation={[sit ? -0.27 : mode === "sneak" ? 0.07 : 0, 0, wobble]}>
        {/* body */}
        <Box size={[bodyW, bodyH, bodyL]} pos={[0, sit ? bodyY + 0.05 : bodyY, 0]} color={fur.fur} />
        {isCat && [-0.15, 0.02, 0.19].map((z, i) => (
          <Box key={i} size={[bodyW + 0.012, 0.055, 0.07]} pos={[0, bodyY + bodyH / 2 - 0.01, z]} color={fur.dark} />
        ))}
        {skinny && [-0.07, 0.01, 0.09].map((z, i) => (
          <React.Fragment key={i}>
            <Box size={[0.014, bodyH * 0.52, 0.028]} pos={[bodyW / 2 + 0.002, bodyY, z]} color={fur.dark} />
            <Box size={[0.014, bodyH * 0.52, 0.028]} pos={[-bodyW / 2 - 0.002, bodyY, z]} color={fur.dark} />
          </React.Fragment>
        ))}
        {/* cream chest */}
        <Box size={[bodyW * 0.8, bodyH * 0.7, 0.09]} pos={[0, bodyY - 0.02, bodyL / 2 - 0.02]} color={fur.cream} />
        {/* legs: diagonal pairs share a phase (planted-feet gait) */}
        <Leg pos={[bodyW * 0.32, hipY, bodyL * 0.33]} swing={sw(0)} len={legLen} w={legW} fur={fur.fur} cream={fur.cream} />
        <Leg pos={[-bodyW * 0.32, hipY, bodyL * 0.33]} swing={sw(Math.PI)} len={legLen} w={legW} fur={fur.fur} cream={fur.cream} />
        <Leg pos={[bodyW * 0.32, hipY, -bodyL * 0.33]} swing={sw(Math.PI)} len={legLen} w={legW} fur={fur.fur} cream={fur.cream} fold={sit ? -1.35 : 0} />
        <Leg pos={[-bodyW * 0.32, hipY, -bodyL * 0.33]} swing={sw(0)} len={legLen} w={legW} fur={fur.fur} cream={fur.cream} fold={sit ? -1.35 : 0} />
        {/* tail */}
        <group position={[0, bodyY + 0.05, -bodyL / 2]} rotation={[sit ? -0.5 : -0.75, tailWag, 0]}>
          <Box size={[0.055, 0.055, 0.30]} pos={[0, 0.05, -0.13]} color={fur.fur} />
          <Box size={[0.05, 0.05, 0.10]} pos={[0, 0.10, -0.30]} color={fur.dark} />
        </group>
        {/* head */}
        <group position={[0, headY + (eat ? -0.05 : 0), headZ]} rotation={[headPitch, 0, 0]} scale={headS}>
          <Box size={[0.27, 0.24, 0.25]} pos={[0, 0, 0]} color={fur.fur} />
          <Box size={[0.16, 0.10, 0.09]} pos={[0, -0.055, 0.14]} color={fur.cream} />
          <Box size={[0.05, 0.032, 0.025]} pos={[0, -0.015, 0.19]} color="#d96a7a" />
          <Box size={[0.045, 0.062, 0.02]} pos={[0.066, 0.035, 0.128]} color="#241708" />
          <Box size={[0.045, 0.062, 0.02]} pos={[-0.066, 0.035, 0.128]} color="#241708" />
          {isCat ? (
            <>
              {/* flat triangular-ish ears (cones read as funnels — boxes only) */}
              <Box size={[0.10, 0.16, 0.035]} pos={[0.088, 0.185, 0]} color={fur.fur} rot={[0, 0, -0.14]} />
              {/* TORN left ear: shorter + tilted + a notch — Oren's signature */}
              <group position={[-0.088, tornEar ? 0.148 : 0.185, 0]} rotation={[0, 0, tornEar ? 0.5 : 0.14]}>
                <Box size={[0.10, tornEar ? 0.09 : 0.16, 0.035]} pos={[0, 0, 0]} color={fur.fur} />
                {tornEar ? <Box size={[0.05, 0.045, 0.04]} pos={[0.045, 0.055, 0]} color={fur.cream} /> : null}
              </group>
              {[-0.05, 0, 0.05].map((x, i) => (
                <Box key={i} size={[0.028, 0.07, 0.02]} pos={[x, 0.125, 0.10]} color={fur.dark} />
              ))}
            </>
          ) : (
            <>
              {/* floppy puppy ears */}
              <Box size={[0.045, 0.12, 0.09]} pos={[0.145, -0.03, 0]} color={fur.dark} rot={[0, 0, 0.35]} />
              <Box size={[0.045, 0.12, 0.09]} pos={[-0.145, -0.03, 0]} color={fur.dark} rot={[0, 0, -0.35]} />
            </>
          )}
          {carry && <Fish pos={[0, -0.10, 0.24]} s={0.95} rot={[0, 0.35, 0.12]} />}
        </group>
      </group>
    </group>
  );
};

// ---------- sapu lidi (broom): stick handle + a fan of thin lidi sticks ----------
export const Broom: React.FC<{ pos: V3; sweep?: number; seed?: number }> = ({ pos, sweep = 0, seed = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const a = sweep ? Math.sin(t * 9 + seed) * 0.30 * sweep : 0;
  return (
    <group position={pos} rotation={[0.15, 0, a]}>
      <Cyl r={0.026} h={1.30} pos={[0, 1.02, 0]} color="#8a6a42" />
      <Box size={[0.10, 0.09, 0.07]} pos={[0, 0.42, 0]} color="#7a4a2c" />
      {[-0.30, -0.15, 0, 0.15, 0.30].map((r, i) => (
        <Box key={i} size={[0.034, 0.52, 0.034]} pos={[Math.sin(r) * 0.16, 0.16, 0]} color="#c9a86a" rot={[0, 0, r]} />
      ))}
    </group>
  );
};

// ---------- gudang props ----------
export const Sack: React.FC<{ pos: V3; s?: number; color?: string }> = ({ pos, s = 1, color = "#a08b62" }) => (
  <group position={pos} scale={s}>
    <Cyl r={0.30} r2={0.36} h={0.78} pos={[0, 0.39, 0]} color={color} seg={12} />
    <Cyl r={0.13} r2={0.2} h={0.16} pos={[0, 0.84, 0]} color={color} seg={10} />
  </group>
);
export const Crate: React.FC<{ pos: V3; s?: number; rotY?: number }> = ({ pos, s = 1, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]} scale={s}>
    <Box size={[0.72, 0.72, 0.72]} pos={[0, 0.36, 0]} map={undefined} color="#8a6844" />
    <Box size={[0.78, 0.07, 0.78]} pos={[0, 0.68, 0]} color="#75552f" />
    <Box size={[0.78, 0.07, 0.78]} pos={[0, 0.06, 0]} color="#75552f" />
  </group>
);
export const HayPile: React.FC<{ pos: V3; s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    {/* squashed-sphere mounds read as hay; stacked frusta read as bowls */}
    <mesh position={[0, 0.02, 0]} scale={[2.3, 0.85, 2.1]} castShadow receiveShadow>
      <sphereGeometry args={[0.5, 14, 10]} />
      <meshStandardMaterial color="#d9b968" roughness={1} />
    </mesh>
    <mesh position={[0.22, 0.32, 0.08]} scale={[1.5, 0.58, 1.4]} castShadow>
      <sphereGeometry args={[0.5, 12, 9]} />
      <meshStandardMaterial color="#e5c878" roughness={1} />
    </mesh>
    {[[0.5, 0.1, 0.3], [-0.45, 0.08, 0.4], [0.1, 0.12, -0.5], [-0.2, 0.06, -0.2]].map(([x, y, z], i) => (
      <Box key={i} size={[0.5, 0.035, 0.06]} pos={[x, y + 0.45, z]} color="#c9a44e" rot={[0, i * 0.9, 0.12]} />
    ))}
  </group>
);
// a fish laid out on a small woven mat (the daily fish, S9/S10)
export const PlateFish: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <Cyl r={0.34} h={0.035} pos={[0, 0.02, 0]} color="#d9c08a" seg={18} />
    <Fish pos={[0, 0.08, 0]} s={1.0} rot={[0, 0.5, 0]} />
  </group>
);
