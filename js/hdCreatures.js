import {drawPaintedCreature,drawPaintedMonster} from './paintedSprites.js';
import {drawRiggedMount} from './mountArt.js';
export function drawHDCreature(c,x,y,type,t=0,o={}){return drawPaintedCreature(c,x,y,type,t,o)||drawPaintedMonster(c,x,y,type,t,o);}
export function petSpecies(pet){return {meo_den:'cat',coc_vang:'frog',doi_tinh:'bat',linh_cau:'hound',tieu_long:'dragon',ho_ly_tinh:'fox',phuong_hoang:'phoenix',co_long:'dragon'}[pet.id]||'wisp';}
export function drawHDMount(c,x,y,flip,id,t,o={}){drawRiggedMount(c,x,y,flip,id,t,o);}
