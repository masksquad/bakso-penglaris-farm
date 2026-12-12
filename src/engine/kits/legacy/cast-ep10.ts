// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep10/cast.ts
import type { BaruSpec } from "./drawBaru";
// ep10 "Bakso Penglaris" cast — FRESH original designs, no ep9 reuse.
// Outlines THIN inkScale 0.30 (Sunpeb 2026-12-11). Locks: CONSISTENCY.md
// in ~/workspace/shorts/bakso-penglaris/.
const IK = 0.30;
export const C: Record<string, BaruSpec> = {
  // PAK BAKSO — baik, gemoy, peci hitam, kemeja hijau + apron putih.
  pakBakso: { skin: "#c98a5a", face: "round", brow: 6, moustache: true,
    hair: "#241a10", hairStyle: "crop", hat: "peci", hatColor: "#1c1c22",
    outfit: "shirt", outfitColor: "#2e7a3a", apron: "#f6f1e0",
    pants: "#4a3a28", height: 0.97, wide: 1.18, inkScale: IK },
  // PAK JULID — pemilik sebelah, kurus, cap merah, flannel ungu, apron abu.
  pakJulid: { skin: "#b57a48", face: "long", brow: 9, stern: true,
    hair: "#181008", hairStyle: "crop", hat: "cap", hatColor: "#c2262c",
    outfit: "flannel", outfitColor: "#6a3a8a", outfitColor2: "#e8d9f2", apron: "#8a8f96",
    pants: "#2e2a26", height: 1.0, wide: 0.88, inkScale: IK },
  // 5 EMAK-EMAK — hijab/badan/tinggi beda semua, no clones.
  emakKuning: { skin: "#d99e6b", face: "round", brow: 10, lipstick: "#c2264a",
    hijab: "#e8b81c", outfit: "dress", outfitColor: "#c2262c",
    pants: "#33291f", height: 0.93, wide: 1.18, inkScale: IK },
  emakUngu: { skin: "#a8703e", face: "oval", brow: 7,
    hijab: "#7a4a9a", outfit: "dress", outfitColor: "#3a6e8a",
    pants: "#2e2a26", height: 0.97, wide: 0.95, inkScale: IK },
  emakTosca: { skin: "#e8b384", face: "oval", brow: 5,
    hijab: "#2ea89a", outfit: "dress", outfitColor: "#e86a17",
    pants: "#33291f", height: 0.99, wide: 0.9, inkScale: IK },
  emakPink: { skin: "#cf9257", face: "round", brow: 8, jowls: true, earring: true,
    hijab: "#e87ab0", outfit: "batik", outfitColor: "#8a5a2e", outfitColor2: "#f2d98a",
    pants: "#33291f", height: 0.91, wide: 1.24, inkScale: IK },
  emakCoklat: { skin: "#b57a48", face: "long", brow: 6, glasses: "rect",
    hijab: "#6e4a26", outfit: "dress", outfitColor: "#5a7a3a",
    pants: "#4a3a28", height: 0.95, wide: 1.02, inkScale: IK },
  // 3 ANAK YATIM — kecil, kaos warna beda.
  anakMerah: { skin: "#c98a5a", face: "round", brow: 5,
    hair: "#181008", hairStyle: "tuft", outfit: "tee", outfitColor: "#c2262c", outfitColor2: "#f2e3a0",
    pants: "#31435c", height: 0.66, wide: 0.92, inkScale: IK },
  anakBiru: { skin: "#a8703e", face: "oval", brow: 5,
    hair: "#181008", hairStyle: "crop", hat: "cap", hatColor: "#2e5aa8",
    outfit: "tee", outfitColor: "#2e6ea8", outfitColor2: "#ffffff",
    pants: "#3a3f4a", height: 0.72, wide: 0.9, inkScale: IK },
  anakKuning: { skin: "#e0aa76", face: "round", brow: 4,
    hair: "#241a10", hairStyle: "bun", outfit: "dress", outfitColor: "#e8b81c",
    pants: "#7a3a2e", height: 0.62, wide: 0.95, inkScale: IK },
  // TUKANG BECAK — cap + kemeja coklat, badan lebar.
  tukangBecak: { skin: "#8a5a34", face: "round", brow: 8, moustache: true,
    hair: "#3a3230", hairStyle: "crop", hat: "cap", hatColor: "#6e4a26",
    outfit: "shirt", outfitColor: "#8a6844", pants: "#33291f",
    height: 0.96, wide: 1.1, inkScale: IK },
  // 4 PELANGGAN ANTRE — variasi.
  custOjol: { skin: "#c98a5a", face: "oval", brow: 7,
    hair: "#181008", hairStyle: "crop", outfit: "tee", outfitColor: "#1c9a3a", outfitColor2: "#14552a",
    pants: "#22242a", height: 0.99, wide: 0.98, inkScale: IK },
  custIbuMuda: { skin: "#e8b384", face: "oval", brow: 5, earring: true, lipstick: "#d94a6a",
    hair: "#2a1a10", hairStyle: "bun", outfit: "dress", outfitColor: "#5a8ac9",
    pants: "#33291f", height: 0.96, wide: 0.92, inkScale: IK },
  custPeci: { skin: "#b57a48", face: "long", brow: 7, moustache: true,
    hair: "#8a8578", hairStyle: "crop", hat: "peci", hatColor: "#efe8da",
    outfit: "safari", outfitColor: "#d9cdb2", pants: "#4a4238",
    height: 0.95, wide: 1.0, inkScale: IK },
  custMas: { skin: "#d99e6b", face: "round", brow: 7,
    hair: "#181008", hairStyle: "tuft", outfit: "flannel", outfitColor: "#2e5aa8", outfitColor2: "#e8e0cc",
    pants: "#22242a", height: 1.0, wide: 0.94, inkScale: IK },
};
