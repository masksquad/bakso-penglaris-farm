// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep10/sets.tsx
// ep10 sets (Bakso Penglaris). Locks: CONSISTENCY.md — warung baik KIRI
// (banner hijau, etalase penuh, antre), warung julid KANAN (spanduk merah,
// etalase kosong, sepi). Premium Light Lite look: warm key sun (kanan-atas),
// gradient sky hangat, saturasi kaya, vignette, soft shadows (Stage PCFSoft),
// world ink THIN inkW 0.30, FAST aperture 0.
import React from "react";
import { Box, Cyl, Ground, Sign, Window } from "./base";
import { painted, planks, sky } from "./tex";
import type { Look } from "./stage-compat";
import {
  GerobakBakso, DandangKukus, MangkokBakso, SendokGarpu, BotolKecap, BotolSambal,
  BotolCuka, KerupukKaleng, BannerBakso, SpandukSebelah, BangkuPlastik10,
  KursiPlastik10, MejaPanjang, BukuCatatan, Becak, EtalaseKosong, EtalasePenuh,
  LampuGantung, Jemuran10, PotBunga10, MotorParkir10, Sepeda10, Galon10,
  Kompor10, PanciKuah, TermosEsTeh, GelasEsTeh, TisuKotak, TusukGigi,
  KipasAngin10, PohonRindang, Pagar10, PosRonda10, PapanHarga, CelenganSedekah,
  NampanBakso, KeranjangMie, EmberCuci, Sapu10, KucingWarung, UangLimaRibu,
  TikarLesehan, AntreanTali, ToplesSambalMeja,
} from "./props-ep10";

const INK = { inkW: 0.30, ink: 0.95, aperture: 0 } as const;
// PREMIUM LIGHT LITE: warm key + grade (Full adds face shading in Toon10)
export const day10 = (): Look => ({
  sky: sky("#2a63c8", "#6fa6f0", "#ffe3b0", "#ffffff"),
  fog: "#c4d4f0", fogNear: 40, fogFar: 170,
  sun: { pos: [14, 13, 11], color: "#ffc98a", intensity: 3.7, shadow: 30 },
  hemi: { sky: "#a8c8ff", ground: "#7a5a4e", intensity: 1.02 },
  ambient: 0.1, exposure: 1.08, ...INK,
  warm: "#ffb070", cool: "#5546c8", vignette: 0.5, saturation: 1.3,
});
export const golden10 = (): Look => ({
  ...day10(), saturation: 1.34, vignette: 0.54,
  sky: sky("#3a5aa8", "#e8a56a", "#ffd9a0", "#f7c489"),
  sun: { pos: [11, 6.5, 10], color: "#ffb060", intensity: 3.4, shadow: 30 },
});
export const indoor10 = (): Look => ({
  fog: "#241a12", fogNear: 15, fogFar: 52,
  sun: { pos: [5, 9, 7], color: "#ffd2a0", intensity: 2.0, shadow: 14 },
  hemi: { sky: "#ffcf96", ground: "#40304e", intensity: 0.9 },
  ambient: 0.14, exposure: 1.28, ...INK, vignette: 0.52, saturation: 1.24,
  warm: "#ffa040", cool: "#52389e",
});

// one stall shell: posts, seng roof, back wall, side wall
const Stall: React.FC<{ x: number; wall: string; roof: string; children?: React.ReactNode }> =
  ({ x, wall, roof, children }) => (
    <group position={[x, 0, -3.1]}>
      <Box size={[3.1, 2.7, 0.16]} pos={[0, 1.35, -1.15]} map={planks(wall, [2, 1])} />
      <Box size={[0.14, 2.7, 2.3]} pos={[-1.52, 1.35, 0]} map={planks(wall, [1, 1])} />
      <Box size={[0.14, 2.7, 2.3]} pos={[1.52, 1.35, 0]} map={planks(wall, [1, 1])} />
      {[-1.45, 1.45].map((px, i) => <Cyl key={i} r={0.06} h={2.95} pos={[px, 1.47, 1.12]} color="#6a4a2c" />)}
      <Box size={[3.7, 0.09, 3.1]} pos={[0, 3.12, 0.05]} color={roof} rot={[-0.14, 0, 0]} />
      <Window w={0.95} h={1.05} pos={[-0.85, 1.95, -1.05]} lit frame="#efe6d2" panes={[2, 2]} />
      {children}
    </group>
  );

