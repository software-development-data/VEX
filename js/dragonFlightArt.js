import {flightPose71} from './flightPose71.js';
import geometry from '../assets/painted/dragon-flight-geometry.js';
export const DRAGON_FLIGHT_FILES=['takeoff','flight','descend','cast-prepare','cast-release','cast-recover'].map(p=>'dragon-flight/runtime/'+p+'.png');
export function dragonFlightActive(a){return !!(a?.flightArtActive||a?.isFlying);}
export function dragonFlightOrigin(a){const d=a.flip?-1:1,g=geometry;return{x:a.x+d*(g.releaseHand[0]-g.pivot[0])/g.worldScale,y:a.y+(g.releaseHand[1]-g.pivot[1])/g.worldScale};}
export function drawDragonFlightFrame(c,assets,x,y,o={}){
 const a=o.actor||o,action=o.animState==='cast'||o.animState==='attack';
 if((o.race||'dragon')!=='dragon'||o.disciple||o.mounted||o.form&&o.form!=='human'||!dragonFlightActive(a)&&!(a.flightLandingTimer>0))return false;
 if(o.animState==='attack')return false;
 const phase=(o.actionTime||0)/(o.actionDuration||.42);let pose;
 pose=flightPose71(a,o.animState);if(pose==='cast')pose=phase<.28?'cast-prepare':phase<.72?'cast-release':'cast-recover';
 const im=assets['dragon-flight/runtime/'+pose+'.png'];if(!im)return false;
 c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;if(o.hitFlash>0)c.filter='brightness(1.4)';c.drawImage(im,-geometry.pivot[0]/geometry.worldScale,-geometry.pivot[1]/geometry.worldScale,im.width/geometry.worldScale,im.height/geometry.worldScale);c.restore();return true;
}
