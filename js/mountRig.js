import {CHARACTER_GEOMETRY} from './characterGeometry.js';
export const MOUNT_SCALE=1.70;
export const MOUNT_RIGS=Object.freeze({
 su_tu:{seatX:-3,seatY:-25},dai_bang:{seatX:-2,seatY:-25},ca_map:{seatX:-3,seatY:-28},ca_voi:{seatX:-4,seatY:-30},rong_xanh:{seatX:-3,seatY:-28}
});
export function getMountRig(id,time=0,flip=false,animState='idle'){
 const r=MOUNT_RIGS[id];if(!r)return{mounted:false,bob:0,saddle:{x:0,y:0},rider:{x:0,y:0}};
 const bob=animState==='walk'?Math.sin(time*12)*.7:0,dir=flip?-1:1;
 return{mounted:true,bob,saddle:{x:r.seatX*dir*MOUNT_SCALE,y:r.seatY*MOUNT_SCALE+bob},rider:{x:r.seatX*dir*MOUNT_SCALE,y:r.seatY*MOUNT_SCALE+bob-CHARACTER_GEOMETRY.hipY}};
}
export function seatedPose(p){return{...p,air:false,bob:0,headBob:0,squash:0,nearKnee:[19,-18],farKnee:[14,-18],nearFoot:[17,-5],farFoot:[12,-7],scarf:2};}
