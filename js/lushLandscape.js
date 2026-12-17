import {drawWaterfallAsset} from './paintedSprites.js';
import {drawThemedPlatform,drawPaintedBackdrop,drawPaintedTree,drawPaintedPlatform,drawPaintedGround} from './paintedEnvironment.js';
export function drawTree(c,x,y,size=1,theme='green',seed=1){return drawPaintedTree(c,x,y,size,theme==='pink'?'pink':'green');}
export function drawFloatingIsland(c,p,reg,t,ground){
 if(p.style&&drawThemedPlatform(c,p))return;
 const ice=reg.id===2,seed=Math.floor(p.x/13),h=35+Math.round(p.w*.13);
 if(p.w>=110)drawTree(c,p.x+p.w*.77,p.y, .37,ice?'ice':reg.night?'mystic':'green',seed%5+1);
 drawPaintedPlatform(c,p);
 if(t!==null && (seed%3===1 || p.x===285 || p.x===430))drawWaterfallAsset(c,p.x+p.w*.36,p.y+3,ground-p.y,t);
}
export function drawLushGround(c,ox,y,reg,t){
 const ice=reg.id===2;for(let x=Math.floor(ox/256)*256-256;x<ox+900;x+=256)drawPaintedGround(c,x-4,y,264,88);
}
export function drawForegroundGrove(c,ox,y,reg,t){
 for(const [x,scale,seed]of [[78,.92,3],[332,.83,5],[915,.75,1],[1370,.88,4],[1780,.72,2]]){
  if(x<ox-130||x>ox+770||reg.provinceId==='danang'&&x>=1000)continue;
  drawTree(c,x,y,scale,reg.id===2?'ice':x===332&&reg.id===1?'pink':reg.night?'mystic':'green',seed);
 }
}
export function drawLushBackdrop(c,ox,t,reg){return drawPaintedBackdrop(c,reg);}
export function drawPlatformWater(c,platforms,t,ground,ox=0){for(const p of platforms){if(!['cave','coast','karst'].includes(p.style))continue;if(p.x+p.w<ox-30||p.x>ox+680)continue;const seed=Math.floor(p.x/13);if(seed%3===1||p.x===285||p.x===430)drawWaterfallAsset(c,p.x+p.w*.36,p.y+3,ground-p.y,t);}}
