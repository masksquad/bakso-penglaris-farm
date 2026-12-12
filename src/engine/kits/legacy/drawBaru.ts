// PORTED from old animated-shorts kit (Sunpeb merge order 2026-12-12). Source: ~/workspace/animated-shorts/src/ep5/drawBaru.ts
// Conventions unchanged: ground y=0, front +z, metres, animated props take t (shot-local s).
// ep5 "Baru" cast renderer — shape language in the Ricks Clips FAMILY (Sunpeb's call,
// 2026-12-04): big round head ~1/3 of the height, bean torso, thin stick limbs, round
// hands, thick ink outline, dot eyes + bold brows. What is NEW vs the engine figure:
// warm skin tones (not paper white), shaped heads (a real square jaw for the stocky
// lead), configurable brow weight, neat side-part / grey crop hairstyles, a black peci,
// a military peaked cap, and Indonesian official outfits (dark suit + red tie, khaki
// safari, light-blue shirt, blazer, green service uniform, batik). The two leads are
// caricatures of public figures — unnamed everywhere. Same canvas-card contract as
// engine/draw (768x1024, feet at y=1000) so ToonBaru mirrors engine/Toon.
import type { Arm, Eyes, Mouth } from "./draw";
import { gestureEnv, jabEnv, knockEnv, cryShake, breath, idleSway, lagSway, lerp } from "./motion";

export type BaruFace = "round" | "jaw" | "oval" | "long";
export type BaruHair = "sidepart" | "crop" | "tuft" | "bun" | "none";
export type BaruHat = "none" | "peci" | "peaked" | "cap";
export type BaruOutfit = "suit" | "safari" | "blueshirt" | "blazer" | "uniform" | "batik" | "tee" | "flannel" | "shirt" | "dress";
export type BaruProp = "none" | "mic" | "doc" | "pen" | "phone" | "newspaper";

export type BaruSpec = {
  skin: string;
  face?: BaruFace;
  brow?: number; // brow stroke weight (family default ~8; the stocky lead runs 15)
  stern?: boolean; // brows angled down-in (stern / heavy-lidded statesman look)
  jowls?: boolean; // subtle cheek fold lines (older, heavier face)
  faceRx?: number; // head-width multiplier on top of the face shape (likeness lever)
  nose?: "broad" | "small"; // broad = wide statesman nose (presiden), small = soft hook (wapres)
  browBlock?: boolean; // brows drawn as thick filled blocks, stern-angled (presiden)
  browColor?: string; // softer brow colour (wapres runs a soft brown-black)
  hooded?: boolean; // heavy eyelid fold above the eyes — deep-set look (presiden)
  fringe?: boolean; // side-swept sheen strands across the hair mass (wapres)
  cropHigh?: boolean; // shallower crop cap = higher hairline, keeps brows on skin (presiden)
  hair?: string; hairStyle?: BaruHair;
  hijab?: string; // replaces hair
  hat?: BaruHat; hatColor?: string;
  outfit: BaruOutfit; outfitColor: string; outfitColor2?: string;
  tie?: string; // suit only
  pants: string; shoes?: string;
  glasses?: "rect" | "round";
  moustache?: boolean;
  apron?: string; // ep8: apron panel colour drawn over the torso (warung owner)
  inkScale?: number; // ep9: outline thickness multiplier (default 1 = ep5-8 look; ep9 runs 0.55)
  kebaya?: string; // ep9: kebaya inner panel + brooch colour over a dress torso
  skirt?: string; // ep9: batik skirt band colour at the dress hem
  sash?: string; // ep9: selendang diagonal band colour
  lipstick?: string; // ep9: coloured lips
  earring?: boolean; // ep9: gold stud earrings (swing with secondary motion)
  height?: number; // 0.6 (child) .. 1.0
  wide?: number; // body width factor (stocky lead ~1.28, slim VP ~0.86)
};

export type BaruGestureKind = "accuse" | "gossip" | "knock" | "hug" | "cry" | "present";
export type BaruPose = {
  t: number;
  rawT?: number; // ep9: un-seeded shot-local seconds (gesture timing reads this)
  walk?: number;
  gaitPhase?: number; // ep9: distance-driven gait phase (planted feet); overrides t-based phase
  eyes?: Eyes; mouth?: Mouth; talk?: boolean;
  armL?: Arm; armR?: Arm; prop?: BaruProp; propHand?: "L" | "R";
  look?: number; // -1 .. 1
  shiver?: boolean; sit?: boolean;
  lean?: number; // ep9: -1..1 body lean (gossip toward a neighbour)
  bow?: number; // ep9: 0..1 head+shoulders bow (cry, calm respect)
  headTilt?: number; // ep9: -1..1 face tilt offset
  tear?: boolean; // ep9: animated tear drops
  cry?: boolean; // ep9 opt-in crying face: sad raised-inner thin brows, squeezed-shut
  // eyes, flushed cheeks, trembling wavy mouth, streaming tears. Default off =
  // ep5-8 faces untouched. (The plain "sad" brow slope reads angry on heavy
  // brows — Sunpeb QA 2026-12-11: "ekspresi nangis nya benerin".)
  // ep9: eased gesture with anticipation + overshoot + settle (engine/motion).
  // `at` is in rawT seconds; dur omitted = strike and hold.
  gesture?: { kind: BaruGestureKind; at: number; dur?: number; hand?: "L" | "R" };
};

