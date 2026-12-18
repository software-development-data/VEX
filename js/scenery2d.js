import {drawPaintedSkillVFX} from './paintedSprites.js';
import {drawPaintedHouse} from './paintedEnvironment.js';
export function drawVillage(c,y,t,provinceId){drawPaintedHouse(c,y,provinceId);}

export function drawSmoothMagic(c,combat,t,{compact=true,viewLeft=-Infinity,viewRight=Infinity}={}){
 const visible=(x,r=80)=>x+r>=viewLeft&&x-r<=viewRight;
 c.save();
 // Inked spell sprites retain their outlines. Screen blending washed these out over actors/terrain.
 c.globalCompositeOperation='source-over';
 for(const b of combat.castBeams||[]){if(Math.max(b.x1,b.x2)<viewLeft-24||Math.min(b.x1,b.x2)>viewRight+24)continue;drawPaintedSkillVFX(c,b.art||'lightning',(b.x1+b.x2)/2,(b.y1+b.y2)/2,{w:Math.hypot(b.x2-b.x1,b.y2-b.y1),h:compact?16:24,rotation:Math.atan2(b.y2-b.y1,b.x2-b.x1),alpha:b.life/b.total});}
 for(const p of combat.projectiles||[]){if(!visible(p.x))continue;drawPaintedSkillVFX(c,p.art||p.type,p.x,p.y,{w:p.type==='icelance'?48:60,h:p.type==='icelance'?20:34,rotation:Math.atan2(p.vy||0,p.vx),anchorX:.8});}
 for(const m of combat.meteorStrikes||[]){const x=m.x-25*Math.max(0,m.delay)/.62;if(!visible(x))continue;drawPaintedSkillVFX(c,m.art||'meteor',x,m.y-120*Math.max(0,m.delay)/.62,{w:compact?54:64,h:compact?54:64});}
 for(const h of combat.blackHoles||[]){if(!visible(h.x))continue;drawPaintedSkillVFX(c,h.art||'blackhole',h.x,h.y,{w:72,h:60,rotation:t*.6,alpha:compact?.9:1});}
 c.restore();
}

// Sustained auras sit below actors, rather than brightening their face and costume.
export function drawGroundAuras97(c,combat,{compact=true,viewLeft=-Infinity,viewRight=Infinity}={}){
 c.save();c.globalCompositeOperation='source-over';
 for(const a of combat.raceAuras||[]){const r=a.race==='dragon'?130:a.race==='demon'?125:135;if(a.actor.x+r<viewLeft||a.actor.x-r>viewRight)continue;drawPaintedSkillVFX(c,a.race==='demon'?'demon-blackhole':'racial-'+a.race+'-lightning',a.actor.x,a.actor.y+2,{w:r*2,h:18,alpha:compact?.16:.24});}
 c.restore();
}
