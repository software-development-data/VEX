import {MAPS,CLIPS,SKILLS,createState} from './data.js';
import {moveActor,direction,vector,overlaps,footBox} from './physics.js';
export class Game {
 constructor(){this.state=createState();this.input={x:0,y:0};this.events=[];this.loadMap('village');}
 get player(){return this.state.player;}get map(){return MAPS[this.state.mapId];}
 emit(type,payload){this.events.push({type,at:this.state.clock,...payload});if(this.events.length>100)this.events.shift();}
 loadMap(id){const map=MAPS[id];if(!map)return;const s=this.state;s.mapId=id;Object.assign(s.player,map.spawn,{state:'idle',time:0});Object.assign(s.disciple,{x:map.spawn.x-35,y:map.spawn.y+25,state:'idle',time:0});s.enemies=map.enemies.map(e=>({...e,homeX:e.x,homeY:e.y,hp:60,maxHp:60,state:'idle',time:0,direction:'down',cooldown:.5,flash:0}));s.projectiles=[];s.effects=[];s.portalLock=1;this.emit('map-enter',{mapId:id});}
 setState(a,state){if(a.state!==state){a.state=state;a.time=0;}}
 startAction(kind){const s=this.state,p=s.player;if(['die','attack','skill','hurt'].includes(p.state))return false;
 if(kind==='attack'){p.action={kind,released:false};p.state='attack';p.time=0;p.actionId++;this.emit('action',{actor:p.id,kind});return true;}
 const skill=SKILLS[kind];if(!skill||s.cooldowns[kind]>0||p.mp<skill.cost)return false;p.mp-=skill.cost;s.cooldowns[kind]=skill.cooldown;p.action={kind,released:false};p.state='skill';p.time=0;p.actionId++;this.emit('action',{actor:p.id,kind});return true;
 }
 mount(){if(['die','skill','attack','hurt'].includes(this.player.state))return;this.player.mounted=!this.player.mounted;this.emit('mount',{mounted:this.player.mounted});}
 interact(){const P=this.map.portal;if(this.player.state==='die')return false;if(this.state.portalLock<=0&&Math.hypot(this.player.x-P.x,this.player.y-(P.y+P.h/2))<75){this.loadMap(P.target);return true;}return false;}
 effect(x,y,color,size=16){this.state.effects.push({x,y,color,size,time:0,duration:.32});}
 damage(target,value,color='#ffdec0'){
  if(target.hp<=0||target.invuln>0)return;target.hp=Math.max(0,target.hp-value);target.flash=.12;target.invuln=.22;
  this.state.texts.push({x:target.x,y:target.y-49,text:String(value),color,time:0});this.effect(target.x,target.y-22,color);this.state.shake=.09;
  this.setState(target,target.hp<=0?'die':'hurt');target.action=null;if(target.hp<=0&&target!==this.player){this.state.kills++;this.emit('kill',{target:target.id});}this.emit('damage',{target:target.id,value});
 }
 melee(actor){const [vx,vy]=vector(actor.direction);let hit=false;for(const e of this.state.enemies){const dx=e.x-actor.x,dy=e.y-actor.y,dist=Math.hypot(dx,dy);if(e.hp>0&&dist<66&&(dist<18||(dx*vx+dy*vy)/dist>.05)){this.damage(e,actor===this.player?18:9);hit=true;}}this.effect(actor.x+vx*30,actor.y-22+vy*16,'#ffe7ab',hit?18:12);}
 update(dt){dt=Math.max(0,Math.min(dt,.05));const s=this.state,p=s.player;s.clock+=dt;s.portalLock=Math.max(0,s.portalLock-dt);s.shake=Math.max(0,s.shake-dt);for(const k in s.cooldowns)s.cooldowns[k]=Math.max(0,s.cooldowns[k]-dt);
 for(const a of [p,s.disciple,...s.enemies]){a.time+=dt;a.flash=Math.max(0,(a.flash||0)-dt);a.invuln=Math.max(0,(a.invuln||0)-dt);}
 p.mp=Math.min(p.maxMp,p.mp+dt*2);
 if(['attack','skill'].includes(p.state)&&p.action){const clip=CLIPS[p.state],previous=p.time-dt;if(!p.action.released&&p.time>=clip.release){p.action.released=true;const overshoot=Math.max(0,p.time-clip.release);if(p.action.kind==='attack')this.melee(p);else{const skill=SKILLS[p.action.kind],[vx,vy]=vector(p.direction);s.projectiles.push({x:p.x+vx*20,y:p.y-20+vy*12,vx:vx*270,vy:vy*270,color:skill.color,damage:skill.damage,life:1.9,overshoot});}this.emit('release',{kind:p.action.kind,actor:p.id});}if(p.time>=clip.duration){p.action=null;this.setState(p,'idle');}}
 if(p.state==='hurt'&&p.time>=CLIPS.hurt.duration)this.setState(p,'idle');
 if(!['attack','skill','hurt','die'].includes(p.state)){
  let {x:dx,y:dy}=this.input;const length=Math.hypot(dx,dy);if(length>1){dx/=length;dy/=length;}const speed=p.speed*(p.mounted?1.55:1);p.direction=direction(dx,dy,p.direction);const distance=moveActor(p,dx*speed*dt,dy*speed*dt,this.map.obstacles);this.setState(p,distance>.001?'walk':'idle');
 }
 const d=s.disciple,delta=Math.hypot(d.x-p.x,d.y-p.y);
 if(delta>260){d.x=p.x-30;d.y=p.y+25;d.time=0;this.effect(d.x,d.y-15,'#afe4ef');}
 if(d.state==='attack'){if(d.time>=.13&&!d.released){this.melee(d);d.released=true;}if(d.time>=.32)this.setState(d,'idle');}
 else if(p.hp>0){if(delta>52){const dx=(p.x-d.x)/delta,dy=(p.y-d.y)/delta;d.direction=direction(dx,dy,d.direction);const moved=moveActor(d,dx*(delta>120?235:145)*dt,dy*(delta>120?235:145)*dt,this.map.obstacles);this.setState(d,moved>.001?'walk':'idle');if(!moved&&delta>95){d.stuck=(d.stuck||0)+dt;if(d.stuck>.8){d.x=p.x-24;d.y=p.y+22;d.stuck=0;}}else d.stuck=0;}else{this.setState(d,'idle');const foe=s.enemies.find(e=>e.hp>0&&Math.hypot(e.x-d.x,e.y-d.y)<55);if(foe&&(d.cooldown||0)<=0){d.direction=direction(foe.x-d.x,foe.y-d.y,d.direction);d.state='attack';d.time=0;d.released=false;d.cooldown=1;}}}d.cooldown=Math.max(0,(d.cooldown||0)-dt);
 for(const e of s.enemies){e.cooldown=Math.max(0,e.cooldown-dt);if(e.hp<=0)continue;if(e.state==='hurt'){if(e.time>.24)this.setState(e,'idle');continue;}const dx=p.x-e.x,dy=p.y-e.y,dist=Math.hypot(dx,dy);
  if(e.state==='attack'){if(!e.released&&e.time>=.28){e.released=true;if(dist<49&&p.hp>0)this.damage(p,8,'#ffbba2');}if(e.time>=.6){this.setState(e,'idle');e.cooldown=.8;}continue;}
  if(dist<43&&p.hp>0&&e.cooldown<=0){e.state='attack';e.time=0;e.released=false;}else if(dist<190&&dist>39&&p.hp>0){e.direction=direction(dx,dy,e.direction);const moved=moveActor(e,dx/dist*48*dt,dy/dist*48*dt,this.map.obstacles);this.setState(e,moved?'walk':'idle');}else this.setState(e,'idle');
 }
 for(const shot of s.projectiles){const step=shot.overshoot===undefined?dt:shot.overshoot;delete shot.overshoot;shot.x+=shot.vx*step;shot.y+=shot.vy*step;shot.life-=step;for(const e of s.enemies)if(e.hp>0&&Math.hypot(shot.x-e.x,shot.y-(e.y-20))<21){this.damage(e,shot.damage,shot.color);shot.life=0;break;}if(this.map.obstacles.some(o=>overlaps({x:shot.x-2,y:shot.y+14,w:4,h:4},o))){this.effect(shot.x,shot.y,shot.color);shot.life=0;}}
 s.projectiles=s.projectiles.filter(p=>p.life>0);for(const fx of s.effects)fx.time+=dt;s.effects=s.effects.filter(e=>e.time<e.duration);for(const text of s.texts)text.time+=dt;s.texts=s.texts.filter(t=>t.time<.85);
 }
}
