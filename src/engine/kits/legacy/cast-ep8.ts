// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep8/cast.ts
import type { BaruSpec } from "./drawBaru";
// ep8 "Kucing Oren" cast — FRESH original designs in the approved ep5 "Baru"
// family (big-head toon). NEVER reuse the ep4 drawKita designs.
// Locks: see ~/workspace/shorts/kucing-oren/CONSISTENCY.md.
export const C: Record<string, BaruSpec> = {
  // BU TINI — warung owner, gemoy (wide 1.18), black bun, terracotta dress,
  // cream apron. S1, S2, S6 (peek), S8, S9, S10.
  buTini: { skin: "#c98a5a", face: "round", brow: 7,
    hair: "#181008", hairStyle: "bun",
    outfit: "dress", outfitColor: "#b8503f", apron: "#efe3c2", pants: "#33291f", height: 0.94, wide: 1.18 },
  // PAK RT — group leader, grey crop, moustache, black peci, khaki safari.
  // S3, S4, S6 (peek), S10. Always at the FRONT of the group.
  pakRT: { skin: "#a06a3c", face: "long", brow: 9, moustache: true,
    hair: "#8a8578", hairStyle: "crop", hat: "peci", hatColor: "#1c1a18",
    outfit: "safari", outfitColor: "#8a7a52", pants: "#3a322a", height: 1.0, wide: 1.05 },
  // WARGA A — woman, purple hijab, blue dress. S3, S4, S6 (peek), S10.
  wargaA: { skin: "#d99e6b", face: "oval", brow: 7, hijab: "#7a4a78",
    outfit: "dress", outfitColor: "#4a5d8a", pants: "#33291f", height: 0.95 },
  // WARGA B — young man, yellow tee, black crop. S3, S4, S8, S10.
  wargaB: { skin: "#b57a48", face: "round", brow: 7,
    hair: "#181008", hairStyle: "crop",
    outfit: "tee", outfitColor: "#d9a419", outfitColor2: "#b57f14", pants: "#4a3a28", height: 0.97 },
  // WARGA C — older woman, grey bun, deep-purple dress. S3, S4, S10.
  wargaC: { skin: "#cf9257", face: "oval", brow: 7,
    hair: "#8a8578", hairStyle: "bun",
    outfit: "dress", outfitColor: "#6a4460", pants: "#33291f", height: 0.93 },
  // WARGA D — man, blue-grey shirt, dark cap. S3, S4, S10.
  wargaD: { skin: "#a8703e", face: "round", brow: 8,
    hair: "#241a10", hairStyle: "crop", hat: "cap", hatColor: "#31435c",
    outfit: "shirt", outfitColor: "#5a6e8c", pants: "#2e2a26", height: 0.99 },
};

// Animal colour locks (kit8 rigs). Oren: orange tabby, TORN LEFT EAR,
// cream chest + paw tips, 3 dark back stripes. Puppies: all different,
// all SKINNY (narrow body), floppy ears, big heads.
export const OREN = { fur: "#e08a3c", dark: "#b96a24", cream: "#f6dfba" };
export const PUPPIES = [
  { fur: "#8a5a30", dark: "#68421f", cream: "#d9b98a" }, // brown
  { fur: "#3a3632", dark: "#262320", cream: "#8a8078" }, // black
  { fur: "#e8e0d0", dark: "#c4b498", cream: "#f8f2e4" }, // white
  { fur: "#d9b078", dark: "#b08a4c", cream: "#f2e2bc" }, // cream
  { fur: "#7a6a58", dark: "#5a4c3c", cream: "#c0b098" }, // grey-brown
];
