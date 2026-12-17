export function footBox(actor,x=actor.x,y=actor.y){return{x:x-8,y:y-5,w:16,h:10};}
export function overlaps(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
export function moveActor(actor,dx,dy,obstacles,width=960,height=600){
 const old={x:actor.x,y:actor.y};
 for(const axis of ['x','y']){
  const amount=axis==='x'?dx:dy,steps=Math.max(1,Math.ceil(Math.abs(amount)/4));
  for(let i=0;i<steps;i++){const nx=actor.x+(axis==='x'?amount/steps:0),ny=actor.y+(axis==='y'?amount/steps:0);if(nx<10||nx>width-10||ny<35||ny>height-12)break;if(obstacles.some(o=>overlaps(footBox(actor,nx,ny),o)))break;actor.x=nx;actor.y=ny;}
 }
 return Math.hypot(actor.x-old.x,actor.y-old.y);
}
export function direction(dx,dy,previous='down'){if(!dx&&!dy)return previous;return Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':dy<0?'up':'down';}
export const vector=d=>({up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]})[d]||[0,1];
export function sortedDrawables(items){return [...items].sort((a,b)=>a.footY-b.footY||a.order-b.order);}
