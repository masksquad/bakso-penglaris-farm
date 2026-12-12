// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep6/cast.ts
import type { BaruSpec } from "./drawBaru";
// ep6 "Tambora" cast — FRESH original designs in the approved ep5 "Baru" family
// (big-head toon, Ricks Clips shape language). Mary Shelley is named in the VO
// script, so she is named here; Byron / Percy / Claire are historical figures
// shown as generic 1816 archetypes, unnamed in the video. Nobody is a copy of a
// real person's face. NEVER reuse the ep4 drawKita designs.
export const C: Record<string, BaruSpec> = {
  // MARY SHELLEY, 18 — the lead. Young woman, pale skin, oval face, dark-brown
  // hair in a neat bun, dusty-blue 1816 empire dress. Silhouette: bun + blue dress.
  mary: { skin: "#f2cfa5", face: "oval", brow: 7,
    hair: "#4a2c14", hairStyle: "bun",
    outfit: "dress", outfitColor: "#5a6e8c", pants: "#3a3230", height: 0.97 },
  // LORD BYRON — tall, pale, dark tousled hair, black suit, stern brows.
  // The one who proposes the ghost-story contest.
  byron: { skin: "#eed9b8", face: "long", brow: 10, stern: true,
    hair: "#1c1410", hairStyle: "tuft",
    outfit: "suit", outfitColor: "#1e1e26", tie: "#3a3a46", pants: "#232329", height: 1.02, wide: 0.95 },
  // PERCY SHELLEY — young slim man, light-brown neat side-part, cream shirt.
  percy: { skin: "#f0cda0", face: "oval", brow: 7,
    hair: "#8a6a3a", hairStyle: "sidepart",
    outfit: "shirt", outfitColor: "#e8ddc2", pants: "#4a4238", height: 1.0 },
  // CLAIRE CLAIRMONT — fourth person at the villa, dusty-rose dress, dark bun.
  claire: { skin: "#eec39a", face: "round", brow: 7,
    hair: "#2c1a10", hairStyle: "bun",
    outfit: "dress", outfitColor: "#8c5a63", pants: "#3a3230", height: 0.96 },
  // SUMBAWA VILLAGER — brown-gold batik shirt, tuft hair, deeper skin.
  warga: { skin: "#c98a5a", face: "round", brow: 8,
    hair: "#201913", hairStyle: "tuft",
    outfit: "batik", outfitColor: "#7a4a26", outfitColor2: "#d9a441", pants: "#3a2e22", height: 0.98 },
  // SUMBAWA MOTHER — dusty-red headscarf, teal dress.
  ibu: { skin: "#e6b489", face: "oval", brow: 7, hijab: "#a04a3a",
    outfit: "dress", outfitColor: "#3f6f6a", pants: "#3a3230", height: 0.96 },
  // NEW ENGLAND FARMER, June 1816 — rust flannel, straw-coloured cap.
  petani: { skin: "#d9a06b", face: "round", brow: 8, hat: "cap", hatColor: "#d9b45a",
    hair: "#6a4a26", hairStyle: "tuft",
    outfit: "flannel", outfitColor: "#8a4a34", outfitColor2: "#d8b04a", pants: "#4a4238", height: 0.98 },
  // KARL DRAIS — German inventor, older, round glasses, moustache, grey crop,
  // dark coat. Holds the Laufmaschine (wooden running machine, 1817).
  drais: { skin: "#e8c49a", face: "round", brow: 9, glasses: "round", moustache: true,
    hair: "#8a8578", hairStyle: "crop",
    outfit: "suit", outfitColor: "#3a3f4a", tie: "#6a4a26", pants: "#2c2f38", height: 0.99, wide: 1.05 },
};

// FRANKENSTEIN'S MONSTER — 9th cast member (Sunpeb 2026-12-06: "Tambahin monster
// Frankenstein beneran" + "Badannya bikin gede"). NOT a BaruSpec: drawBaru has
// no flat-top hair, neck bolts or stitches — drawn by the Monster component in
// kit6.tsx (same 768x1024 card contract as ToonBaru). DESIGN LOCK:
// green skin #8fae5a, flat-top black hair, heavy brow blocks, neck bolts,
// forehead + cheek stitches, black suit. HULKING: h=2.6 world units (~1.5x
// Byron's 1.75), torso 1.55x Baru width. Rises behind the Frankenstein book
// in S16; S12/S14 shadows now foreshadow him.
export const MONSTER = { skin: "#8fae5a", hair: "#141210", outfitColor: "#1e1e26", h: 2.6, torsoWide: 1.55 } as const;
