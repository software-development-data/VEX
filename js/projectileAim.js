// Aim at a visible enemy's body center, never at its foot or an enemy behind the caster.
export function projectileAim(origin,dir,enemies,speed){
 let target=null,best=360;for(const e of enemies){if(e.hp<=0)continue;const dx=e.x-origin.x,dy=e.y-16-origin.y;if(dx*dir<8||Math.abs(dy)>180)continue;const distance=Math.hypot(dx,dy);if(distance<best){best=distance;target=e;}}
 if(!target)return{vx:dir*speed,vy:0};const dx=target.x-origin.x,dy=target.y-16-origin.y,length=Math.hypot(dx,dy)||1;return{vx:dx/length*speed,vy:dy/length*speed};
}
