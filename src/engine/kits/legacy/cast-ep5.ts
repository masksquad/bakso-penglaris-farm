// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep5/cast.ts
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
import type { BaruSpec } from "./drawBaru";
// ep5 "Baru" cast (Sunpeb, 2026-12-04): Ricks-family big-head shape language. The two
// leads are UNNAMED caricatures of public figures (faces + signature outfits resemble
// them as closely as the style allows — his explicit choice after the risk warning).
// Everyone else is a generic archetype in the same language. Nobody gets a name,
// a party, or a logo anywhere in the episode.
export const C: Record<string, BaruSpec> = {
  // THE PRESIDENT (lead): stocky heavy build, square jaw with cheek folds, VERY thick
  // straight brows with a stern set, short grey-black crop under a black peci,
  // dark suit + white shirt + deep-red tie + flag pin. Instantly readable silhouette:
  // peci + wide body + heavy brows.
  presiden: { skin: "#d99e63", face: "jaw", faceRx: 1.10, brow: 15, stern: true, jowls: true,
    browBlock: true, hooded: true, nose: "broad", cropHigh: true,
    hair: "#3d3a38", hairStyle: "crop", hat: "peci",
    outfit: "suit", outfitColor: "#26262e", tie: "#a41623", pants: "#232329", wide: 1.3, height: 0.96 },
  // THE VICE PRESIDENT (lead): young slim build, smooth oval youthful face, light brows,
  // neat black side-part, light-blue campaign shirt + dark trousers. Silhouette:
  // slim bean + blue shirt + tidy hair.
  wapres: { skin: "#eec79c", face: "oval", faceRx: 0.95, brow: 6, browColor: "#4a382c",
    nose: "small", fringe: true,
    hair: "#191512", hairStyle: "sidepart",
    outfit: "blueshirt", outfitColor: "#86b6e6", pants: "#2c3242", wide: 0.86, height: 1.0 },
  // FOREIGN MINISTER (generic): woman, hair in a neat bun, teal blazer over cream blouse
  menlu: { skin: "#e3ab72", face: "round", brow: 8,
    hair: "#2c1c12", hairStyle: "bun",
    outfit: "blazer", outfitColor: "#2f606e", outfitColor2: "#f0e6d2", pants: "#33383f", wide: 0.95, height: 0.97 },
  // HOME MINISTER (generic): round face, round glasses, grey safari suit with 4 pockets
  mendagri: { skin: "#c98a5a", face: "round", brow: 9, glasses: "round",
    hair: "#2a2320", hairStyle: "crop",
    outfit: "safari", outfitColor: "#7a7d78", outfitColor2: "#3a3d38", pants: "#4c4f4a", wide: 1.06 },
  // DEFENCE MINISTER (generic): stern square face, green service uniform, gold shoulder
  // boards + ribbon bars, peaked cap
  menhan: { skin: "#cf9257", face: "jaw", brow: 12, stern: true, hat: "peaked", hatColor: "#46512f",
    outfit: "uniform", outfitColor: "#46512f", pants: "#3c4527", wide: 1.12, height: 1.0 },
  // MPR member 1 (generic): brown-gold batik, side-part, cheerful
  mpr1: { skin: "#d9a06b", face: "round", brow: 8,
    hair: "#26221f", hairStyle: "sidepart",
    outfit: "batik", outfitColor: "#7a4a26", outfitColor2: "#d9a441", pants: "#3a2e22", wide: 1.05 },
  // MPR member 2 (generic): maroon hijab over a plum dress
  mpr2: { skin: "#e6b489", face: "oval", brow: 7, hijab: "#7d3049",
    outfit: "dress", outfitColor: "#8c4a63", pants: "#38302c", height: 0.97 },
  // the everyman (generic): tuft hair, teal tee — the "lah kemarin gw nyoblos" warga
  warga1: { skin: "#dda873", face: "round", brow: 8,
    hair: "#201913", hairStyle: "tuft",
    outfit: "tee", outfitColor: "#2e7d6b", pants: "#6b5136" },
  // neighbour (generic): rust flannel, deeper skin
  warga2: { skin: "#bd8150", face: "round", brow: 8,
    hair: "#3a2417", hairStyle: "tuft",
    outfit: "flannel", outfitColor: "#8a4a34", outfitColor2: "#d8b04a", pants: "#4a4238", height: 0.97 },
  // ibu (generic): dusty-red hijab, teal dress
  ibu: { skin: "#e6b489", face: "oval", brow: 7, hijab: "#b04a5a",
    outfit: "dress", outfitColor: "#3f6f6a", pants: "#3a3230", height: 0.97 },
  // the kid (generic): orange striped tee, tuft hair, small
  anak: { skin: "#edb987", face: "round", brow: 6,
    hair: "#241a12", hairStyle: "tuft",
    outfit: "tee", outfitColor: "#d8542e", outfitColor2: "#f4ead8", pants: "#3e5a78", height: 0.6, wide: 0.9 },
  // foreign state guest (generic): pale skin, blond side-part, navy suit — the handshake beat
  tamu: { skin: "#f2cf9f", face: "oval", brow: 8,
    hair: "#c9a24a", hairStyle: "sidepart",
    outfit: "suit", outfitColor: "#2c3a5e", tie: "#7a1f2b", pants: "#26304a", wide: 0.95 },
  // billboard worker (generic): work cap, mustard tee, climbs the ladder
  pekerja: { skin: "#c08b58", face: "round", brow: 8, hat: "cap", hatColor: "#c2542e",
    hair: "#241a12", hairStyle: "crop",
    outfit: "tee", outfitColor: "#d9a441", pants: "#4c4234" },
};
