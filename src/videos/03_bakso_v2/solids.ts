// ep10 solids for checkers: kampung houses + dua warung stalls/gerobak/meja/becak.
import {kampungSolids} from '../../engine/kits/kampung/kampung';
type Box = [number, number, number, number, number, number, string];
const WARUNG: Box[] = [
  [-3.6, -0.4, 0, 3.2, 2.5, 4.15, 'warung kiri'],
  [0.4, 3.6, 0, 3.2, 2.5, 4.15, 'warung kanan'],
  [-3.2, -1.7, 0, 1.05, 4.55, 5.35, 'gerobak kiri'],
  [1.8, 3.3, 0, 1.05, 4.55, 5.35, 'gerobak kanan'],
  [-3.3, -1.0, 0, 0.78, 5.75, 6.55, 'meja kiri'],
  [1.05, 3.35, 0, 0.78, 5.75, 6.55, 'meja kanan'],
  [-6.95, -4.85, 0, 1.0, 7.95, 9.25, 'becak'],
];
export const SOLIDS: Box[] = [...kampungSolids(), ...WARUNG];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
