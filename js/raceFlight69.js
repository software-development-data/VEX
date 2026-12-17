import geometry from '../assets/painted/actions71-geometry.js';
import {HUMAN_HEIGHT} from './visualScale70.js';
import {flightPose71} from './flightPose71.js';
export const RACE_FLIGHT_GEOMETRY=geometry;
export const RACE_FLIGHT_FILES=['slime','demon'].flatMap(r=>['takeoff','flight','cast','descend'].map(p=>`flight71-${r}-${p}.png`));
export function drawRaceFlight69(c,assets,x,y,o){const a=o.actor||o;if(!['slime','demon'].includes(o.race)||o.disciple||o.mounted||o.form&&o.form!=='human'||!(a.isFlying||a.flightArtActive||a.flightLandingTimer>0)||o.animState==='attack')return false;const key=`flight71-${o.race}-${flightPose71(a,o.animState)}`,im=assets[key+'.png'];if(!im)return false;const g=geometry[key],scale=g.unitHeight/HUMAN_HEIGHT;c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;if(o.hitFlash>0)c.filter='brightness(1.4)';c.drawImage(im,-g.pivot[0]/scale,-g.pivot[1]/scale,im.width/scale,im.height/scale);c.restore();return true;}
export function raceFlightOrigin69(a){const g=geometry[`flight71-${a.race||'slime'}-cast`],scale=g.unitHeight/HUMAN_HEIGHT;return{x:a.x+(a.flip?-1:1)*(g.hand[0]-g.pivot[0])/scale,y:a.y+(g.hand[1]-g.pivot[1])/scale};}
