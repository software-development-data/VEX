import {fighterPose} from './fighterPose.js';
import {SKILL_CLIPS} from './skillChoreography.js';
// A fixed 36-frame contract. Coordinates are in world pixels, before rasterization.
export const SPRITE_GRID=128;
export const SPRITE_PIVOT=Object.freeze({x:64,y:128});
export const SPRITE_SCALE=1.8;
export const SPRITE_CLIPS=Object.freeze({
 idle:{start:0,count:6,times:[0,.24,.52,.84,1.16,1.48],duration:1.8,loop:true},
 walk:{start:6,count:12,times:Array.from({length:12},(_,i)=>i/18),duration:12/18,loop:true},
 jump:{start:18,count:6,times:[0,.10,.22,.38,.52,.64],duration:.76,loop:false},
 attack:{start:24,count:6,times:[0,.075,.13,.17,.24,.32],duration:.32,loop:false},
 cast:{start:30,count:6,times:[0,.09,.17,.25,.35,.46],duration:.46,loop:false}
});
// Contact, compression, passing, high point; then the opposite leg repeats the cycle.
const FEET=[[8,-2,5,-10],[5,-2,3,-10],[2,-2,1,-10],[-2,-2,-1,-10],[-5,-2,-3,-10],[-8,-2,-5,-10],[-6,-5,-6,-13],[-3,-8,-5,-15],[1,-10,-2,-16],[5,-8,2,-15],[8,-5,5,-13],[9,-3,6,-11]];
const IDLE_HEAD=[0,-.25,-.55,-.7,-.45,-.15];
export function spritePose(frame,skillId='fireball'){
 if(!Number.isInteger(frame)||frame<0||frame>=36)throw new RangeError('Sprite frame must be 0..35');
 const state=Object.keys(SPRITE_CLIPS).find(k=>frame>=SPRITE_CLIPS[k].start&&frame<SPRITE_CLIPS[k].start+SPRITE_CLIPS[k].count),clip=SPRITE_CLIPS[state],i=frame-clip.start;
 let actionTime=clip.times[i];if(state==='cast')actionTime=(SKILL_CLIPS[skillId]||SKILL_CLIPS.fireball).frames[i].t;
 const pose=fighterPose({animState:state,animTime:0,actionTime,skillId,actionDuration:state==='cast'?(SKILL_CLIPS[skillId]||SKILL_CLIPS.fireball).duration:.32,vy:state==='jump'?[-225,-150,-45,45,150,225][i]:0});
 // No interpolated joints are evaluated by the live draw loop. Each full pose is baked once.
 pose.bob=0;pose.squash=0;pose.headBob=state==='idle'?IDLE_HEAD[i]:0;pose.blink=state==='idle'&&i===5;pose.scarf=[0,.7,1.1,.6,-.3,-.6][i%6];
 if(state==='idle'){
  pose.nearHand=[10,-18+IDLE_HEAD[i]*.45];pose.nearElbow=[11,-24+IDLE_HEAD[i]*.3];
  pose.farHand=[-10,-18+IDLE_HEAD[i]*.25];pose.farElbow=[-11,-24];
 }
 if(state==='walk'){
  const near=FEET[i],far=FEET[(i+6)%12];pose.nearFoot=near.slice(0,2);pose.nearKnee=near.slice(2);pose.farFoot=far.slice(0,2);pose.farKnee=far.slice(2);
  const swing=near[0]/8;pose.nearHand=[9-swing*3,-19+swing];pose.nearElbow=[10-swing,-25];pose.farHand=[-10+swing*3,-18-swing];pose.farElbow=[-10+swing,-24];pose.lean=1;pose.headBob=[0,-.2,-.45,-.65,-.4,-.15][i%6];pose.scarf=3+[0,1,1.5,.6,-.7,-1][i%6];
 }
 return pose;
}
function stepIndex(times,t){let i=0;while(i+1<times.length&&t>=times[i+1]-1e-8)i++;return i;}
export function spriteFrame(o={}){
 let state=o.animState||'idle';if(state==='fly'||state==='dash')state='jump';if(!SPRITE_CLIPS[state])state='idle';
 const clip=SPRITE_CLIPS[state];let i;
 if(state==='jump')i=Math.max(0,Math.min(5,Math.round(((o.vy||0)+225)/450*5)));
 else if(state==='cast'){
  const skill=SKILL_CLIPS[o.skillId]||SKILL_CLIPS.fireball,t=Math.max(0,o.actionTime||0)*skill.duration/(o.actionDuration||skill.duration);i=stepIndex(skill.frames.map(f=>f.t),t);
 }else if(state==='attack')i=stepIndex(clip.times,Math.max(0,o.actionTime||0)*clip.duration/(o.actionDuration||clip.duration));
 else {const t=((o.animTime||0)%clip.duration+clip.duration)%clip.duration;i=stepIndex(clip.times,t);}
 return clip.start+i;
}
