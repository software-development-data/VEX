import {SKILL_CLIPS} from './skillChoreography.js';
// The painted active palm is frame 3. Its transition must coincide with gameplay release.
export function paintedCastFrame(o={}){
 const clip=SKILL_CLIPS[o.skillId]||SKILL_CLIPS.fireball,t=Math.max(0,o.actionTime||0)*clip.duration/(o.actionDuration||clip.duration);
 if(t<clip.release-1e-8)return Math.min(2,Math.floor(t/clip.release*3));
 return Math.min(5,3+Math.floor(Math.max(0,t-clip.release)/Math.max(.001,clip.duration-clip.release)*3));
}
