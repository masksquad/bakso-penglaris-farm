// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep7/cast.ts
import type { BaruSpec } from "./drawBaru";
// ep7 "Krakatau" cast — FRESH original designs in the approved ep5 "Baru"
// family (big-head toon, Ricks Clips shape language). Edvard Munch is named
// in the VO script, so he is named here; everyone else is a generic 1883 /
// modern archetype, nobody is a copy of a real person's face.
// NEVER reuse the ep4 drawKita designs.
export const C: Record<string, BaruSpec> = {
  // NELAYAN — the lead, a Sunda Strait fisherman. Deep-brown skin, round
  // face, black tuft, brown-gold batik shirt. Present S1, S2, S5, S11.
  nelayan: { skin: "#b57a48", face: "round", brow: 8,
    hair: "#181008", hairStyle: "tuft",
    outfit: "batik", outfitColor: "#6e4525", outfitColor2: "#d9a441", pants: "#33291f", height: 0.99 },
  // IBU — his wife, dusty-red headscarf, teal dress. S1, S5.
  ibu: { skin: "#d99e6b", face: "oval", brow: 7, hijab: "#9c4636",
    outfit: "dress", outfitColor: "#38665f", pants: "#33291f", height: 0.96 },
  // ANAK — their kid, ~7 years old (height 0.62), yellow tee, black crop. S1, S5.
  anak: { skin: "#c98f5c", face: "round", brow: 6,
    hair: "#181008", hairStyle: "crop",
    outfit: "tee", outfitColor: "#d9a419", pants: "#4a3a28", height: 0.62 },
  // WARGA2 — older islander, grey crop, moustache, cream shirt. S2, S7.
  warga2: { skin: "#a06a3c", face: "long", brow: 9, moustache: true,
    hair: "#8a8578", hairStyle: "crop",
    outfit: "shirt", outfitColor: "#ddd2b8", pants: "#3a322a", height: 0.98, wide: 1.04 },
  // WARGA3 — coast woman, black bun, purple dress. S7 crowd.
  warga3: { skin: "#cf9257", face: "oval", brow: 7,
    hair: "#120c08", hairStyle: "bun",
    outfit: "dress", outfitColor: "#6a4460", pants: "#33291f", height: 0.95 },
  // KAPTEN — Dutch sailing-ship captain, 1883: pale skin, navy suit,
  // peaked cap, moustache. S4.
  kapten: { skin: "#eecfa8", face: "long", brow: 9, moustache: true, stern: true,
    hair: "#5a4632", hairStyle: "sidepart", hat: "peaked", hatColor: "#22304a",
    outfit: "suit", outfitColor: "#22304a", tie: "#c9b896", pants: "#1c2636", height: 1.01 },
  // PELAUT — young sailor, cream shirt, dark cap. S4.
  pelaut: { skin: "#d99e6b", face: "round", brow: 7,
    hair: "#241a10", hairStyle: "crop", hat: "cap", hatColor: "#31435c",
    outfit: "shirt", outfitColor: "#e3dac4", pants: "#31435c", height: 0.97 },
  // OPERATOR — telegraph operator: light-brown side-part, round glasses,
  // cream shirt, quick hands. S6.
  operator: { skin: "#e8c49a", face: "oval", brow: 7, glasses: "round",
    hair: "#7a5a30", hairStyle: "sidepart",
    outfit: "shirt", outfitColor: "#e8ddc2", pants: "#40382c", height: 0.99 },
  // EDVARD MUNCH — the painter (named in the script): long pale face,
  // reddish-brown tuft swept up, black suit, stern heavy brows. S9.
  munch: { skin: "#eed9b8", face: "long", brow: 10, stern: true,
    hair: "#7a4630", hairStyle: "tuft",
    outfit: "suit", outfitColor: "#1e1e26", tie: "#4a2028", pants: "#232329", height: 1.02, wide: 0.92 },
  // ORANG1 — European passer-by, brown crop, grey-blue shirt. S9 crowd.
  orang1: { skin: "#e2bc92", face: "round", brow: 8,
    hair: "#4a3420", hairStyle: "crop",
    outfit: "shirt", outfitColor: "#5a6e8c", pants: "#2e2a26", height: 0.99 },
  // ORANG2 — European passer-by, auburn bun, grey-green dress. S9 crowd.
  orang2: { skin: "#f0cda0", face: "oval", brow: 7,
    hair: "#8a4a26", hairStyle: "bun",
    outfit: "dress", outfitColor: "#5c6a58", pants: "#33291f", height: 0.95 },
  // ILMUWAN — modern volcanologist: orange flannel (hi-vis stand-in), cap,
  // rect glasses. S10, S11.
  ilmuwan: { skin: "#c98a5a", face: "round", brow: 8, glasses: "rect",
    hair: "#201913", hairStyle: "crop", hat: "cap", hatColor: "#e8e4da",
    outfit: "flannel", outfitColor: "#d96a1e", outfitColor2: "#e8e4da", pants: "#3a3f4a", height: 1.0 },
};
