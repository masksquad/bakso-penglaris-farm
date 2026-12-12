// Legacy kit barrel — old animated-shorts assets merged into kit v2
// (Sunpeb order 2026-12-12). Import props per-episode file to avoid name
// collisions (e.g. JamDinding exists in two episodes):
//   import { KulkasBaru, KwitansiRS } from "../../engine/kits/legacy/props-ep9";
//   import { ramp, gestureEnv, cryShake } from "../../engine/kits/legacy/motion";
//   import { drawBaru } from "../../engine/kits/legacy/drawBaru"; // incl. cry pose
// Full inventory: ~/workspace/custom-skills/animated-shorts-kit/MERGED-KIT.md
export * as motion from "./motion";
export * as legacyTex from "./tex";
export * as legacyBase from "./base";
export * as propsEp5 from "./props-ep5";
export * as propsEp6 from "./props-ep6";
export * as propsEp7 from "./props-ep7";
export * as propsEp8 from "./props-ep8";
export * as propsEp9 from "./props-ep9";
export * as propsEp10 from "./props-ep10";
export * as setsEp5 from "./sets-ep5";
export * as setsEp6 from "./sets-ep6";
export * as setsEp7 from "./sets-ep7";
export * as setsEp8 from "./sets-ep8";
export * as setsEp9 from "./sets-ep9";
export * as setsEp10 from "./sets-ep10";
export { drawBaru } from "./drawBaru";
export type { BaruSpec, BaruPose } from "./drawBaru";
