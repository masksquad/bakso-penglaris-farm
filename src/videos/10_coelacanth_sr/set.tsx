// Coelacanth SEMI-REAL laut dalam — gambar semi-real per shot + animasi layer beneran:
// parallax beda kecepatan, partikel air/debu/ember, ikan cutout berenang sway, gelombang,
// sinar permukaan, peta SVG arc animasi. Bukan kartun kit, bukan zoom still doang.
import React, {useMemo} from 'react';
import {staticFile} from 'remotion';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {WORDS} from './timeline';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '10_coelacanth_sr/mix.wav', bed: null};
export const useSetData = () => useMemo(() => ({ready: true}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = () => null;
export const SetAfter: React.FC<P> = () => null;

const SHOTS: {t: number; img: string | null; card: [string, string]; bg: string}[] = [
  {t: 0, img: 'fossil', card: ['DIKIRA PUNAH', 'BARENG DINOSAURUS!'], bg: '#0d2436'},
  {t: 5.6, img: 'meteor', card: ['66 JUTA TAHUN', 'FOSILNYA DOANG'], bg: '#5e2a10'},
  {t: 7.3, img: 'trawler', card: ['22 DES 1938', 'KETANGKEP HIDUP!'], bg: '#123a5e'},
  {t: 14.85, img: 'fish-deck', card: ['SIRIPNYA', 'KAYAK KAKI!'], bg: '#0e5a7a'},
  {t: 17.85, img: 'museum', card: ['FOSIL HIDUP!', 'ILMUWAN KAGET'], bg: '#c2262e'},
  {t: 21.75, img: null, card: ['PLOT TWIST!', '1997 DI MANADO'], bg: '#0e6e4a'},
  {t: 27.55, img: 'market', card: ['PASAR IKAN', 'MANADO, SULAWESI'], bg: '#7a4a10'},
  {t: 29.3, img: 'deepsea', card: ['MASIH BERENANG', 'DI LAUT INDONESIA!'], bg: '#04263c'},
];
const END = 35.6;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
// deterministic pseudo-random
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Particles: React.FC<{rt: number; kind: string; w: number; h: number}> = ({rt, kind, w, h}) => {
  const n = kind === 'bubble' ? 42 : 34;
  const items = [];
  for (let i = 0; i < n; i++) {
    const seed = i * 7 + kind.length * 131;
    const x0 = rnd(seed), sp = 0.5 + rnd(seed + 1), sz = 3 + rnd(seed + 2) * (kind === 'bubble' ? 13 : 7);
    let x = x0 * w, y = 0, op = 0.5;
    if (kind === 'bubble' || kind === 'ember') { // naik
      const cyc = (rt * 0.09 * sp + rnd(seed + 3)) % 1;
      y = h * (1.05 - cyc * 1.15); x += Math.sin(rt * 2 + i) * 14; op = 0.75 * Math.sin(cyc * Math.PI);
    } else if (kind === 'spray') { // cipratan dari bawah
      const cyc = (rt * 0.55 * sp + rnd(seed + 3)) % 1;
      y = h * (1.02 - cyc * 0.5); x += (rnd(seed + 4) - 0.5) * 90 * cyc; op = 0.8 * (1 - cyc);
    } else { // debu melayang turun pelan
      const cyc = (rt * 0.03 * sp + rnd(seed + 3)) % 1;
      y = h * cyc; x += Math.sin(rt * 0.7 + i * 1.7) * 26; op = 0.4 * Math.sin(cyc * Math.PI);
    }
    const col = kind === 'ember' ? '255,170,60' : kind === 'bubble' ? '190,230,255' : '255,255,255';
    items.push(<div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: '50%',
      background: kind === 'bubble' ? `radial-gradient(circle at 35% 35%, rgba(255,255,255,.95), rgba(${col},.18) 65%)` : `rgba(${col},${op})`,
      opacity: op, pointerEvents: 'none'}} />);
  }
  return <>{items}</>;
};

