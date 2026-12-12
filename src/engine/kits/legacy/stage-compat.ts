// Compat stub for old-kit Stage constants (merge 2026-12-12).
// Old engine used layers to skip edge pass; kit v2 premium look has no such
// pass, so legacy props render on default layer 0 via these values.
import type * as THREE from "three";
export type Look = {
  sky?: THREE.Texture | string; fog?: string; fogNear?: number; fogFar?: number;
  sun?: { pos: V3; color: string; intensity: number; shadow?: number };
  hemi?: { sky: string; ground: string; intensity: number };
  ambient?: number; exposure?: number; focus?: number | "auto"; aperture?: number; ink?: number;
  inkW?: number; warm?: string; cool?: string; vignette?: number; saturation?: number;
};
export type V3 = [number, number, number];
export const LAYER_CHAR = 0;
export const LAYER_FX = 0;
