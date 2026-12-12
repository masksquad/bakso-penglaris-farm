// TEMPLATE set: pick kits (engine/kits/*) + story props. Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {KulkasBaru, BukuArisan, PosRonda, KucingTidur, KwitansiRS} from '../../engine/kits/legacy/props-ep9';
import {Volcano} from '../../engine/kits/legacy/props-ep7';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);
export const SetAfter: React.FC<P> = ({f}) => (<>
  <KulkasBaru p={[0.85, 0, -0.4]} s={0.8} t={f / 30} />
  <BukuArisan p={[-0.75, 1.15, -0.2]} s={2.4} />
  <KwitansiRS p={[0.75, 1.5, -0.2]} s={2.4} />
  <PosRonda p={[-1.5, 0, -3.5]} s={0.7} />
  <KucingTidur p={[-0.7, 0, 0.15]} s={1.4} t={f / 30} />
  <Volcano pos={[-9, 0, -16]} h={14} r={8} />
</>);