const INK = "#161212";
const darker = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`;
};

type Pt = [number, number];
function limb(g: CanvasRenderingContext2D, pts: Pt[], w: number, color: string) {
  g.strokeStyle = color; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  if (pts.length === 3) g.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
  else for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
  g.stroke();
}
function hand(g: CanvasRenderingContext2D, x: number, y: number, skin: string, r = 16, ik = 1) {
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 6 * ik;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
}

function drawPropBaru(g: CanvasRenderingContext2D, p: BaruProp, x: number, y: number, t: number, side = 1, ik = 1) {
  g.lineWidth = 6 * ik; g.strokeStyle = INK;
  if (p === "mic") { // handheld mic, head up
    g.save(); g.translate(x, y); g.rotate(side * -0.35);
    g.fillStyle = "#26262e"; g.beginPath(); g.roundRect(-8, -6, 16, 58, 7); g.fill(); g.stroke();
    g.fillStyle = "#8f97a3"; g.beginPath(); g.arc(0, -22, 21, 0, Math.PI * 2); g.fill(); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(-20, -28); g.lineTo(20, -28); g.moveTo(-21, -18); g.lineTo(21, -18); g.stroke();
    g.restore();
  } else if (p === "doc") { // red official folder with a white sheet peeking out
    g.save(); g.translate(x + side * 26, y - 4); g.rotate(side * 0.06);
    g.fillStyle = "#f6f1e0"; g.fillRect(-52, -88, 104, 128); g.strokeRect(-52, -88, 104, 128);
    g.fillStyle = "#8c1f28"; g.fillRect(-58, -76, 116, 128); g.strokeRect(-58, -76, 116, 128);
    g.fillStyle = "#e8c45a"; g.beginPath(); g.arc(0, -8, 13, 0, Math.PI * 2); g.fill(); g.lineWidth = 3; g.stroke();
    g.restore();
  } else if (p === "pen") {
    g.save(); g.translate(x, y); g.rotate(side * 0.7);
    g.fillStyle = "#c9a227"; g.fillRect(-4, -34, 8, 52); g.strokeRect(-4, -34, 8, 52);
    g.fillStyle = INK; g.beginPath(); g.moveTo(-4, 18); g.lineTo(4, 18); g.lineTo(0, 30); g.closePath(); g.fill();
    g.restore();
  } else if (p === "phone") {
    g.save(); g.translate(x, y - 6); g.rotate(side * -0.12);
    g.fillStyle = "#1c1e24"; g.beginPath(); g.roundRect(-20, -40, 40, 76, 7); g.fill(); g.stroke();
    g.fillStyle = "#7fb2e0"; g.fillRect(-15, -33, 30, 56);
    g.restore();
  } else if (p === "newspaper") {
    g.save(); g.translate(x + side * 30, y - 8); g.rotate(-0.07 * side);
    g.fillStyle = "#f3edda"; g.fillRect(-72, -92, 144, 164); g.strokeRect(-72, -92, 144, 164);
    g.fillStyle = INK; g.font = "900 23px Georgia"; g.textAlign = "center"; g.fillText("KABAR PAGI", 0, -58);
    g.fillRect(-56, -46, 112, 4);
    for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(20,20,20,0.5)"; g.fillRect(-56, -32 + i * 14, i % 3 === 2 ? 70 : 112, 6); }
    g.restore();
  }
}

// Draws one "Baru" character into a 768 x 1024 canvas; feet stand on y = 1000.
export function drawBaru(g: CanvasRenderingContext2D, s: BaruSpec, p: BaruPose) {
  g.clearRect(0, 0, 768, 1024);
  const IK = s.inkScale ?? 1; // ep9 thinner outlines; 1 = ep5-8 look, untouched
  const H = 940 * (s.height ?? 1), cx0 = 384, ground = 1000;
  const W = s.wide ?? 1;
  const walk = p.walk ?? 0;
  // ep9: gait phase can be distance-driven (planted feet); default is the old t phase
  const ph = p.gaitPhase ?? p.t * 7.5 * (walk || 1);
  const rawT = p.rawT ?? p.t;
  const gest = p.gesture;
  const cryK = gest?.kind === "cry" ? cryShake(rawT, gest.at, gest.dur ?? 2.2) : 0;
  // idle life: breathing + sway, always on, never linear (ep9 smoothness rule;
  // amplitudes are tiny so ep5-8 stills barely move, but nothing is frozen)
  const bob = walk ? Math.abs(Math.sin(ph)) * 10 : breath(p.t) * 2.6;
  const swayX = walk ? 0 : idleSway(p.t) * 2.2;
  const cx = cx0 + swayX + (p.shiver ? Math.sin(p.t * 60) * 3 : 0);
  const sit = !!p.sit;
  const skin = s.skin, skinD = darker(skin, 0.78);
  const lean = p.lean ?? 0, bow = p.bow ?? 0;

  // ---- family proportions: head diameter ~0.32H, bean torso, stick limbs ----
  const headR = H * 0.16;
  const legLen = sit ? H * 0.2 : H * 0.34;
  const hipY = ground - legLen - bob * 0.3;
  const breatheW = walk ? 1 : 1 + breath(p.t, 0.7) * 0.009; // chest rise/fall
  const torsoH = H * 0.3, torsoW = H * 0.225 * W * breatheW;
  const torsoTop = hipY - torsoH + 12 + bow * 14 + cryK * 3;
  const headY = torsoTop - headR * 0.82 - bob * 0.2 + bow * 34;
  const leanX = lean * 34 + bow * 6;
  const hx = cx + leanX; // head leads the lean; torso follows at 45%
  const shCx = cx + leanX * 0.45;
  const face = s.face ?? "round";
  const rx = headR * (face === "oval" ? 0.9 : face === "long" ? 0.92 : 1.04) * (s.faceRx ?? 1);
  const ry = headR * (face === "oval" ? 1.05 : face === "long" ? 1.12 : 1.0);
  const dress = s.outfit === "dress";

  // ---- legs: trouser-coloured sticks + shoe blobs (family) ----
  const legSpread = torsoW * 0.22;
  const shoe = s.shoes ?? "#1d1a18";
  for (const side of [-1, 1]) {
    const sw = walk ? Math.sin(ph + (side > 0 ? Math.PI : 0)) : 0;
    const fx = cx + side * legSpread + sw * 46, fy = ground - (walk ? Math.max(0, Math.cos(ph + (side > 0 ? Math.PI : 0))) * 18 : 0);
    if (sit) {
      const kx = cx + side * legSpread + 60, ky = hipY + 6;
      limb(g, [[cx + side * legSpread, hipY - 4], [kx, ky], [kx + 6, ground - 6]], 15, s.pants);
      g.fillStyle = shoe; g.beginPath(); g.ellipse(kx + 22, ground - 4, 24, 11, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 4 * IK; g.stroke();
    } else {
      limb(g, [[cx + side * legSpread, hipY - 4], [(cx + side * legSpread + fx) / 2 + sw * 8, (hipY + fy) / 2], [fx, fy - 6]], 15, s.pants);
      g.fillStyle = shoe; g.beginPath(); g.ellipse(fx + 12, fy - 6, 25, 11, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 4 * IK; g.stroke();
    }
  }

  // ---- arms: sleeved upper (outfit colour), ink forearm, skin hand ----
  const shY = torsoTop + torsoH * 0.18 + cryK * 4;
  const sleeveC = s.outfit === "tee" ? skin : s.outfitColor;
  const arm = (side: -1 | 1, a: Arm) => {
    const sx = shCx + side * torsoW * 0.42, sy = shY;
    const swing = walk ? Math.sin(ph + (side < 0 ? 0 : Math.PI)) * 40 : Math.sin(p.t * 1.85 + side * 1.3) * 5 + idleSway(p.t, side) * 2;
    let ex: number, ey: number, hx2: number, hy: number;
    const L = H * 0.27;
    switch (a) {
      case "hips": ex = sx + side * 62; ey = sy + L * 0.45; hx2 = sx + side * 18; hy = sy + L * 0.8; break;
      case "wave": { const w = Math.sin(p.t * 9) * 18; ex = sx + side * 84; ey = sy - 24; hx2 = sx + side * 112 + w; hy = sy - L * 0.85; break; }
      case "point": { const jab = Math.sin(p.t * 2.6 + side) * 5; ex = sx + side * L * 0.5; ey = sy - 6; hx2 = sx + side * (L * 0.95 + jab); hy = sy - 30 + Math.sin(p.t * 3.1) * 3; break; }
      case "hold": ex = sx + side * 52; ey = sy + L * 0.55; hx2 = sx + side * 16 + side * -60; hy = sy + L * 0.42; break;
      case "up": ex = sx + side * 78; ey = sy - L * 0.45; hx2 = sx + side * 104; hy = sy - L * 0.98; break;
      case "cross": ex = sx + side * 40; ey = sy + L * 0.45; hx2 = shCx - side * torsoW * 0.15; hy = sy + L * 0.35; break;
      case "shrug": ex = sx + side * 66; ey = sy + L * 0.2; hx2 = sx + side * 100; hy = sy - 10; break;
      case "drink": ex = sx + side * 60; ey = sy + L * 0.4; hx2 = hx + side * headR * 0.55; hy = headY + headR * 0.75; break;
      case "warm": ex = sx + side * 46; ey = sy + L * 0.5; hx2 = shCx + side * 18; hy = sy + L * 0.25; break;
      default: ex = sx + side * 18 + swing * 0.3; ey = sy + L * 0.5; hx2 = sx + side * 14 + swing; hy = sy + L;
    }
    // ep9 gestures: eased envelope blends the arm from its base pose into the
    // gesture target (anticipation dip pulls it back first — see motion.ts)
    if (gest) {
      const both = gest.kind === "hug" || gest.kind === "cry" || gest.kind === "present";
      const mine = both || (gest.hand ?? "R") === (side > 0 ? "R" : "L");
      if (mine) {
        let tx = hx2, ty = hy, tex = ex, tey = ey, e = 0;
        if (gest.kind === "accuse") { // jabbing point at the accused
          e = jabEnv(rawT, gest.at, gest.dur);
          tex = sx + side * L * 0.52; tey = sy - 10;
          tx = sx + side * L * 1.02; ty = sy - 38;
        } else if (gest.kind === "gossip") { // hand cupped to mouth, whispering sideways
          e = gestureEnv(rawT, gest.at, gest.dur);
          tex = sx + side * 74; tey = sy + L * 0.34;
          tx = hx + side * headR * 0.62; ty = headY + headR * 0.52 + Math.sin(rawT * 7.5) * 3 * Math.max(0, e);
        } else if (gest.kind === "knock") { // raised fist, three eased knocks on the door
          e = knockEnv(rawT, gest.at);
          tex = sx + side * 66; tey = sy - L * 0.28;
          tx = sx + side * 92; ty = sy - L * 0.72;
        } else if (gest.kind === "hug") { // arms open wide, then wrap in
          e = gestureEnv(rawT, gest.at, gest.dur);
          const wrap = Math.max(0, e);
          tex = sx + side * (86 - wrap * 4); tey = sy + L * (0.06 + wrap * 0.14);
          // hands reach out to partner-width when wrapped (was ±22 = self-hug read)
          tx = shCx + side * (118 - wrap * 18); ty = sy + L * (0.30 + wrap * 0.02);
        } else if (gest.kind === "cry") { // hands up to the cheeks, shoulders shaking
          e = gestureEnv(rawT, gest.at, gest.dur);
          tex = sx + side * 70; tey = sy + L * 0.42;
          tx = hx + side * headR * 0.78; ty = headY + headR * 0.42 + cryK * 5;
        } else if (gest.kind === "present") { // both hands forward, offering the receipt
          e = gestureEnv(rawT, gest.at, gest.dur);
          tex = sx + side * 54; tey = sy + L * 0.52;
          tx = shCx + side * 44; ty = sy + L * 0.46;
        }
        ex = lerp(ex, tex, e); ey = lerp(ey, tey, e);
        hx2 = lerp(hx2, tx, e); hy = lerp(hy, ty, e);
      }
    }
    return { sx, sy, ex, ey, hx: hx2, hy };
  };
  const aL = arm(-1, p.armL ?? "down"), aR = arm(1, p.armR ?? "down");
  const gestBoth = gest && ["hug", "cry", "present", "gossip"].includes(gest.kind);
  const front = (a: Arm, side: -1 | 1) =>
    ["hold", "cross", "drink", "warm"].includes(a) ||
    (!!gest && (gestBoth || (gest.hand ?? "R") === (side > 0 ? "R" : "L")));
  const drawArm = (A: ReturnType<typeof arm>) => {
    limb(g, [[A.sx, A.sy], [A.ex, A.ey]], 19, sleeveC); // sleeve
    limb(g, [[A.ex, A.ey], [A.hx, A.hy]], 10, INK); // forearm stick (family)
  };
  if (!front(p.armL ?? "down", -1)) { drawArm(aL); hand(g, aL.hx, aL.hy, skin, 16, IK); }
  if (!front(p.armR ?? "down", 1)) { drawArm(aR); hand(g, aR.hx, aR.hy, skin, 16, IK); }

  // ---- torso: the family bean, dressed ----
  const bx = shCx - torsoW / 2;
  const torsoPath = () => {
    g.beginPath();
    if (dress) {
      g.moveTo(bx + torsoW * 0.08, torsoTop);
      g.quadraticCurveTo(bx + torsoW * 0.5, torsoTop - 14, bx + torsoW * 0.92, torsoTop);
      g.lineTo(bx + torsoW * 0.98, hipY + H * 0.16);
      g.quadraticCurveTo(bx + torsoW * 0.5, hipY + H * 0.20, bx + torsoW * 0.02, hipY + H * 0.16);
      g.closePath();
    } else g.roundRect(bx, torsoTop, torsoW, torsoH + 18, [torsoW * 0.42, torsoW * 0.42, torsoW * 0.3, torsoW * 0.3]);
  };
  g.lineWidth = 9 * IK; g.strokeStyle = INK;
  const grd = g.createLinearGradient(bx, 0, bx + torsoW, 0);
  grd.addColorStop(0, s.outfitColor); grd.addColorStop(0.7, s.outfitColor); grd.addColorStop(1, darker(s.outfitColor, 0.74));
  torsoPath(); g.fillStyle = grd; g.fill(); g.stroke();
  // outfit dressing (clipped to the torso)
  g.save(); torsoPath(); g.clip();
  const cxT = shCx, topT = torsoTop;
  if (s.outfit === "batik" && s.outfitColor2) {
    g.fillStyle = s.outfitColor2; g.globalAlpha = 0.5;
    for (let ry2 = 0; ry2 < 5; ry2++) for (let rx2 = 0; rx2 < 4; rx2++) {
      const px = bx + rx2 * (torsoW / 3.2) + (ry2 % 2) * torsoW / 6.4, py = topT + 20 + ry2 * (torsoH / 4.4);
      g.save(); g.translate(px, py); g.rotate(Math.PI / 4); g.fillRect(-10, -10, 20, 20); g.restore();
    }
    g.globalAlpha = 1;
  } else if (s.outfit === "flannel" && s.outfitColor2) {
    g.globalAlpha = 0.38; g.fillStyle = s.outfitColor2;
    for (let x = bx + 10; x < bx + torsoW; x += 42) g.fillRect(x, topT - 4, 12, torsoH + 30);
    g.globalAlpha = 0.26;
    for (let y = topT + 20; y < topT + torsoH + 20; y += 42) g.fillRect(bx - 4, y, torsoW + 8, 10);
    g.globalAlpha = 1;
  } else if (s.outfit === "tee" && s.outfitColor2) {
    g.fillStyle = s.outfitColor2;
    g.fillRect(bx - 4, topT + torsoH * 0.32, torsoW + 8, H * 0.026);
    g.fillRect(bx - 4, topT + torsoH * 0.48, torsoW + 8, H * 0.026);
  }
  // ep9 kebaya + batik skirt + selendang (clipped to the torso, over the dress)
  if (s.skirt) {
    g.fillStyle = s.skirt;
    g.fillRect(bx - 4, hipY + H * 0.015, torsoW + 8, H * 0.20);
    g.fillStyle = "rgba(232,196,90,0.55)";
    for (let ry2 = 0; ry2 < 3; ry2++) for (let rx2 = 0; rx2 < 5; rx2++) {
      const px = bx + 14 + rx2 * (torsoW / 4.4) + (ry2 % 2) * 16, py = hipY + H * 0.045 + ry2 * H * 0.052;
      g.save(); g.translate(px, py); g.rotate(Math.PI / 4); g.fillRect(-7, -7, 14, 14); g.restore();
    }
    g.strokeStyle = INK; g.lineWidth = 4 * IK;
    g.beginPath(); g.moveTo(bx + 2, hipY + H * 0.015); g.lineTo(bx + torsoW - 2, hipY + H * 0.015); g.stroke();
  }
  if (s.kebaya) {
    // lace V panel + scalloped edge + gold brooch (Bu RT's signature)
    g.fillStyle = s.kebaya;
    g.beginPath();
    g.moveTo(cxT - torsoW * 0.30, topT + 2); g.lineTo(cxT + torsoW * 0.30, topT + 2);
    g.lineTo(cxT + torsoW * 0.10, topT + torsoH * 0.78); g.lineTo(cxT - torsoW * 0.10, topT + torsoH * 0.78);
    g.closePath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 4 * IK; g.stroke();
    g.fillStyle = darker(s.kebaya, 0.78);
    for (let i = 0; i < 6; i++) {
      const k = i / 5;
      for (const sd of [-1, 1]) {
        g.beginPath(); g.arc(cxT + sd * torsoW * (0.30 - k * 0.20), topT + 8 + k * torsoH * 0.72, 5.5, 0, Math.PI * 2); g.fill();
      }
    }
    g.fillStyle = "#c9a227"; g.strokeStyle = INK; g.lineWidth = 3.5 * IK;
    g.beginPath(); g.arc(cxT, topT + torsoH * 0.30, 13, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = "#8c1f28"; g.beginPath(); g.arc(cxT, topT + torsoH * 0.30, 5.5, 0, Math.PI * 2); g.fill();
  }
  if (s.sash) { // selendang: diagonal band, hem sways with lag (secondary motion)
    const sway = lagSway(p.t, 0.4) * 5;
    g.fillStyle = s.sash; g.strokeStyle = INK; g.lineWidth = 4 * IK;
    g.beginPath();
    g.moveTo(bx + torsoW * 0.16, topT + 4); g.lineTo(bx + torsoW * 0.42, topT + 4);
    g.lineTo(bx + torsoW * 0.94 + sway, topT + torsoH * 0.96); g.lineTo(bx + torsoW * 0.68 + sway, topT + torsoH * 0.96);
    g.closePath(); g.fill(); g.stroke();
  }
  g.restore();
  g.lineWidth = 5 * IK; g.strokeStyle = INK;
  const buttonCol = (c: string) => { g.fillStyle = c; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cxT + 2, topT + torsoH * (0.42 + i * 0.16), 6, 0, Math.PI * 2); g.fill(); g.lineWidth = 3; g.stroke(); } };
  if (s.outfit === "suit") {
    g.fillStyle = "#f4f1ea"; // shirt triangle
    g.beginPath(); g.moveTo(cxT - torsoW * 0.17, topT + 4); g.lineTo(cxT + torsoW * 0.17, topT + 4); g.lineTo(cxT, topT + torsoH * 0.62); g.closePath(); g.fill();
    g.strokeStyle = darker(s.outfitColor, 0.55); g.lineWidth = 5; // lapels
    g.beginPath(); g.moveTo(cxT - torsoW * 0.19, topT + 6); g.lineTo(cxT - 3, topT + torsoH * 0.5); g.moveTo(cxT + torsoW * 0.19, topT + 6); g.lineTo(cxT + 3, topT + torsoH * 0.5); g.stroke();
    if (s.tie) { // knot + blade
      g.fillStyle = s.tie; g.lineWidth = 4; g.strokeStyle = INK;
      g.beginPath(); g.moveTo(cxT - 9, topT + 8); g.lineTo(cxT + 9, topT + 8); g.lineTo(cxT + 5, topT + 26); g.lineTo(cxT - 5, topT + 26); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(cxT - 6, topT + 26); g.lineTo(cxT + 6, topT + 26); g.lineTo(cxT + 10, topT + torsoH * 0.52); g.lineTo(cxT, topT + torsoH * 0.62); g.lineTo(cxT - 10, topT + torsoH * 0.52); g.closePath(); g.fill(); g.stroke();
    }
    // flag pin, left chest
    g.fillStyle = "#c2262e"; g.fillRect(cxT - torsoW * 0.30, topT + torsoH * 0.30, 15, 6);
    g.fillStyle = "#f2f0e8"; g.fillRect(cxT - torsoW * 0.30, topT + torsoH * 0.30 + 6, 15, 6);
    g.strokeStyle = "#c9a227"; g.lineWidth = 2.5; g.strokeRect(cxT - torsoW * 0.30, topT + torsoH * 0.30, 15, 12);
  } else if (s.outfit === "safari") {
    g.fillStyle = darker(s.outfitColor, 0.82);
    g.fillRect(cxT - torsoW * 0.17, topT - 2, torsoW * 0.34, H * 0.032); // collar band
    for (const sx of [-1, 1]) for (const py of [0.30, 0.70]) {
      g.beginPath(); g.roundRect(cxT + sx * torsoW * 0.23 - H * 0.034, topT + torsoH * py, H * 0.068, H * 0.032, 4); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    }
    g.fillStyle = "#3a3d38"; g.fillRect(bx + 4, topT + torsoH * 0.94, torsoW - 8, H * 0.03); // belt
    g.fillStyle = "#c9a227"; g.fillRect(cxT - H * 0.015, topT + torsoH * 0.94, H * 0.03, H * 0.028);
    buttonCol(darker(s.outfitColor, 0.62));
  } else if (s.outfit === "blueshirt" || s.outfit === "shirt") {
    g.beginPath(); g.moveTo(cxT - H * 0.042, topT + 2); g.lineTo(cxT, topT + H * 0.05); g.lineTo(cxT + H * 0.042, topT + 2); g.lineWidth = 5; g.stroke();
    g.fillStyle = darker(s.outfitColor, 0.8); g.beginPath(); g.roundRect(cxT + torsoW * 0.16, topT + torsoH * 0.30, H * 0.055, H * 0.042, 3); g.fill(); g.lineWidth = 3.5; g.stroke(); // pocket
    buttonCol(darker(s.outfitColor, 0.7));
  } else if (s.outfit === "blazer") {
    g.fillStyle = s.outfitColor2 ?? "#f0e6d2"; // inner blouse panel
    g.beginPath(); g.moveTo(cxT - torsoW * 0.15, topT + 4); g.lineTo(cxT + torsoW * 0.15, topT + 4); g.lineTo(cxT + torsoW * 0.09, topT + torsoH + 14); g.lineTo(cxT - torsoW * 0.09, topT + torsoH + 14); g.closePath(); g.fill();
    g.strokeStyle = darker(s.outfitColor, 0.6); g.lineWidth = 5;
    g.beginPath(); g.moveTo(cxT - torsoW * 0.17, topT + 6); g.lineTo(cxT - 2, topT + torsoH * 0.52); g.moveTo(cxT + torsoW * 0.17, topT + 6); g.lineTo(cxT + 2, topT + torsoH * 0.52); g.stroke();
  } else if (s.outfit === "uniform") {
    for (const sx of [-1, 1]) { // gold shoulder boards
      g.fillStyle = "#c9a227"; g.beginPath(); g.roundRect(cxT + sx * torsoW * 0.34 - (sx < 0 ? H * 0.052 : 0), topT + 2, H * 0.052, H * 0.02, 3); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    }
    // ribbon bars, left chest
    const rib = ["#c2262e", "#f2f0e8", "#2e5aa8", "#c9a227"];
    rib.forEach((c, i) => { g.fillStyle = c; g.fillRect(cxT - torsoW * 0.30, topT + torsoH * (0.30 + i * 0.075), H * 0.052, H * 0.016); });
    g.fillStyle = "#2e2a1e"; g.fillRect(bx + 4, topT + torsoH * 0.94, torsoW - 8, H * 0.03);
    buttonCol("#c9a227");
  } else if (s.outfit === "batik" || s.outfit === "flannel" || s.outfit === "tee" || s.outfit === "dress") {
    if (s.outfit !== "tee") { g.beginPath(); g.moveTo(cxT - H * 0.042, topT + 2); g.lineTo(cxT, topT + H * 0.05); g.lineTo(cxT + H * 0.042, topT + 2); g.lineWidth = 5; g.stroke(); }
    if (s.outfit === "batik" || s.outfit === "flannel") buttonCol("rgba(0,0,0,0.35)");
  }
  if (s.apron) { // ep8: warung apron — bib panel + waist strap + pocket, over the torso
    const aw = torsoW * 0.60, ax = cxT - aw / 2, ay = topT + torsoH * 0.16, ah = torsoH * 0.86;
    g.fillStyle = s.apron; g.strokeStyle = INK; g.lineWidth = 5 * IK;
    g.beginPath(); g.roundRect(ax, ay, aw, ah, [6, 6, 22, 22]); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(cxT - torsoW * 0.16, topT - 2); g.lineTo(cxT - aw * 0.30, ay + 4); g.moveTo(cxT + torsoW * 0.16, topT - 2); g.lineTo(cxT + aw * 0.30, ay + 4); g.lineWidth = 7 * IK; g.stroke();
    g.lineWidth = 3.5 * IK; g.beginPath(); g.moveTo(ax + 6, ay + ah * 0.62); g.lineTo(ax + aw - 6, ay + ah * 0.62); g.stroke();
  }
  if (front(p.armL ?? "down", -1)) { drawArm(aL); }
  if (front(p.armR ?? "down", 1)) { drawArm(aR); }

  // ---- head ----
  const headPath = () => {
    g.beginPath();
    if (face === "jaw") { // cranium flowing into a wide, flatter-chinned jaw (the stocky lead)
      g.moveTo(hx - rx * 0.98, headY - ry * 0.18);
      g.bezierCurveTo(hx - rx * 1.0, headY - ry * 0.95, hx - rx * 0.45, headY - ry * 1.06, hx, headY - ry * 1.06);
      g.bezierCurveTo(hx + rx * 0.45, headY - ry * 1.06, hx + rx * 1.0, headY - ry * 0.95, hx + rx * 0.98, headY - ry * 0.18);
      g.bezierCurveTo(hx + rx * 0.97, headY + ry * 0.45, hx + rx * 0.86, headY + ry * 0.72, hx + rx * 0.72, headY + ry * 0.92);
      g.quadraticCurveTo(hx, headY + ry * 1.10, hx - rx * 0.72, headY + ry * 0.92);
      g.bezierCurveTo(hx - rx * 0.86, headY + ry * 0.72, hx - rx * 0.97, headY + ry * 0.45, hx - rx * 0.98, headY - ry * 0.18);
      g.closePath();
    } else g.ellipse(hx, headY, rx, ry, 0, 0, Math.PI * 2);
  };
  // ears
  g.fillStyle = skin; g.strokeStyle = INK; g.lineWidth = 5 * IK;
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(hx + sd * rx * 0.99, headY + ry * 0.05, headR * 0.13, headR * 0.17, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
  if (s.hijab) {
    // hem sways with lag behind the body (secondary motion, ep9)
    const hem = lagSway(p.t, 0.9) * (walk ? 9 : 4) - lean * 10;
    g.fillStyle = s.hijab; g.strokeStyle = INK; g.lineWidth = 8 * IK;
    g.beginPath();
    g.moveTo(hx - rx * 1.14, headY + ry * 0.5);
    g.bezierCurveTo(hx - rx * 1.24, headY - ry * 0.8, hx - rx * 0.55, headY - ry * 1.22, hx, headY - ry * 1.22);
    g.bezierCurveTo(hx + rx * 0.55, headY - ry * 1.22, hx + rx * 1.24, headY - ry * 0.8, hx + rx * 1.14, headY + ry * 0.5);
    g.lineTo(hx + rx * 1.04 + hem, torsoTop + H * 0.075);
    g.quadraticCurveTo(hx + hem * 0.7, torsoTop + H * 0.02 + Math.abs(hem) * 0.4, hx - rx * 1.04 + hem, torsoTop + H * 0.075);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = skin; g.beginPath(); g.ellipse(hx, headY + ry * 0.04, rx * 0.82, ry * 0.88, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = darker(s.hijab, 0.72); g.lineWidth = 4 * IK; g.stroke();
  } else {
    headPath(); g.fillStyle = skin; g.fill();
    const sh = g.createRadialGradient(hx - rx * 0.3, headY - ry * 0.4, headR * 0.2, hx, headY, headR * 1.05);
    sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(120,90,60,0.16)");
    g.fillStyle = sh; headPath(); g.fill();
    g.strokeStyle = INK; g.lineWidth = 10 * IK; headPath(); g.stroke();
  }

  // ---- face ----
  const blink = !p.cry && (p.t % 3.7) < 0.12; // cry eyes are already squeezed shut
  const eyes: Eyes = blink ? "closed" : p.eyes ?? "dot";
  const ex = rx * 0.36, ey = headY - ry * 0.05, look = (p.look ?? 0) * 6 + (p.headTilt ?? 0) * 9;
  const browW = s.brow ?? 9;
  g.fillStyle = INK; g.strokeStyle = INK;
  for (const side of [-1, 1]) {
    const x = hx + side * ex + look;
    if (p.cry) {
      // squeezed-shut crying eye: inner end up, outer end drooping, bowed down
      g.lineWidth = 6.5; g.lineCap = "round"; g.strokeStyle = INK;
      g.beginPath(); g.moveTo(x - side * 15, ey - 5);
      g.quadraticCurveTo(x, ey + 9, x + side * 15, ey + 3); g.stroke();
      // two wet lash ticks at the outer corner
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(x + side * 13, ey + 4); g.lineTo(x + side * 19, ey + 11);
      g.moveTo(x + side * 8, ey + 7); g.lineTo(x + side * 12, ey + 15); g.stroke();
      // sad brow: inner end RAISED high, slanting down-out, much thinner/softer
      // than the character's normal brow so it never reads as an angry V
      const byC = ey - headR * 0.30;
      g.globalAlpha = 0.88; g.lineWidth = Math.max(4, browW * 0.5);
      g.strokeStyle = s.browColor ?? INK;
      g.beginPath(); g.moveTo(x - side * 15, byC - 15);
      g.quadraticCurveTo(x - side * 2, byC - 17, x + side * 17, byC + 5); g.stroke();
      g.globalAlpha = 1; g.strokeStyle = INK;
      continue;
    }
    if (eyes === "closed") { g.lineWidth = 6; g.beginPath(); g.moveTo(x - 13, ey); g.lineTo(x + 13, ey); g.stroke(); }
    else if (eyes === "happy") { g.lineWidth = 6; g.beginPath(); g.arc(x, ey + 6, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (eyes === "wide") { g.fillStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.arc(x, ey, 20, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + look * 0.5, ey, 8, 0, Math.PI * 2); g.fill(); }
    else if (eyes === "half") { g.beginPath(); g.ellipse(x, ey + 3, 9, 7, 0, 0, Math.PI * 2); g.fill(); g.lineWidth = 6; g.beginPath(); g.moveTo(x - 15, ey - 3); g.lineTo(x + 15, ey - 3); g.stroke(); }
    else { g.beginPath(); g.ellipse(x, ey, 8.5, 11.5, 0, 0, Math.PI * 2); g.fill(); }
    // heavy eyelid fold — deep-set eyes under a heavy brow ridge (presiden)
    if (s.hooded) {
      g.strokeStyle = skinD; g.lineWidth = 5; g.lineCap = "round";
      g.beginPath(); g.moveTo(x - 17, ey - 11); g.quadraticCurveTo(x, ey - 23, x + 17, ey - 11); g.stroke();
      g.fillStyle = INK; g.strokeStyle = INK;
    }
    // brows — the caricature lever: weight + stern angle are per-character
    const by = ey - headR * 0.30;
    if (s.browBlock) { // thick FILLED brow blocks, inner ends dropped (the presiden glare)
      g.save(); g.translate(x, by); g.rotate(-side * 0.17);
      g.fillStyle = s.browColor ?? INK;
      const bl = 30 + browW * 2.4, bt = browW * 1.25;
      g.beginPath(); g.roundRect(-bl / 2, -bt / 2, bl, bt, bt / 2); g.fill();
      g.restore(); g.fillStyle = INK; g.strokeStyle = INK;
    } else {
      g.lineWidth = browW; g.lineCap = "round"; g.strokeStyle = s.browColor ?? INK;
      g.beginPath();
      if (eyes === "angry" || s.stern) { g.moveTo(x - side * (14 + browW * 0.4), by - 7); g.lineTo(x + side * (13 + browW * 0.4), by + 8); }
      else if (eyes === "sad") { g.moveTo(x - side * 16, by + 6); g.lineTo(x + side * 14, by - 6); }
      else if (eyes === "wide") { g.moveTo(x - 14, by - 10); g.quadraticCurveTo(x, by - 18, x + 14, by - 10); }
      else { g.moveTo(x - (13 + browW * 0.35), by); g.lineTo(x + (13 + browW * 0.35), by - 2); }
      g.stroke(); g.strokeStyle = INK;
    }
  }
  if (p.cry) { // flushed, tear-wet cheeks
    g.fillStyle = "rgba(226,110,110,0.38)";
    for (const sd of [-1, 1]) {
      g.beginPath(); g.ellipse(hx + sd * rx * 0.50, headY + ry * 0.30, rx * 0.20, ry * 0.12, 0, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = INK;
  }
  // nose — the second likeness lever: broad statesman nose vs the VP's small soft hook
  if (s.nose === "broad") {
    // rounded bulb nose in a soft skin shade (an INK outline read as a trapezoid) —
    // bowed sides, high base so it never crowds the mouth
    g.strokeStyle = darker(skin, 0.58); g.lineWidth = 5.5; g.lineCap = "round";
    g.beginPath();
    g.moveTo(hx - rx * 0.055, headY + ry * 0.03);
    g.quadraticCurveTo(hx - rx * 0.20, headY + ry * 0.16, hx - rx * 0.19, headY + ry * 0.26);
    g.quadraticCurveTo(hx - rx * 0.10, headY + ry * 0.335, hx, headY + ry * 0.335);
    g.quadraticCurveTo(hx + rx * 0.10, headY + ry * 0.335, hx + rx * 0.19, headY + ry * 0.26);
    g.quadraticCurveTo(hx + rx * 0.20, headY + ry * 0.16, hx + rx * 0.055, headY + ry * 0.03);
    g.stroke();
    g.fillStyle = darker(skin, 0.5);
    for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(hx + sd * rx * 0.095, headY + ry * 0.295, 4.2, 3.0, 0, 0, Math.PI * 2); g.fill(); }
  } else if (s.nose === "small") {
    g.strokeStyle = skinD; g.lineWidth = 5; g.lineCap = "round";
    g.beginPath(); g.moveTo(hx + 1, headY + ry * 0.05);
    g.quadraticCurveTo(hx + rx * 0.11, headY + ry * 0.19, hx + rx * 0.055, headY + ry * 0.29);
    g.quadraticCurveTo(hx + rx * 0.01, headY + ry * 0.335, hx - rx * 0.045, headY + ry * 0.30);
    g.stroke();
  }
  // cheek folds (older/heavier faces) — deep nasolabial pair + a second jaw fold +
  // an under-chin arc (the double-chin hint that sells the stocky neck)
  if (s.jowls) {
    g.strokeStyle = skinD; g.lineWidth = 5; g.lineCap = "round";
    for (const sd of [-1, 1]) {
      g.beginPath(); g.moveTo(hx + sd * rx * 0.20, headY + ry * 0.28); g.quadraticCurveTo(hx + sd * rx * 0.31, headY + ry * 0.52, hx + sd * rx * 0.25, headY + ry * 0.70); g.stroke();
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(hx + sd * rx * 0.34, headY + ry * 0.42); g.quadraticCurveTo(hx + sd * rx * 0.42, headY + ry * 0.62, hx + sd * rx * 0.38, headY + ry * 0.80); g.stroke();
      g.lineWidth = 5;
    }
    g.lineWidth = 4;
    g.beginPath(); g.moveTo(hx - rx * 0.30, headY + ry * 0.86); g.quadraticCurveTo(hx, headY + ry * 1.03, hx + rx * 0.30, headY + ry * 0.86); g.stroke();
  }
  // moustache
  if (s.moustache) {
    g.fillStyle = s.hair ?? "#4a2f22"; g.lineWidth = 4 * IK; g.strokeStyle = INK;
    for (const side of [-1, 1]) {
      g.beginPath(); g.moveTo(hx, headY + ry * 0.28);
      g.quadraticCurveTo(hx + side * rx * 0.32, headY + ry * 0.15, hx + side * rx * 0.52, headY + ry * 0.36);
      g.quadraticCurveTo(hx + side * rx * 0.28, headY + ry * 0.45, hx, headY + ry * 0.36); g.fill(); g.stroke();
    }
  }
  // mouth
  let mouth: Mouth = p.mouth ?? "smile";
  if (p.talk) mouth = Math.sin(p.t * 22) > 0.1 ? "open" : "flat";
  const my = headY + ry * (s.moustache ? 0.54 : 0.44);
  const mx = hx + (p.headTilt ?? 0) * 7;
  g.lineWidth = 6; g.strokeStyle = s.lipstick ?? INK; g.fillStyle = "#6b1e1e"; g.lineCap = "round";
  g.beginPath();
  if (mouth === "smile") { g.arc(mx, my - 14, 18, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); }
  else if (mouth === "grin") { g.moveTo(mx - 24, my - 6); g.quadraticCurveTo(mx, my + 22, mx + 24, my - 6); g.closePath(); g.fill(); g.stroke(); }
  else if (mouth === "open") { g.ellipse(mx, my, 13, 11, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
  else if (mouth === "o") { g.ellipse(mx, my, 9, 12, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
  else if (mouth === "frown") { g.arc(mx, my + 14, 16, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); }
  else if (mouth === "wavy" && p.cry) {
    // bigger trembling sob mouth (quivers on rawT, eased by the cry shake)
    const tr = Math.sin(rawT * 17) * 1.6;
    g.lineWidth = 6.5;
    g.moveTo(mx - 25, my + 2 + tr); g.quadraticCurveTo(mx - 13, my - 9 + tr, mx, my + 1 - tr);
    g.quadraticCurveTo(mx + 13, my + 10 + tr, mx + 25, my + 2 - tr); g.stroke();
  }
  else if (mouth === "wavy") { g.moveTo(mx - 18, my); g.quadraticCurveTo(mx - 9, my - 8, mx, my); g.quadraticCurveTo(mx + 9, my + 8, mx + 18, my); g.stroke(); }
  else { g.moveTo(mx - 14, my); g.lineTo(mx + 14, my); g.stroke(); }
  // ep9 tear drops: fall, fade, repeat — eased, never a hard loop cut
  if (p.tear && p.cry) {
    // streaming tears: wet streak down each cheek + two big drops per eye,
    // readable at phone size (the old single small drop vanished)
    for (const side of [-1, 1]) {
      const tx = hx + side * ex + look;
      g.strokeStyle = "rgba(127,178,224,0.55)"; g.lineWidth = 7; g.lineCap = "round";
      g.beginPath(); g.moveTo(tx + side * 4, ey + 12);
      g.quadraticCurveTo(tx + side * 10, ey + ry * 0.34, tx + side * 6, ey + ry * 0.58); g.stroke();
      // pooled tear at the squeezed eye corner
      g.fillStyle = "#9cc8ee"; g.globalAlpha = 0.95;
      g.beginPath(); g.ellipse(tx + side * 13, ey + 8, 8, 6, side * 0.5, 0, Math.PI * 2); g.fill();
      for (let d = 0; d < 2; d++) {
        const cyc = (rawT * 0.6 + (side > 0 ? 0.5 : 0) + d * 0.5) % 1;
        const dy = ey + 20 + cyc * ry * 0.62, dx = tx + side * (5 + cyc * 5);
        g.globalAlpha = Math.sin(Math.PI * Math.min(1, cyc * 1.15)) * 0.95;
        g.fillStyle = "#7fb2e0";
        g.beginPath(); g.moveTo(dx, dy - 18);
        g.quadraticCurveTo(dx + 11, dy + 3, dx, dy + 13);
        g.quadraticCurveTo(dx - 11, dy + 3, dx, dy - 18); g.fill();
        g.fillStyle = "rgba(255,255,255,0.75)";
        g.beginPath(); g.ellipse(dx - 3.5, dy + 3, 3, 5, 0.3, 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
    }
    g.strokeStyle = INK;
  } else if (p.tear) {
    for (const side of [-1, 1]) {
      const cyc = (rawT * 0.55 + (side > 0 ? 0.5 : 0)) % 1;
      const tx = hx + side * ex + look, ty = ey + 16 + cyc * ry * 0.55;
      g.globalAlpha = Math.sin(Math.PI * Math.min(1, cyc * 1.15)) * 0.9;
      g.fillStyle = "#7fb2e0";
      g.beginPath(); g.moveTo(tx, ty - 11);
      g.quadraticCurveTo(tx + 7, ty + 2, tx, ty + 8);
      g.quadraticCurveTo(tx - 7, ty + 2, tx, ty - 11); g.fill();
      g.globalAlpha = 1;
    }
  }
  // ep9 gold stud earrings, swinging with lag
  if (s.earring && !s.hijab) {
    for (const sd of [-1, 1]) {
      const sw = lagSway(p.t, sd) * 3;
      g.fillStyle = "#c9a227"; g.strokeStyle = INK; g.lineWidth = 3 * IK;
      g.beginPath(); g.arc(hx + sd * rx * 1.0 + sw, headY + ry * 0.24, 7, 0, Math.PI * 2); g.fill(); g.stroke();
    }
  }
  // glasses
  if (s.glasses) {
    g.strokeStyle = "#26221e"; g.lineWidth = 5.5 * IK;
    for (const sd of [-1, 1]) {
      const gx = hx + sd * ex + look;
      if (s.glasses === "rect") { g.beginPath(); g.roundRect(gx - 24, ey - 18, 48, 38, 7); g.stroke(); }
      else { g.beginPath(); g.arc(gx, ey, 22, 0, Math.PI * 2); g.stroke(); }
      g.beginPath(); g.moveTo(gx + sd * 24, ey - 6); g.lineTo(hx + sd * rx * 0.97, ey - 9); g.stroke();
    }
    g.beginPath(); g.moveTo(hx - ex + 24, ey - 4); g.lineTo(hx + ex - 24, ey - 4); g.stroke();
  }

  // ---- hair (under hats; peci & peaked cap sit on top of it) ----
  const hat = s.hat ?? "none";
  if (!s.hijab && s.hair) {
    const hc = s.hair, style = s.hairStyle ?? "tuft";
    g.fillStyle = hc; g.strokeStyle = INK; g.lineWidth = 5 * IK;
    const topY = headY - ry * 0.78;
    if (style === "crop") { // short crop: a thin cap hugging the skull. cropHigh raises the
      // hairline (shallower cap) so the brow line stays on skin — the presiden's grey crop
      const a0 = s.cropHigh ? Math.PI * 1.10 : Math.PI * 1.04, a1 = s.cropHigh ? Math.PI * 1.90 : Math.PI * 1.96;
      g.beginPath(); g.ellipse(hx, headY - ry * 0.13, rx * 0.99, ry * 0.9, 0, a0, a1); g.closePath(); g.fill(); g.stroke();
    } else if (style === "sidepart") { // neat side part: one smooth sweep + a parting line
      g.beginPath();
      g.moveTo(hx - rx * 0.99, headY - ry * 0.10);
      g.bezierCurveTo(hx - rx * 1.02, headY - ry * 0.88, hx - rx * 0.35, headY - ry * 1.08, hx + rx * 0.18, headY - ry * 1.05);
      g.bezierCurveTo(hx + rx * 0.78, headY - ry * 1.0, hx + rx * 1.0, headY - ry * 0.62, hx + rx * 0.99, headY - ry * 0.14);
      g.bezierCurveTo(hx + rx * 0.55, headY - ry * 0.42, hx + rx * 0.05, headY - ry * 0.34, hx - rx * 0.34, headY - ry * 0.46);
      g.bezierCurveTo(hx - rx * 0.66, headY - ry * 0.40, hx - rx * 0.88, headY - ry * 0.30, hx - rx * 0.99, headY - ry * 0.10);
      g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = darker(hc, 0.5); g.lineWidth = 4;
      g.beginPath(); g.moveTo(hx - rx * 0.52, headY - ry * 0.52); g.quadraticCurveTo(hx - rx * 0.1, headY - ry * 0.66, hx + rx * 0.42, headY - ry * 0.60); g.stroke();
    } else if (style === "bun") {
      g.beginPath(); g.ellipse(hx, headY - ry * 0.10, rx * 0.99, ry * 0.92, 0, Math.PI * 1.03, Math.PI * 1.97); g.closePath(); g.fill(); g.stroke();
      // sanggul bounce: lags the body bob (secondary motion, ep9)
      const bb = lagSway(p.t, 1.4, 0.8) * (walk ? 5 : 2);
      g.beginPath(); g.arc(hx + rx * 0.40 + bb * 0.5, headY - ry * 1.02 + bb, rx * 0.30, 0, Math.PI * 2); g.fill(); g.stroke();
    } else if (style === "tuft") { // family side tufts + three top spikes (the everyman)
      for (const side of [-1, 1]) {
        g.beginPath(); g.moveTo(hx + side * rx * 0.95, headY - ry * 0.35);
        g.quadraticCurveTo(hx + side * rx * 1.13, headY + ry * 0.08, hx + side * rx * 0.84, headY + ry * 0.33);
        g.quadraticCurveTo(hx + side * rx * 0.68, headY - ry * 0.12, hx + side * rx * 0.95, headY - ry * 0.35); g.fill(); g.stroke();
      }
      g.beginPath(); g.moveTo(hx - rx * 0.5, topY - ry * 0.05);
      for (let i = 0; i < 3; i++) { const x0 = hx - rx * 0.5 + i * rx * 0.36; g.lineTo(x0 + rx * 0.10, topY - ry * 0.34); g.lineTo(x0 + rx * 0.24, topY - ry * 0.02); }
      g.lineTo(hx + rx * 0.55, topY - ry * 0.02); g.quadraticCurveTo(hx, topY + ry * 0.22, hx - rx * 0.5, topY - ry * 0.05); g.closePath(); g.fill(); g.stroke();
    }
    if (s.fringe) { // side-swept hair: pale sheen strands combing across the near-black
      // mass, rising to one side — the young VP's tidy comb-over (dark-on-dark strands
      // would be invisible, so the sweep is drawn as sheen)
      g.strokeStyle = "rgba(240,230,210,0.30)"; g.lineCap = "round";
      for (const [dy, lw] of [[0.52, 5], [0.65, 4.5], [0.78, 4]] as const) {
        g.lineWidth = lw;
        g.beginPath(); g.moveTo(hx - rx * 0.80, headY - ry * dy);
        g.quadraticCurveTo(hx - rx * 0.05, headY - ry * (dy + 0.10), hx + rx * 0.82, headY - ry * (dy + 0.16)); g.stroke();
      }
      g.strokeStyle = INK;
    }
  }

  // ---- headwear ----
  if (hat === "peci") { // black peci: rounded trapezoid, slightly forward — the lead's signature
    g.fillStyle = s.hatColor ?? "#14151a"; g.strokeStyle = INK; g.lineWidth = 7 * IK;
    const pw = rx * 1.06, pTop = headY - ry * 1.30, pBot = headY - ry * 0.52;
    g.beginPath();
    g.moveTo(hx - pw, pBot);
    g.quadraticCurveTo(hx - pw * 0.98, pTop + ry * 0.18, hx - pw * 0.66, pTop);
    g.quadraticCurveTo(hx, pTop - ry * 0.10, hx + pw * 0.66, pTop);
    g.quadraticCurveTo(hx + pw * 0.98, pTop + ry * 0.18, hx + pw, pBot);
    g.quadraticCurveTo(hx, pBot + ry * 0.10, hx - pw, pBot);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.10)"; g.beginPath(); g.ellipse(hx - pw * 0.34, pTop + ry * 0.16, pw * 0.30, ry * 0.10, -0.15, 0, Math.PI * 2); g.fill();
  } else if (hat === "peaked") { // service cap: dome + gold band + flat brim across the brow
    g.fillStyle = s.hatColor ?? "#46512f"; g.strokeStyle = INK; g.lineWidth = 7 * IK;
    g.beginPath();
    g.moveTo(hx - rx * 1.02, headY - ry * 0.52);
    g.bezierCurveTo(hx - rx * 1.04, headY - ry * 1.06, hx - rx * 0.4, headY - ry * 1.24, hx, headY - ry * 1.24);
    g.bezierCurveTo(hx + rx * 0.4, headY - ry * 1.24, hx + rx * 1.04, headY - ry * 1.06, hx + rx * 1.02, headY - ry * 0.52);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#c9a227"; g.fillRect(hx - rx * 1.02, headY - ry * 0.62, rx * 2.04, ry * 0.13);
    g.fillStyle = "#20242a"; g.beginPath(); g.ellipse(hx, headY - ry * 0.44, rx * 1.16, ry * 0.13, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = "#c9a227"; g.beginPath(); g.arc(hx, headY - ry * 0.80, headR * 0.11, 0, Math.PI * 2); g.fill(); g.lineWidth = 3; g.stroke();
  } else if (hat === "cap") { // work cap (billboard crew)
    g.fillStyle = s.hatColor ?? "#c2542e"; g.strokeStyle = INK; g.lineWidth = 6 * IK;
    g.beginPath();
    g.moveTo(hx - rx * 0.98, headY - ry * 0.42);
    g.bezierCurveTo(hx - rx * 0.95, headY - ry * 1.02, hx + rx * 0.95, headY - ry * 1.02, hx + rx * 0.98, headY - ry * 0.42);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = darker(s.hatColor ?? "#c2542e", 0.8);
    g.beginPath(); g.ellipse(hx + rx * 0.35, headY - ry * 0.36, rx * 0.85, ry * 0.12, 0.06, 0, Math.PI * 2); g.fill(); g.stroke();
  }

  // late soft brows (wapres): his side-part hairline sags to the brow line and the hair
  // pass (drawn after the face) would paint over them — redraw his brows over the edge
  if (s.fringe) {
    g.lineWidth = browW; g.lineCap = "round"; g.strokeStyle = s.browColor ?? INK;
    for (const side of [-1, 1]) {
      const x = hx + side * ex + look, by2 = ey - headR * 0.30;
      g.beginPath(); g.moveTo(x - (13 + browW * 0.35), by2); g.lineTo(x + (13 + browW * 0.35), by2 - 2); g.stroke();
    }
    g.strokeStyle = INK;
  }

  // props held in hand
  const prop = p.prop ?? "none";
  if (prop !== "none") {
    const A = (p.propHand ?? "R") === "R" ? aR : aL;
    drawPropBaru(g, prop, A.hx, A.hy, p.t, (p.propHand ?? "R") === "R" ? 1 : -1, IK);
  }
  if (front(p.armL ?? "down", -1)) hand(g, aL.hx, aL.hy, skin, 16, IK);
  if (front(p.armR ?? "down", 1)) hand(g, aR.hx, aR.hy, skin, 16, IK);
  for (const [A, a] of [[aL, p.armL], [aR, p.armR]] as const) if (["up", "wave"].includes(a ?? "")) { drawArm(A); hand(g, A.hx, A.hy, skin, 16, IK); }
  return { headY, hipY };
}
