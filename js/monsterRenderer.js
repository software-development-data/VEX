import {drawVexBoss,drawTransformedSprite} from './paintedSprites.js';
import {COMPANION_CATALOG} from './companionCatalog.js';
import {drawPaintedMonster} from './paintedSprites.js';
import {drawCatalogSprite,drawPaintedSkillVFX} from './paintedSprites.js';
import { drawHDCreature } from './hdCreatures.js';
export function monsterLabelHeight(enemy) {
  const type = enemy.isBoss && enemy.name.includes('Cóc') ? 'frog' : enemy.fx;
  const heights = {vex:48,'super-vex':58,wolf:42,slime: 40, 'flying-skull': 87, ghost: 46, wisp: 46, bat: 42,
    eyeball: 50, jellyfish: 65, snake: 34, butterfly: 45, frog: 42,
    'spirit-flame': 46, 'arcane-orb': 86};
  return (heights[type] || 62) * (enemy.isBoss ? 1.9 : 1.05);
}

export class MonsterRenderer {
 draw(ctx,enemy,time){
  const type=enemy.isBoss&&enemy.name.includes('Cóc')?'frog':enemy.fx;
  if(enemy.encounterId){if(enemy.telegraph>0)drawPaintedSkillVFX(ctx,'awaken',enemy.pulseX,enemy.pulseY-4,{w:130,h:32,alpha:.5});drawVexBoss(ctx,enemy,time);const a=enemy.escort;if(a){if(a.castTimer>0&&a.level>5)drawPaintedSkillVFX(ctx,'lightning',(a.x+a.targetX)/2,(a.y-30+a.targetY)/2,{w:Math.hypot(a.targetX-a.x,a.targetY-(a.y-30)),h:12,rotation:Math.atan2(a.targetY-(a.y-30),a.targetX-a.x),alpha:a.castTimer/.35});const key=COMPANION_CATALOG[enemy.escortId].skin;if(!drawCatalogSprite(ctx,a.x,a.y,key,{...a,level:1}))drawTransformedSprite(ctx,a.x,a.y,key,a);}return;}
  if(type==='recruit-boss'){if(enemy.telegraph>0)drawPaintedSkillVFX(ctx,'awaken',enemy.pulseX,enemy.pulseY-4,{w:130,h:32,alpha:.5+Math.sin(time*15)*.2});drawCatalogSprite(ctx,enemy.x,enemy.y,type,{...enemy,flip:!enemy.flip});return;}
  if(!drawPaintedMonster(ctx,enemy.x,enemy.y,enemy.name.includes('Trâu')?'iron-buffalo':type,time,enemy))drawHDCreature(ctx,enemy.x,enemy.y,type,time,enemy);
  if(enemy.slowTimer>0){ctx.save();ctx.strokeStyle='#b2f1ff99';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(enemy.x,enemy.y-15,18,22,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
 }
}
