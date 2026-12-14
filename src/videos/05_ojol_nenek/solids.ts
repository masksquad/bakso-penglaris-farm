// Ojol Nenek solids for checkers: kampung houses + rumah kosong kanan +
// kuburan kiri + pos ronda + warung jauh + pohon besar.
import {kampungSolids} from '../../engine/kits/kampung/kampung';
type Box = [number, number, number, number, number, number, string];
const SET: Box[] = [
  [0.5, 4.1, 0, 3.6, 1.0, 3.0, 'rumah kosong'],
  [-3.7, -0.6, 0, 0.95, 4.12, 4.32, 'pagar kuburan'],
  [5.85, 7.95, 0, 3.0, 3.55, 4.55, 'pos ronda'],
  [-10.1, -6.3, 0, 3.2, 0.1, 2.7, 'warung jauh'],
  [-2.35, -1.95, 0, 3.4, 0.9, 1.3, 'pohon besar'],
  [4.35, 4.65, 0, 3.9, 5.45, 5.75, 'lampu gang'],
];
export const SOLIDS: Box[] = [...kampungSolids(), ...SET];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