const MapShot: React.FC<{local: number; w: number; h: number}> = ({local, w, h}) => {
  const k = w / 1080;
  const prog = ease(local / 3.4);
  // arc Afrika Selatan (kiri bawah) -> Manado (kanan atas), koordinat viewBox 1080x1920
  const A = [215, 1330], B = [855, 560], C = [520, 640];
  const pt = (t: number) => {
    const u = 1 - t;
    return [u * u * A[0] + 2 * u * t * C[0] + t * t * B[0], u * u * A[1] + 2 * u * t * C[1] + t * t * B[1]];
  };
  const [fx, fy] = pt(prog);
  const pin = (x: number, y: number, label: string, sub: string, col: string, on: number, lx: number, ly: number) => (
    <g opacity={on}>
      <circle cx={x} cy={y} r={26 + 10 * Math.sin(local * 5)} fill="none" stroke={col} strokeWidth={6} opacity={0.65} />
      <circle cx={x} cy={y} r={17} fill={col} stroke="#fff" strokeWidth={6} />
      <text x={lx} y={ly} textAnchor="middle" fontFamily="'Archivo Black',Impact,sans-serif" fontSize={50} fill="#fff"
        stroke="#04263c" strokeWidth={9} paintOrder="stroke">{label}</text>
      <text x={lx} y={ly + 54} textAnchor="middle" fontFamily="'Archivo Black',Impact,sans-serif" fontSize={44} fill="#ffd91a"
        stroke="#04263c" strokeWidth={9} paintOrder="stroke">{sub}</text>
    </g>);
  return (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#06283f 0%,#0a4468 55%,#06283f 100%)', overflow: 'hidden'}}>
      {/* laut: gelombang garis bergerak */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{position: 'absolute', left: -200 + ((local * (26 + i * 9)) % 200), top: h * (0.16 + i * 0.14), width: w + 400, height: 3 * k,
          background: 'repeating-linear-gradient(90deg, rgba(150,215,255,.30) 0 90px, transparent 90px 200px)', borderRadius: 4}} />
      ))}
      <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
        {/* benua Afrika kasar (kiri) */}
        <path d="M150,780 L300,725 L420,760 L470,850 L520,900 L455,950 L430,1050 L400,1180 L320,1340 L245,1450 L205,1330 L190,1160 L150,1030 L95,960 L110,860 Z"
          fill="#c9a45c" stroke="#8a6a30" strokeWidth={7} opacity={0.96} />
        {/* Sulawesi bentuk K kasar (kanan atas) */}
        <path d="M790,430 L880,400 L905,470 L960,440 L985,510 L900,545 L905,640 L845,700 L815,600 L745,640 L720,560 L790,520 Z"
          fill="#5da85e" stroke="#2e6b30" strokeWidth={7} opacity={0.96} />
        <path d={`M${A[0]},${A[1]} Q${C[0]},${C[1]} ${B[0]},${B[1]}`} fill="none" stroke="#ffd91a" strokeWidth={10}
          strokeDasharray="26 20" strokeDashoffset={-local * 90} opacity={0.95} />
        {pin(A[0], A[1], 'AFRIKA SELATAN', '1938', '#ff5347', 1, 330, 1470)}
        {pin(B[0], B[1], 'MANADO', '1997', '#37e08b', clamp01((prog - 0.82) / 0.15), 820, 790)}
      </svg>
      {/* ikan cutout berenang sepanjang arc */}
      <img src={staticFile('10_coelacanth_sr/fish-cutout.png')} style={{position: 'absolute', width: 330 * k,
        left: (fx / 1080) * w - 165 * k, top: (fy / 1920) * h - 90 * k,
        transform: `rotate(${Math.sin(local * 6) * 7 - 12}deg) scaleY(${1 + Math.sin(local * 9) * 0.04})`,
        filter: 'drop-shadow(0 14px 18px rgba(0,0,0,.5))'}} />
    </div>);
};

const ShotLayer: React.FC<{idx: number; rt: number; w: number; h: number; opacity: number}> = ({idx, rt, w, h, opacity}) => {
  const s = SHOTS[idx];
  const next = idx + 1 < SHOTS.length ? SHOTS[idx + 1].t : END;
  const dur = next - s.t, local = rt - s.t, p = clamp01(local / dur);
  const k = w / 1080;
  if (!s.img) return <div style={{position: 'absolute', inset: 0, opacity}}><MapShot local={local} w={w} h={h} /></div>;
  // gerak kamera per shot: push/pan/roll beda-beda (parallax: bg pelan, fg partikel cepat)
  let scale = 1.12 + p * 0.1, tx = 0, ty = 0, rot = 0;
  if (idx === 0) { scale = 1.08 + p * 0.16; ty = -p * 30 * k; }
  if (idx === 1) { scale = 1.1 + p * 0.12; tx = Math.sin(local * 22) * 5 * k * Math.max(0, 1 - local); ty = Math.cos(local * 19) * 4 * k * Math.max(0, 1 - local); }
  if (idx === 2) { scale = 1.13 + p * 0.05; ty = Math.sin(local * 1.9) * 13 * k; rot = Math.sin(local * 1.55) * 1.15; tx = Math.sin(local * 1.2) * 8 * k; }
  if (idx === 3) { scale = 1.22 - p * 0.1; tx = (0.5 - p) * 90 * k; ty = Math.sin(local * 2.4) * 5 * k; }
  if (idx === 4) { scale = 1.1 + p * 0.1; tx = (p - 0.5) * 56 * k; }
  if (idx === 6) { scale = 1.12 + p * 0.08; tx = (0.5 - p) * 64 * k; ty = -p * 18 * k; }
  if (idx === 7) { scale = 1.09 + p * 0.07; tx = Math.sin(local * 0.8) * 12 * k; ty = Math.cos(local * 0.65) * 10 * k; }
  const kind = idx === 1 ? 'ember' : idx === 2 || idx === 3 ? 'spray' : idx === 7 ? 'bubble' : 'dust';
  return (
    <div style={{position: 'absolute', inset: 0, opacity, overflow: 'hidden', background: '#04121f'}}>
      <img src={staticFile(`10_coelacanth_sr/${s.img}.jpg`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', transform: `scale(${scale}) translate(${tx}px,${ty}px) rotate(${rot}deg)`}} />
      {/* sinar permukaan laut dalam */}
      {idx === 7 && [0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', top: -h * 0.1, left: w * (0.14 + i * 0.3) + Math.sin(local * 0.9 + i * 2) * 34 * k,
          width: 120 * k, height: h * 0.85, transform: 'rotate(14deg)',
          background: 'linear-gradient(180deg, rgba(170,225,255,.30), rgba(170,225,255,0))', filter: 'blur(6px)'}} />
      ))}
      {/* ikan cutout berenang di laut dalam */}
      {idx === 7 && (() => {
        const swim = ease(p);
        const fx = w * (-0.42 + swim * 1.15), fy = h * 0.52 + Math.sin(local * 2.1) * 26 * k;
        return <img src={staticFile('10_coelacanth_sr/fish-cutout.png')} style={{position: 'absolute', width: 860 * k, left: fx, top: fy,
          transform: `rotate(${Math.sin(local * 2.1 + 0.6) * 4.5}deg) scaleY(${1 + Math.sin(local * 7.5) * 0.035})`,
          filter: 'brightness(.92) drop-shadow(0 18px 24px rgba(0,0,0,.55))'}} />;
      })()}
      {/* gelombang foreground bawah (kapal/dek) */}
      {(idx === 2 || idx === 3) && (
        <div style={{position: 'absolute', left: -w * 0.25 + Math.sin(local * 2.6) * 26 * k, bottom: -h * 0.045, width: w * 1.5, height: h * 0.11,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(190,235,255,.55), rgba(20,90,140,.0) 70%)', borderRadius: '50%'}} />
      )}
      <Particles rt={rt} kind={kind} w={w} h={h} />
      {/* vignette */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 46%, transparent 58%, rgba(2,10,18,.5) 100%)'}} />
    </div>);
};