// tabletop dressing shared by both stalls
const MejaDress: React.FC<{ x: number; z: number; t: number; bowls: number }> = ({ x, z, t, bowls }) => (
  <group position={[x, 0, z]}>
    <MejaPanjang w={2.3} />
    {Array.from({ length: bowls }, (_, i) => (
      <group key={i}>
        <MangkokBakso p={[-0.85 + i * 0.55, 0.75, 0.08]} t={t} />
        <SendokGarpu p={[-0.68 + i * 0.55, 0.76, 0.2]} r={[0, 0.4, 0]} />
        <GelasEsTeh p={[-0.95 + i * 0.55, 0.75, -0.18]} />
      </group>
    ))}
    <BotolKecap p={[0.95, 0.75, -0.15]} /><BotolSambal p={[1.08, 0.75, 0.05]} /><BotolCuka p={[0.82, 0.75, 0.12]} />
    <ToplesSambalMeja p={[0.55, 0.75, -0.2]} /><TisuKotak p={[-0.2, 0.75, -0.22]} /><TusukGigi p={[0.3, 0.75, 0.22]} />
    <KerupukKaleng p={[-1.28, 0, 0.25]} />
  </group>
);

// ---------- main set: dua warung berdampingan ----------
export const DuaWarungSet: React.FC<{
  t?: number; rightRame?: boolean; celana?: boolean; children?: React.ReactNode;
}> = ({ t = 0, rightRame = false, celana = false, children }) => (
  <group>
    <Ground map={painted("#8a7350", [18, 18], 400)} size={160} />
    <Box size={[13, 0.06, 5.5]} pos={[0, 0.03, 2.6]} color="#a89061" shadow={false} />
    <Box size={[13, 0.05, 0.5]} pos={[0, 0.055, 0.1]} color="#c2b294" shadow={false} />
    {/* KIRI: warung baik */}
    <Stall x={-1.72} wall="#a87a4a" roof="#8a4a32">
      <BannerBakso p={[0, 0.15, 1.28]} t={t} w={3.0} />
      <EtalasePenuh p={[-0.72, 0, 0.35]} />
      <Kompor10 p={[0.85, 0, -0.55]} t={t} />
      <DandangKukus p={[0.85, 0.32, -0.55]} t={t} s={0.92} />
      <PanciKuah p={[0.25, 0.55, -0.75]} t={t} />
      <Box size={[0.7, 0.55, 0.6]} pos={[0.25, 0.27, -0.75]} map={planks("#8a6844", [1, 1])} />
      <NampanBakso p={[-0.75, 1.5, 0.3]} />
      <KeranjangMie p={[1.15, 0, 0.55]} />
      <Galon10 p={[-1.25, 0, -0.7]} />
      <LampuGantung p={[-0.7, 3.0, 0.7]} t={t} on />
      <LampuGantung p={[0.8, 3.0, 0.7]} t={t} on />
      <KipasAngin10 p={[1.3, 0, -0.2]} t={t} r={[0, -0.5, 0]} />
      <Sign ink={0.3} lines={["JUMAT GRATIS", "100 PORSI"]} pos={[1.05, 1.9, -1.02]} w={1.15} h={0.62} bg="#1c7a3a" fg="#ffffff" />
    </Stall>
    <GerobakBakso p={[-2.15, 0, -0.85]} r={[0, 0.12, 0]} />
    <DandangKukus p={[-1.72, 1.03, -0.8]} t={t} s={0.8} />
    <CelenganSedekah p={[-2.75, 1.03, -0.62]} />
    <PapanHarga p={[-3.35, 0, -0.35]} r={[0, 0.35, 0]} gratis />
    <MejaDress x={-1.95} z={0.55} t={t} bowls={3} />
    <BangkuPlastik10 p={[-2.7, 0, 1.25]} c="#2e6ea8" r={[0, 0.3, 0]} />
    <BangkuPlastik10 p={[-1.95, 0, 1.3]} c="#c2262c" r={[0, -0.2, 0]} />
    <KursiPlastik10 p={[-1.2, 0, 1.25]} c="#3a8a4a" r={[0, 0.5, 0]} />
    <AntreanTali p={[-0.55, 0, 0.15]} w={1.7} t={t} r={[0, 1.15, 0]} />
    <EmberCuci p={[-3.15, 0, 0.75]} />
    <TermosEsTeh p={[-0.95, 0, -0.35]} />
    <KucingWarung p={[-3.0, 0, 1.85]} t={t} r={[0, 0.7, 0]} />
    {/* KANAN: warung julid */}
    <Stall x={1.72} wall="#96683c" roof="#7a3a2e">
      {rightRame
        ? <BannerBakso p={[0, 0.15, 1.28]} t={t} w={3.0} text="BAKSO PAK JULID" sub="JUMAT GRATIS JUGA!" bg="#a83a32" fg="#ffffff" />
        : <SpandukSebelah p={[0, 0.15, 1.28]} t={t} w={3.0} />}
      {rightRame ? <EtalasePenuh p={[0.72, 0, 0.35]} /> : <EtalaseKosong p={[0.72, 0, 0.35]} />}
      <Kompor10 p={[-0.85, 0, -0.55]} t={t} />
      <DandangKukus p={[-0.85, 0.32, -0.55]} t={t} s={0.92} />
      <Galon10 p={[1.25, 0, -0.7]} />
      <LampuGantung p={[0, 3.0, 0.7]} t={t} on={rightRame} />
      <Sapu10 p={[1.3, 0, 0.6]} r={[0, 0, 0.1]} />
    </Stall>
    <GerobakBakso p={[2.3, 0, -0.85]} r={[0, -0.1, 0]} c="#a83a32" />
    {rightRame && <CelenganSedekah p={[1.72, 1.03, -0.62]} />}
    <PapanHarga p={[3.4, 0, -0.35]} r={[0, -0.35, 0]} gratis={rightRame} />
    <MejaDress x={2.0} z={0.55} t={t} bowls={rightRame ? 3 : 0} />
    <BangkuPlastik10 p={[1.25, 0, 1.25]} c="#8a8f96" r={[0, 0.9, 0]} />
    <BangkuPlastik10 p={[2.0, 0, 1.32]} c="#5a7a8a" r={[0, -0.7, 0]} />
    <KursiPlastik10 p={[2.75, 0, 1.25]} c="#7a6a5a" r={[0, 2.6, 0]} />
    {/* kampung dressing */}
    <Jemuran10 p={[4.15, 0, -2.2]} w={2.4} t={t} celana={celana} r={[0, -0.5, 0]} />
    <PohonRindang p={[-4.6, 0, -2.6]} t={t} s={1.05} />
    <PosRonda10 p={[-4.9, 0, 0.6]} r={[0, 0.6, 0]} s={0.9} />
    <Pagar10 p={[4.7, 0, 0.4]} w={2.6} r={[0, -0.55, 0]} />
    <MotorParkir10 p={[3.6, 0, 2.15]} r={[0, 2.75, 0]} c="#7a2e2e" />
    <Sepeda10 p={[-3.75, 0, 2.2]} r={[0, 0.85, 0]} />
    <PotBunga10 p={[-0.15, 0, -1.15]} flower="#e86a17" />
    <PotBunga10 p={[0.25, 0, -1.2]} flower="#c2264a" />
    <PotBunga10 p={[-3.55, 0, -1.3]} flower="#e8b81c" />
    <TikarLesehan p={[0.1, 0.02, 2.15]} w={2.0} d={1.3} />
    {children}
  </group>
);

