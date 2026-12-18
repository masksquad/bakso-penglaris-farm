import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f:number):Stage{
  const s=shotAt(f),extra:string[]=['laut','coelacanth'];
  if(['s1','s2','s5'].includes(s.name))extra.push('sparkle');
  if(s.name==='s2')extra.push('shake');
  return {people:[],carts:[],extra,cars:[],meters:[],things:{},clock:0,nStoryCars:0};
}
