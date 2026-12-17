import {adultCompanionScale70} from './visualScale70.js';
export const COMPANION_POSES=Object.freeze(['idle','run-contact','run-pass','run-opposite','punch','cast-prepare','palm-cast','cast-recover','jump','fly','hurt','land']);
export const COMPANION_FORM_POSES=Object.freeze(['idle','move','cast-prepare','cast-release']);
export const COMPANION_ART_FILES=['lumier','azur'].flatMap(name=>[...COMPANION_POSES.map(p=>`companions/${name}/runtime/${p}.png`),...COMPANION_FORM_POSES.map(p=>`companions/${name}/runtime/form-${p}.png`)]);
export function companionAnimationPose(o={},transformed=false){
 const action=o.animState==='cast'||o.animState==='attack',phase=(o.actionTime||0)/(o.actionDuration||.42);
 if(transformed)return action?(phase<.35?'cast-prepare':'cast-release'):o.animState==='walk'?'move':'idle';
 if(o.hitFlash>0||o.actor?.hitFlash>0)return 'hurt';
 if((o.actor||o).landingTimer>0)return 'land';
 if((o.actor?.isFlying||['fly','jump'].includes(o.animState))&&action)return o.animState==='attack'?'fly':'palm-cast';
 if(action)return phase<.28?'cast-prepare':phase<.72?(o.animState==='attack'?'punch':'palm-cast'):'cast-recover';
 if(o.animState==='walk')return ['run-contact','run-pass','run-opposite','run-pass'][Math.floor(Number.isFinite(o.actor?.moveDistance)?o.actor.moveDistance/8:(o.animTime||0)*9)%4];
 if(['jump','fly'].includes(o.animState))return (o.vy??o.actor?.vy)>30?'land':(o.vy??o.actor?.vy)< -30?'jump':'fly';
 return 'idle';
}
export function drawCompanionFrame(c,assets,x,y,key,o={}){
 const name=String(key||'').split('-')[0];if(!['lumier','azur'].includes(name))return false;
 const transformed=key.endsWith('-form'),pose=companionAnimationPose(o,transformed),im=assets[`companions/${name}/runtime/${transformed?'form-':''}${pose}.png`];if(!im)return false;
 c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;if(o.hitFlash>0)c.filter='brightness(1.4)';
 const scale=transformed?1:adultCompanionScale70(name);c.drawImage(im,-48*scale,-88*scale,96*scale,96*scale);c.restore();return true;
}