// ---------- Jumat flashback: warung kiri close, becak + kids ----------
export const JumatSet: React.FC<{ t?: number; children?: React.ReactNode }> = ({ t = 0, children }) => (
  <group>
    <Ground map={painted("#8a7350", [18, 18], 400)} size={160} />
    <Box size={[13, 0.06, 5.5]} pos={[0, 0.03, 2.6]} color="#a89061" shadow={false} />
    <Stall x={-1.35} wall="#a87a4a" roof="#8a4a32">
      <BannerBakso p={[0, 0.15, 1.28]} t={t} w={3.0} sub="JUMAT: 100 PORSI GRATIS" />
      <EtalasePenuh p={[-0.72, 0, 0.35]} />
      <Kompor10 p={[0.85, 0, -0.55]} t={t} />
      <DandangKukus p={[0.85, 0.32, -0.55]} t={t} s={0.92} />
      <LampuGantung p={[0, 3.0, 0.7]} t={t} on />
      <Sign ink={0.3} lines={["JUMAT GRATIS", "100 PORSI"]} pos={[1.05, 1.9, -1.02]} w={1.15} h={0.62} bg="#1c7a3a" fg="#ffffff" />
    </Stall>
    <GerobakBakso p={[-1.8, 0, -0.85]} r={[0, 0.12, 0]} />
    <DandangKukus p={[-1.37, 1.03, -0.8]} t={t} s={0.8} />
    <CelenganSedekah p={[-2.4, 1.03, -0.62]} />
    <Becak p={[1.85, 0, -0.55]} r={[0, -0.55, 0]} />
    <MejaDress x={-1.6} z={0.75} t={t} bowls={3} />
    <BangkuPlastik10 p={[-2.35, 0, 1.45]} c="#2e6ea8" />
    <BangkuPlastik10 p={[-1.6, 0, 1.5]} c="#c2262c" />
    <BangkuPlastik10 p={[-0.85, 0, 1.45]} c="#3a8a4a" />
    <PohonRindang p={[4.3, 0, -2.8]} t={t} />
    <Jemuran10 p={[-4.4, 0, -2.0]} w={2.4} t={t} r={[0, 0.5, 0]} />
    <PotBunga10 p={[0.35, 0, -1.2]} flower="#e8b81c" />
    <KucingWarung p={[0.7, 0, 1.7]} t={t} c="#8a8f96" r={[0, -0.6, 0]} />
    {children}
  </group>
);

