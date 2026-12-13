// Kontrakan solids for checkers: kampung houses + kontrakan hero + pagar + pos ronda + meja.
import {kampungSolids} from '../../engine/kits/kampung/kampung';
type Box = [number, number, number, number, number, number, string];
const SET: Box[] = [
  [-2.7, 1.3, 0, 3.5, 1.0, 3.0, 'kontrakan'],
  [-2.85, -0.55, 0, 0.78, 4.18, 4.32, 'pagar kiri'],
  [1.25, 1.5, 0, 0.78, 4.18, 4.32, 'pagar kanan'],
  [3.7, 5.5, 0, 2.6, 2.7, 4.3, 'pos ronda'],
  [-0.72, 0.72, 0, 0.45, 5.68, 6.12, 'meja patungan'],
  [-4.85, -4.55, 0, 2.2, 3.35, 3.65, 'pohon kiri'],
];
export const SOLIDS: Box[] = [...kampungSolids(), ...SET];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
