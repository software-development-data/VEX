import {seatedPose} from './mountRig.js';
import {drawIllustratedFighter} from './illustratedFighter.js';
import {getEvolution} from './evolution.js';
import {spritePose,spriteFrame,SPRITE_GRID as GRID,SPRITE_PIVOT as PIVOT,SPRITE_SCALE as SCALE} from './spriteFrames.js';
export const SPRITE_SOURCE_CELL=GRID*2;
const DENSITY=2;
const atlases=new Map(),RANKS={novice:1,adept:10,mage:30,archmage:60};
export function fighterAtlas(o={}){
 const level=RANKS[getEvolution(o.level||1).id],academy=o.disciple?'thuy':o.academy||'hoa',hat=o.hat||'witch',skillId=o.skillId||'fireball';
 const key=[level,academy,hat,skillId,!!o.mounted].join(':');if(atlases.has(key))return atlases.get(key);
 const canvas=document.createElement('canvas');canvas.width=SPRITE_SOURCE_CELL*6;canvas.height=SPRITE_SOURCE_CELL*6;const c=canvas.getContext('2d');c.scale(DENSITY,DENSITY);
 for(let frame=0;frame<36;frame++){
  c.save();c.beginPath();c.rect(frame%6*GRID,Math.floor(frame/6)*GRID,GRID,GRID);c.clip();c.translate(frame%6*GRID+PIVOT.x,Math.floor(frame/6)*GRID+PIVOT.y);c.scale(SCALE,SCALE);
  drawIllustratedFighter(c,0,0,{level,academy,hat,pose:o.mounted?seatedPose(spritePose(frame,skillId)):spritePose(frame,skillId),animState:frame>=30?'cast':frame>=24?'attack':frame>=18?'jump':frame>=6?'walk':'idle',animTime:0});c.restore();
 }
 if(atlases.size>=6)atlases.delete(atlases.keys().next().value);atlases.set(key,canvas);return canvas;
}
export function drawSpriteFighter(c,x,y,o={}){
 const index=spriteFrame(o),atlas=fighterAtlas({...o,skillId:o.animState==='cast'?o.skillId:'fireball'});
 c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);if(o.disciple)c.scale(.82,.82);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=false;
 if(o.hitFlash>0)c.filter='brightness(1.5)';
 c.drawImage(atlas,index%6*SPRITE_SOURCE_CELL,Math.floor(index/6)*SPRITE_SOURCE_CELL,SPRITE_SOURCE_CELL,SPRITE_SOURCE_CELL,-PIVOT.x/SCALE,-PIVOT.y/SCALE,GRID/SCALE,GRID/SCALE);c.restore();
}
