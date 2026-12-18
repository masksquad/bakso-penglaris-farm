import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const ALL='pos:0,2.5,6.2,2.05',C='pos:0,2.6,6.2,1.45',L='pos:-0.9,2.6,6.2,1.45',Rt='pos:0.9,2.6,6.2,1.45';
export const TAKES: Take[] = [
  {name:'s1',why:'fosil hook',keys:[K(R.s1,[C],'FS',0,7,44,{push:1.04}),K(2.0,[C],'FS',-4,6,42,{move:'dolly',lead:0.2,dur:0.9,push:1.12})]},
  {name:'s2',why:'dino meteor angka',keys:[K(R.s2,[ALL],'FS',0,8,46,{push:1.03}),K(5.8,[C],'FS',4,7,42,{move:'arc',lead:0.2,dur:0.8,push:1.1})]},
  {name:'s3',why:'kapal 1938',keys:[K(R.s3,[ALL],'FS',-5,8,46,{push:1.03}),K(10.2,[Rt],'FS',-4,7,42,{move:'dolly',lead:0.2,dur:0.9,push:1.1})]},
  {name:'s4',why:'ikan dek zoom sirip',keys:[K(R.s4,[C],'FS',0,7,42,{push:1.05}),K(15.0,[Rt],'FS',-6,6,40,{move:'arc',lead:0.2,dur:0.9,push:1.16})]},
  {name:'s5',why:'museum kaget',keys:[K(R.s5,[ALL],'FS',0,8,46,{push:1.03}),K(19.4,[L],'FS',5,7,42,{move:'dolly',lead:0.2,dur:0.8,push:1.1})]},
  {name:'s6',why:'peta manado',keys:[K(R.s6,[ALL],'FS',0,8,46,{push:1.04}),K(23.6,[Rt],'FS',-4,7,42,{move:'arc',lead:0.2,dur:0.8,push:1.12})]},
  {name:'s7',why:'pasar manado',keys:[K(R.s7,[ALL],'FS',5,8,46,{push:1.04})]},
  {name:'s8',why:'laut dalam sulawesi',keys:[K(R.s8,[ALL],'FS',0,8,46,{push:1.02}),K(30.5,[C],'FS',-4,7,42,{move:'dolly',lead:0.2,dur:1.0,push:1.12})]},
];
export const KICKS: Kick[] = [{t:0.15,a:0.55,z:0.4},{t:4.0,a:0.65,z:0.45},{t:7.5,a:0.5,z:0.4},{t:12.8,a:0.55,z:0.4},{t:17.2,a:0.5,z:0.4},{t:21.6,a:0.55,z:0.42},{t:25.6,a:0.5,z:0.4},{t:27.8,a:0.55,z:0.42}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t:0.15,a:0.22},{t:5.8,a:0.3},{t:21.6,a:0.22},{t:30.5,a:0.2}];
