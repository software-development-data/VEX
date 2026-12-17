import {drawPaintedSkillVFX} from './paintedSprites.js';
import {drawPaintedHouse} from './paintedEnvironment.js';
export function drawVillage(c,y,t,provinceId){drawPaintedHouse(c,y,provinceId);}

export function drawSmoothMagic(c,combat,t){
 c.save();c.globalCompositeOperation='screen';
 for(const a of combat.raceAuras||[]){const r=a.race==='dragon'?130:a.race==='demon'?125:135;drawPaintedSkillVFX(c,a.race==='demon'?'demon-blackhole':'racial-'+a.race+'-lightning',a.actor.x,a.actor.y-5,{w:r*2,h:r*.65,alpha:.18+Math.sin(t*3)*.03});}
 for(const b of combat.castBeams||[])drawPaintedSkillVFX(c,b.art||'lightning',(b.x1+b.x2)/2,(b.y1+b.y2)/2,{w:Math.hypot(b.x2-b.x1,b.y2-b.y1),h:24,rotation:Math.atan2(b.y2-b.y1,b.x2-b.x1),alpha:b.life/b.total});
 for(const p of combat.projectiles||[])drawPaintedSkillVFX(c,p.art||p.type,p.x,p.y,{w:p.type==='icelance'?48:60,h:p.type==='icelance'?20:34,rotation:Math.atan2(p.vy||0,p.vx),anchorX:.8});
 for(const m of combat.meteorStrikes||[])drawPaintedSkillVFX(c,m.art||'meteor',m.x-25*Math.max(0,m.delay)/.62,m.y-120*Math.max(0,m.delay)/.62,{w:64,h:64});
 for(const h of combat.blackHoles||[])drawPaintedSkillVFX(c,h.art||'blackhole',h.x,h.y,{w:72,h:60,rotation:t*.6});
 c.restore();
}
