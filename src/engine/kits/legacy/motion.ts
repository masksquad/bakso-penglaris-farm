// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/engine/motion.ts
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
// Shared smooth-motion helpers (ep9+, Sunpeb 2026-12-11: "geraknya jangan
// kaku, harus halus"). Pure functions of time — deterministic per frame, so
// Remotion renders are stable. Nothing here is linear: every helper eases,
// and gesture envelopes carry anticipation + overshoot + settle so a move
// reads as alive instead of robotic. Reusable by any episode; existing
// episodes are untouched unless they opt in.

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---- easings ----
export const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInCubic = (x: number) => x * x * x;
export const easeInOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;
export const easeOutBack = (x: number, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
export const easeOutElasticSoft = (x: number) =>
  x === 0 || x === 1 ? x : Math.pow(2, -7 * x) * Math.sin((x * 7 - 0.75) * ((2 * Math.PI) / 3)) + 1;

// Smooth 0->1 ramp between t0 and t1 (eased both ends). The workhorse for
// pose changes, prop moves and camera-adjacent staging.
export const ramp = (t: number, t0: number, t1: number, ease: (x: number) => number = easeInOutCubic) =>
  ease(clamp01((t - t0) / Math.max(0.0001, t1 - t0)));

// A soft pulse: rises eased, holds, falls eased. For glows, card pops, hits.
export const pulse = (t: number, at: number, rise: number, hold: number, fall: number) => {
  if (t < at) return 0;
  if (t < at + rise) return easeOutCubic((t - at) / rise);
  if (t < at + rise + hold) return 1;
  if (t < at + rise + hold + fall) return 1 - easeInOutCubic((t - at - rise - hold) / fall);
  return 0;
};

// Gesture envelope with ANTICIPATION + OVERSHOOT + SETTLE (+ optional release):
//   0 -> -0.16 (wind-up pull-back) -> 1.10 (overshoot) -> 1 (settle/hold)
//   -> 0 (eased release in the last stretch, only when dur is finite)
// Multiply a target offset by this and the move breathes instead of snapping.
export const gestureEnv = (t: number, at: number, dur?: number) => {
  const total = dur ?? 1.1;
  const x = (t - at) / total;
  if (x <= 0) return 0;
  const releaseAt = dur === undefined ? Infinity : 0.82;
  if (x < 0.16) return -0.16 * easeInOutSine(x / 0.16); // anticipation dip
  if (x < 0.46) return lerp(-0.16, 1.1, easeOutCubic((x - 0.16) / 0.3)); // strike + overshoot
  if (x < 0.66) return lerp(1.1, 1, easeInOutSine((x - 0.46) / 0.2)); // settle
  if (x < releaseAt) return 1; // hold
  if (x < 1) return 1 - easeInOutCubic((x - releaseAt) / (1 - releaseAt)); // release
  return 0;
};

// Accusing jab: gestureEnv strike, then two smaller repeat jabs while held.
// Returns extension 0..~1.12. The repeat jabs are what sell "nuduh-nuduh".
export const jabEnv = (t: number, at: number, dur?: number) => {
  const base = gestureEnv(t, at, dur);
  if (base <= 0.9) return base;
  const held = t - at - (dur ?? 1.1) * 0.46;
  if (held < 0) return base;
  const jab = Math.max(0, Math.sin(held * 9.5)) ** 2 * Math.exp(-held * 1.1) * 0.14;
  return base + jab;
};

// Door knock: three eased knocks (down-up pulses), then rest. 0..1.
export const knockEnv = (t: number, at: number) => {
  const x = t - at;
  if (x < 0 || x > 1.5) return 0;
  const raise = ramp(t, at, at + 0.28, easeOutBack);
  const knocks = [0.34, 0.62, 0.9].reduce((acc, k0) => acc + pulse(t, at + k0, 0.05, 0.02, 0.13), 0);
  const lower = 1 - ramp(t, at + 1.18, at + 1.5);
  return raise * lower * (0.55 + 0.45 * Math.min(1, knocks));
};

// Crying shoulder shake: small, fast, damped in/out — never a hard jitter.
export const cryShake = (t: number, at: number, dur = 2.2) => {
  const x = (t - at) / dur;
  if (x <= 0 || x >= 1) return 0;
  const env = Math.sin(Math.PI * clamp01(x)) ** 1.5;
  return Math.sin(t * 17.3) * 0.5 * env + Math.sin(t * 23.7 + 1.3) * 0.28 * env;
};

// ---- idle life (always-on, per-character seed so a crowd never syncs) ----
export const breath = (t: number, seed = 0) => Math.sin(t * 1.85 + seed * 1.37) * 0.5 + Math.sin(t * 0.93 + seed * 2.1) * 0.5; // -1..1
export const idleSway = (t: number, seed = 0) => Math.sin(t * 0.82 + seed * 1.71) * 0.7 + Math.sin(t * 1.37 + seed * 0.9) * 0.3; // -1..1
// Secondary-motion lag: follows a driver with a phase delay + soft overshoot,
// for hijab hems, bun bounce, jemuran cloth, earrings.
export const lagSway = (t: number, seed = 0, lag = 0.55) =>
  Math.sin(t * 2.05 - lag + seed * 1.37) * 0.72 + Math.sin(t * 3.4 - lag * 1.7 + seed) * 0.28;

// Eased path progress (characters/props travelling A->B): slow start, cruise,
// gentle arrival — feet still plant because gait phase comes from distance.
export const travelK = (t: number, start: number, end: number) =>
  easeInOutCubic(clamp01((t - start) / Math.max(0.0001, end - start)));
