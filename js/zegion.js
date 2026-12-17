import {ensureCompanionProgression,COMPANION_SKILLS} from './companionProgression.js';
import {updateAbilityCompanion} from './actorAbilities.js';
export const ZEGION_SKILLS=COMPANION_SKILLS.zegion;
export function ensureZegion(state){return ensureCompanionProgression(state);}
export function createZegionActor(){return{x:210,y:232,vy:0,isGrounded:true,isFlying:false,desiredY:232,flip:false,animState:'idle',animTime:0,actionTime:0,actionTimer:0,attackCd:0,mistCd:0,cloneCd:0,mistTimer:0,clones:[],pendingStrike:null};}
export function resetZegion(actor,player){Object.assign(actor,createZegionActor(),{x:player.x+54,y:player.y});}
export function updateZegion(dt,actor,player,state,world,combat){ensureCompanionProgression(state);updateAbilityCompanion(dt,actor,'zegion',player,state,world,combat);}
