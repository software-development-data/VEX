import {PROVINCES} from './data/provinces.js';
// A reversible route through all 34 maps. Walking is unrestricted;
// waypoint unlocks and fast travel retain their own progression rules.
export function edgeDestination(provinceId,direction){
 if(provinceId==='trangtrai')return PROVINCES.find(p=>p.id==='hanoi');
 const index=PROVINCES.findIndex(p=>p.id===provinceId);
 if(index<0||!direction)return null;
 return PROVINCES[(index+(direction>0?1:-1)+PROVINCES.length)%PROVINCES.length];
}
export function crossedMapExit(x,movement,left,right){
 if(movement>0&&x>=right-16)return 1;
 if(movement<0&&x<=left+16)return -1;
 return 0;
}
