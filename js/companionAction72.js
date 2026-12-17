import geometry from '../assets/painted/actions72-geometry.js';
import {companionHeight70} from './visualScale70.js';
export const COMPANION_ACTION72_FILES=Object.keys(geometry).map(k=>k+'.png');
const names={'disciple-female':'ifrit','disciple-rage':'ifrit',zegion:'zegion',lumier:'lumier',azur:'azur'};
export function companionActionKey72(key,o={}){
 const a=o.actor||o,name=names[key],level=o.level||a.level||1;
 if(!name||o.formTimer>0||a.formTimer>0||o.hitFlash>0||a.hitFlash>0||a.landingTimer>0||a.isFlying||['jump','fly'].includes(o.animState))return null;
 const stage=level>=20?'adult':level>=10?'child':'baby';let pose;
 if(o.animState==='attack'){const phase=(o.actionTime??a.actionTime??0)/(o.actionDuration||a.actionDuration||.42);pose=phase<.28?'punch-prepare':phase<.62?'punch-contact':'punch-recover';}
 else if(['walk','dash'].includes(o.animState)){const phase=Number.isFinite(a.moveDistance)?a.moveDistance/8:(o.animTime||0)*10;pose='run'+(Math.floor(phase)%4+1);}
 else if(o.animState==='idle'||!o.animState)pose='punch-recover';else return null;
 const id=`companion72-${stage}-${name}-${pose}`;return geometry[id]?id:null;
}
export function drawCompanionAction72(c,assets,x,y,key,o){const id=companionActionKey72(key,o),im=id&&assets[id+'.png'];if(!im)return false;const g=geometry[id],scale=g.unitHeight/companionHeight70(o.level||o.actor?.level||1);c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.drawImage(im,-g.pivot[0]/scale,-g.pivot[1]/scale,im.width/scale,im.height/scale);c.restore();return true;}