export const Overlay: React.FC<{rt: number; width: number; height: number}> = ({rt, width, height}) => {
  const k = width / 1080, F = '"Archivo Black", Impact, sans-serif';
  let idx = 0;
  for (let i = 0; i < SHOTS.length; i++) if (rt >= SHOTS[i].t) idx = i;
  const s = SHOTS[idx], local = rt - s.t;
  const fade = idx > 0 ? clamp01(local / 0.28) : 1;
  const pop = local < 0 ? 0 : local < 0.12 ? 0.7 + (local / 0.12) * 0.42 : local < 0.2 ? 1.12 - ((local - 0.12) / 0.08) * 0.12 : 1;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#04121f'}}>
      {fade < 1 && <ShotLayer idx={idx - 1} rt={rt} w={width} h={height} opacity={1} />}
      <ShotLayer idx={idx} rt={rt} w={width} h={height} opacity={fade} />
      {(() => { let ci = -1; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][1] <= rt) ci = i;
        if (ci < 0) return null; const end = WORDS[ci][2] + 0.6, next = WORDS[ci + 1] ? WORDS[ci + 1][1] : 1e9;
        if (rt > Math.min(end, next)) return null;
        const txt = WORDS[ci][0].replace(/[^\p{L}\p{N}'-]/gu, '').toUpperCase(); if (!txt) return null;
        const age = rt - WORDS[ci][1];
        const sp = age < 0.07 ? 0.8 + (age / 0.07) * 0.28 : age < 0.13 ? 1.08 - ((age - 0.07) / 0.06) * 0.08 : 1;
        const size = Math.min(92, Math.max(54, 760 / Math.max(4, txt.length)));
        return <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.82, transform: `translateY(-50%) scale(${sp})`, textAlign: 'center',
          fontFamily: F, fontSize: size * k, lineHeight: 1.1, color: '#ffd91a', letterSpacing: -0.5 * k,
          WebkitTextStroke: `${13 * k}px #111014`, paintOrder: 'stroke fill' as any, textShadow: `0 ${6 * k}px ${12 * k}px rgba(0,0,0,.5)`, padding: `0 ${40 * k}px`, zIndex: 5}}>{txt}</div>; })()}
      {/* kartu teks atas */}
      <div style={{position: 'absolute', left: 0, right: 0, top: height * 0.115, transform: `translateY(-50%) scale(${pop})`, textAlign: 'center', pointerEvents: 'none'}}>
        <div style={{display: 'inline-block', background: s.bg, border: `${7 * k}px solid rgba(255,255,255,.9)`, borderRadius: 26 * k,
          padding: `${18 * k}px ${34 * k}px`, boxShadow: `0 ${12 * k}px ${26 * k}px rgba(0,0,0,.5)`}}>
          {s.card.map((txt, i) => (
            <div key={i} style={{fontFamily: F, fontSize: Math.min(88, 940 / (txt.length * 0.74)) * k, lineHeight: 1.06,
              color: i === 0 ? '#ffffff' : '#ffd91a', whiteSpace: 'nowrap'}}>{txt}</div>
          ))}
        </div>
      </div>
    </div>);
};
