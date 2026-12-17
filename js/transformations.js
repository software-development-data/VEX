import {heroRace} from './heroRaces.js';
import geometry from '../assets/painted/transform-geometry.js';
// Forms are additive state: existing character, combat, mount and disciple names remain stable.
export const RAGE_DURATION=12,RAGE_COOLDOWN=45;
export function ensureTransformations(state){
 state.heroRace=heroRace(state).id;
 const d=state.disciple;
 for(const key of ['rageTimer','rageCooldown','formFlash'])if(!Number.isFinite(d[key])||d[key]<0)d[key]=0;
 if(d.name==='Tiểu Đồng Linh Ấn')d.name='Ifrit';
 if(!Number.isFinite(state.heroTransformFlash))state.heroTransformFlash=0;
 return state;
}
export function heroForm(state){return state.awakenedTimer>0?heroRace(state).form:'human';}
export function discipleForm(state){return state.disciple.rageTimer>0?'rage':'female';}
export function activateDiscipleRage(state){
 ensureTransformations(state);const d=state.disciple;
 if(!d.unlocked||d.rageTimer>0||d.rageCooldown>0)return false;
 d.rageTimer=RAGE_DURATION;d.rageCooldown=RAGE_COOLDOWN;d.formFlash=.65;return true;
}
export function tickTransformations(state,dt){
 ensureTransformations(state);const d=state.disciple,wasRage=d.rageTimer>0;
 d.rageTimer=Math.max(0,d.rageTimer-dt);d.rageCooldown=Math.max(0,d.rageCooldown-dt);d.formFlash=Math.max(0,d.formFlash-dt);state.heroTransformFlash=Math.max(0,state.heroTransformFlash-dt);
 if(wasRage&&d.rageTimer===0)d.formFlash=.5;
 // Respect a resting disciple. Protection is checked before automatic healing consumes potions.
 if(d.mode!=='rest'&&d.rageCooldown<=0&&(state.awakenedTimer>0||state.hp>0&&state.hp/state.derived.maxHp<.35))activateDiscipleRage(state);
}
export function dragonSkillOrigin(player){const dir=player.flip?-1:1;const g=geometry.dragon;return{x:player.x+dir*(g.mouth[0]-g.pivot[0])/g.worldScale,y:player.y+(g.mouth[1]-g.pivot[1])/g.worldScale};}

export function tickHeroAwakening(state,dt){const before=state.awakenedTimer||0;state.awakenedTimer=Math.max(0,before-Math.max(0,dt));return before>0&&state.awakenedTimer===0;}
