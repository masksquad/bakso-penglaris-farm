// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep9/cast.ts
import type { BaruSpec } from "./drawBaru";
// ep9 "Bu RT Dituduh Korupsi Arisan" cast — FRESH original designs in the
// approved Baru family (no drawKita, no ep8 reuse). Sunpeb 2026-12-11:
// outlines MUCH THINNER than ep8 (inkScale 0.30 on every character after
// Sunpeb's 2026-12-11 QA: 0.55 still read thick; world ink
// width also reduced in the ep9 looks). Locks: CONSISTENCY.md in
// ~/workspace/shorts/bu-rt-arisan/.
const IK = 0.30;
export const C: Record<string, BaruSpec> = {
  // BU RT — the calm accused. Deep-teal kebaya + cream lace panel + gold
  // brooch, brown-gold batik skirt, grey-streaked sanggul, round glasses.
  // Distinctive silhouette: nobody else wears kebaya or glasses-round.
  buRT: { skin: "#c98a5a", face: "oval", brow: 6, glasses: "round", earring: true,
    hair: "#3a3230", hairStyle: "bun",
    outfit: "dress", outfitColor: "#14555a", kebaya: "#f2e3c2", skirt: "#6e4a26",
    sash: "#c9a227", pants: "#33291f", height: 0.95, wide: 1.08, inkScale: IK },
  // BU WATI — loudest accuser. Bright orange hijab, magenta dress, lipstick,
  // heavy brows. Pops out of every crowd shot; she is the twist's target.
  buWati: { skin: "#d99e6b", face: "round", brow: 10, lipstick: "#c2264a",
    hijab: "#e86a17",
    outfit: "dress", outfitColor: "#a02c5e", pants: "#33291f", height: 0.94, wide: 1.16, inkScale: IK },
  // BU SARI — this month's arisan winner, soft and worried. Pale pink hijab,
  // cream dress, slim.
  buSari: { skin: "#e0aa76", face: "oval", brow: 5,
    hijab: "#e8b7c4",
    outfit: "dress", outfitColor: "#efe0c0", pants: "#4a3a28", height: 0.93, wide: 0.92, inkScale: IK },
  // IBU A — blue hijab, green dress, tall-ish.
  ibuA: { skin: "#b57a48", face: "long", brow: 7,
    hijab: "#2e5aa8",
    outfit: "dress", outfitColor: "#3f7a3a", pants: "#33291f", height: 0.97, wide: 0.98, inkScale: IK },
  // IBU B — no hijab, black bun, mustard dress, rect glasses, earrings.
  ibuB: { skin: "#cf9257", face: "round", brow: 7, glasses: "rect", earring: true,
    hair: "#181008", hairStyle: "bun",
    outfit: "dress", outfitColor: "#d9a419", pants: "#33291f", height: 0.94, wide: 1.05, inkScale: IK },
  // IBU C — brown hijab, batik outfit (patterned), mid build.
  ibuC: { skin: "#a8703e", face: "oval", brow: 8,
    hijab: "#6e4a26",
    outfit: "batik", outfitColor: "#7a3a2e", outfitColor2: "#e8c45a", pants: "#2e2a26", height: 0.95, wide: 1.02, inkScale: IK },
  // IBU D — oldest, grey bun, deep plum dress, widest (gemoy elder).
  ibuD: { skin: "#c98a5a", face: "round", brow: 6, jowls: true,
    hair: "#9a958c", hairStyle: "bun",
    outfit: "dress", outfitColor: "#5a2e4e", pants: "#33291f", height: 0.91, wide: 1.22, inkScale: IK },
  // IBU E — youngest, mint hijab, sky-blue dress, slim, tall.
  ibuE: { skin: "#e8b384", face: "oval", brow: 5,
    hijab: "#7fc4a8",
    outfit: "dress", outfitColor: "#5a8ac9", pants: "#33291f", height: 0.98, wide: 0.9, inkScale: IK },
  // ANAK BU WATI — young man, grey tee, black crop. Hospital context only.
  anakWati: { skin: "#c98a5a", face: "oval", brow: 7,
    hair: "#181008", hairStyle: "crop",
    outfit: "tee", outfitColor: "#8a8f96", outfitColor2: "#6a6f76", pants: "#3a3f4a", height: 0.98, wide: 0.94, inkScale: IK },
  // PAK BUDI — background warga, dark cap, blue-grey shirt, moustache.
  pakBudi: { skin: "#a06a3c", face: "round", brow: 8, moustache: true,
    hair: "#241a10", hairStyle: "crop", hat: "cap", hatColor: "#7a2e2e",
    outfit: "shirt", outfitColor: "#4a5d6e", pants: "#2e2a26", height: 1.0, wide: 1.04, inkScale: IK },
  // PAK HAJI — older warga, white peci, cream safari, grey beard-less moustache.
  pakHaji: { skin: "#b57a48", face: "long", brow: 7, moustache: true,
    hair: "#8a8578", hairStyle: "crop", hat: "peci", hatColor: "#efe8da",
    outfit: "safari", outfitColor: "#d9cdb2", pants: "#4a4238", height: 0.96, wide: 1.0, inkScale: IK },
  // MAS RIAN — young warga, red flannel, tuft hair.
  masRian: { skin: "#d99e6b", face: "round", brow: 7,
    hair: "#181008", hairStyle: "tuft",
    outfit: "flannel", outfitColor: "#a83a32", outfitColor2: "#e8e0cc", pants: "#31435c", height: 0.99, wide: 0.96, inkScale: IK },
};