// ---------- buku reveal: tabletop close-up ----------
export const BukuSet: React.FC<{ t?: number; children?: React.ReactNode }> = ({ t = 0, children }) => (
  <group>
    <Ground map={painted("#6a5a44", [14, 14], 400)} size={80} />
    <Box size={[14, 7, 0.3]} pos={[0, 3.5, -3.4]} map={painted("#d9c9a4", [4, 2], 500)} />
    <BannerBakso p={[0, 1.55, -3.1]} t={t} w={4.6} />
    <MejaPanjang p={[0, 0, 0]} w={3.2} />
    <MangkokBakso p={[-1.25, 0.75, 0.15]} t={t} />
    <GelasEsTeh p={[1.3, 0.75, 0.1]} />
    <BotolKecap p={[1.05, 0.75, -0.2]} /><BotolSambal p={[1.2, 0.75, -0.05]} />
    <KerupukKaleng p={[-1.75, 0, 0.3]} />
    <CelenganSedekah p={[1.55, 0.75, -0.25]} />
    <UangLimaRibu p={[-0.85, 0.76, 0.32]} r={[0, 0.4, 0]} />
    <TisuKotak p={[-1.05, 0.75, -0.22]} />
    <LampuGantung p={[0, 3.6, -0.6]} t={t} on />
    {children}
  </group>
);
export { BukuCatatan, Becak };
