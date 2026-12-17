import geometry from'../assets/painted/hero83-geometry.js';
import{locomotionPhase}from'./locomotionClock.js';
export const HERO_TRANSITION83_FILES=Object.keys(geometry).map(k=>k+'.png');
export function heroTransitionKey83(o){const a=o.actor||o;if(o.disciple||o.skin||o.mounted||o.form&&o.form!=='human'||a.isFlying||o.inAir)return null;let pose;
 if(o.animState==='attack'){const phase=(o.actionTime||0)/(o.actionDuration||.32);if(phase<.2)pose='punch-prepare';else if(phase>=.78)pose='punch-recover';}
 else if(o.landingTimer>0||a.landingTimer>0)pose=(o.landingTimer||a.landingTimer)>.08?'land-impact':'land-recover';
 else if(o.animState==='walk'&&a.runStartElapsed>=0&&a.runStartElapsed<.12)pose=a.runStartElapsed<.06?'run-ready':'run-push';
 const id=pose&&`hero83-${o.race||'dragon'}-${pose}`;return id&&geometry[id]?id:null;}
export function drawHeroTransition83(c,assets,x,y,o){const id=heroTransitionKey83(o),im=id&&assets[id+'.png'];if(!im)return false;if(o.animState==='walk')locomotionPhase(o.actor,o.actor?.x??x,o.animTime||0);const g=geometry[id],scale=64/g.unitHeight;c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;if(o.hitFlash>0)c.filter='brightness(1.4)';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,-g.pivot[0]*scale,-g.pivot[1]*scale,im.width*scale,im.height*scale);c.restore();return true;}
