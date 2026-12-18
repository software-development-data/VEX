import{VIETNAM_SCENES}from'./paintedEnvironment.js';
import{WORLD_W,WORLD_H,GROUND_Y,PLATFORMS}from'./world.js';
import{villagersFor}from'./villageNPCs.js';
const radarImages101=new Map(),radarThumbs101=new WeakMap();
export const RADAR_COLORS101=Object.freeze({player:'#63ff91',enemy:'#ff5959',boss:'#d98aff',npc:'#ffd568'});
export function radarMarkers101(world,player){return[
 ...villagersFor(world).map(n=>({kind:'npc',x:n.x,y:n.y})),
 ...(world.enemies||[]).filter(e=>e.hp>0).map(e=>({kind:e.isBoss?'boss':'enemy',x:e.x,y:e.y})),
 {kind:'player',x:player.x,y:player.y}
].filter(m=>Number.isFinite(m.x)&&Number.isFinite(m.y));}
export function drawRadar101(cv,world,player){
 const rect=cv.getBoundingClientRect(),W=Math.max(1,rect.width),H=Math.max(1,rect.height),dpr=Math.min(3,globalThis.devicePixelRatio||1),pw=Math.ceil(W*dpr),ph=Math.ceil(H*dpr);
 if(cv.width!==pw)cv.width=pw;if(cv.height!==ph)cv.height=ph;
 const c=cv.getContext('2d');c.setTransform(pw/W,0,0,ph/H,0,0);c.clearRect(0,0,W,H);c.fillStyle='#211b14';c.fillRect(0,0,W,H);
 const scene=VIETNAM_SCENES[world.province.id]||'hanoi';let image=radarImages101.get(scene);if(!image){image=new Image();image.decoding='async';image.src='assets/painted/vietnam-'+scene+'.jpg';radarImages101.set(scene,image);}if(image.complete&&image.naturalWidth){const key=scene+':'+pw+':'+ph;let cached=radarThumbs101.get(cv);if(cached?.key!==key){const thumb=document.createElement('canvas');thumb.width=pw;thumb.height=ph;const sourceH=Math.min(image.naturalHeight,image.naturalWidth*H/W);thumb.getContext('2d').drawImage(image,0,(image.naturalHeight-sourceH)/2,image.naturalWidth,sourceH,0,0,pw,ph);cached={key,thumb};radarThumbs101.set(cv,cached);}c.drawImage(cached.thumb,0,0,W,H);c.fillStyle='#100c0873';c.fillRect(0,0,W,H);}
 // Reserve the top strip for the map name; markers never sit under that label.
 const header=Math.min(17,H*.4),pad=4,sx=x=>pad+Math.max(0,Math.min(WORLD_W,x))/WORLD_W*(W-pad*2),sy=y=>header+pad+Math.max(0,Math.min(WORLD_H,y))/WORLD_H*Math.max(1,H-header-pad*2);
 c.strokeStyle='#a58d5866';c.lineWidth=1;c.beginPath();c.moveTo(pad,sy(GROUND_Y)+2);c.lineTo(W-pad,sy(GROUND_Y)+2);c.stroke();
 c.strokeStyle='#c6b18388';for(const p of PLATFORMS){c.beginPath();c.moveTo(sx(p.x),sy(p.y)+2);c.lineTo(sx(p.x+p.w),sy(p.y)+2);c.stroke();}
 const markers=radarMarkers101(world,player);for(const m of markers){const x=sx(m.x),y=sy(m.y),r=m.kind==='player'?3:m.kind==='boss'?3:2.3;c.fillStyle=RADAR_COLORS101[m.kind];c.strokeStyle='#100d09';c.lineWidth=1.2;c.beginPath();if(m.kind==='player'){c.moveTo(x,y-r-1);c.lineTo(x+r+1,y+r);c.lineTo(x-r-1,y+r);c.closePath();}else c.arc(x,y,r,0,Math.PI*2);c.fill();c.stroke();}
 cv.dataset.markerCount=String(markers.length);cv.dataset.playerMapX=sx(player.x).toFixed(2);cv.setAttribute('role','img');cv.setAttribute('aria-label',`Bản đồ nhỏ ${world.province.name}: bạn màu xanh lá, ${markers.filter(m=>m.kind==='enemy').length} quái đỏ, ${markers.filter(m=>m.kind==='boss').length} boss tím, NPC vàng.`);
}
