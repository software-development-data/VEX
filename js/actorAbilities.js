import {companionActionOrigin71} from './companionAction71.js';
import {companionHeight70,adultCompanionScale70} from './visualScale70.js';
import {bossEligible} from './bossEligibility.js';
import {heroSkillUnlocked} from './heroSkillUnlocks.js';
import {heroSkill} from './raceSkills.js';
import companionGeometry from '../assets/painted/companion-animation-geometry.js';
import {selectedCompanion} from './companionCatalog.js';
import {settleCompanionFeet} from './companionMotion.js';
import {PLATFORMS} from './world.js';
import {companionGearStats} from './companionEquipment.js';
import {trainSkill,skillPower,skillCooldown} from './skillMastery.js';
import {unlockedCompanionSkills,companionPower} from './companionProgression.js';
const HERO_KIT=[{id:'awaken',cd:30},{id:'fireball',cd:1.3},{id:'lightning',cd:3.5},{id:'icelance',cd:2},{id:'meteor',cd:9},{id:'blackhole',cd:11},{id:'dash',cd:1.8},{id:'clones',cd:18},{id:'basic',cd:.6}];
export function initAbilityActor(a){a.cooldowns??={};a.clones??=[];a.formTimer??=0;a.actionTimer??=0;a.actionTime??=0;a.animTime??=0;a.ghosts??=[];a.skillCursor??=0;return a;}
export function actorKit(state,kind){if(kind!=='hero')return unlockedCompanionSkills(state,kind);const kit=HERO_KIT.filter(s=>heroSkillUnlocked(state,s.id));return state.heroRace&&state.heroRace!=='dragon'?kit.map(s=>heroSkill(s,state.heroRace)):kit;}
function move(a,x,y,dt){a.desiredY=y;const dx=x-a.x;if(Math.abs(dx)<8)return false;const step=Math.min(Math.abs(dx),(a.moveSpeed||115)*dt);a.x+=Math.sign(dx)*step;a.moveDistance=(a.moveDistance||0)+step;a.flip=dx<0;return true;}
export function abilityOrigin(a,kind){const poseOrigin=companionActionOrigin71(a,kind);if(poseOrigin)return poseOrigin;const dir=a.flip?-1:1;if(kind!=='hero'&&a.level<20&&!(a.formTimer>0)){const h=companionHeight70(a.level);return{x:a.x+dir*h*.28,y:a.y-h*.6};}const g=companionGeometry[a.companionId==='lam_diem'?'lumier':a.companionId==='hai_lam'?'azur':''];if(g&&!(a.formTimer>0)){const scale=adultCompanionScale70(a.companionId==='lam_diem'?'lumier':'azur');return{x:a.x+dir*(g.releaseHand[0]-g.pivot[0])/g.worldScale*scale,y:a.y+(g.releaseHand[1]-g.pivot[1])/g.worldScale*scale};}if(a.formTimer>0&&['lam_diem','hai_lam'].includes(a.companionId))return{x:a.x+dir*(a.companionId==='lam_diem'?20:36),y:a.y-(a.companionId==='lam_diem'?18:16)};return{x:a.x+dir*(a.formTimer>0?(kind==='hero'?(a.race==='slime'?18:a.race==='demon'?24:38):30):(kind==='hero'?15:15/.82)),y:a.y-(a.formTimer>0?(kind==='zegion'?32:kind==='hero'?(a.race==='slime'?22:a.race==='demon'?48:66):49):(kind==='hero'?35:35/.82))};}
export function castActorAbility(id,a,kind,state,world,combat,target,{echo=false,scale=1}={}){
 a.level=kind==='hero'?state.level:(kind==='ifrit'?state.disciple:state.secondDisciple).level;if(kind==='hero')a.race=state.heroRace||'dragon';else a.companionId=selectedCompanion(state,kind).id;
 a.ownerKind=kind;const kit=actorKit(state,kind),spec=kit.find(s=>s.id===id);if(!spec)return false;
 if(kind!=='hero'&&!echo){const config=kind==='ifrit'?state.disciple:state.secondDisciple,cost=id==='basic'?0:6;config.maxMp??=50*1.05**(config.level-1);config.mp??=config.maxMp;if(config.deadUntil>Date.now()||config.mp<cost)return false;config.mp-=cost;config.combatAt=Date.now();}
 if(!echo)trainSkill(state,kind,id);
 const base=kind==='hero'?state.derived.spellAtk:companionPower(state,kind),power=base*(spec.mult??1)*(echo ? .35 : scale)*(a.formTimer>0?1.3:1)*(kind==='ifrit'&&state.disciple.rageTimer>0?1.2:1);
 if(id==='transform'||id==='awaken'){a.formTimer=echo?3.5:10;a.formFlash=.6;return true;}
 if(id==='clones'){
  if(echo)return true; // The clone skill is inherited, but echoes cannot recursively multiply.
  if(a.clones.length>=2)return false;
  a.clones=[-22,22].map(dx=>initAbilityActor({x:a.x+dx,y:a.y,flip:a.flip,life:5.5,timer:5.5,animState:'idle',animTime:0,level:a.level,companionId:a.companionId,race:a.race,isFlying:!!a.isFlying,isGrounded:!!a.isGrounded,ownerKind:kind,skillCursor:a.skillCursor,castCount:0}));return true;
 }
 if(id==='mist'){a.mistTimer=4;return true;}
 if(id==='basic'){if(target&&target.hp>0&&Math.hypot(target.x-a.x,target.y-a.y)<45){combat.damageEnemy(target,power*(kind==='hero'?(spec.power||1):1)*skillPower(state,kind,'basic'),state,world,a);a.attackVfx=.18;}return true;}
 if(id==='dash'){const dir=a.flip?-1:1;a.ghosts=[{x:a.x,y:a.y,flip:a.flip,alpha:.6}];a.x=Math.max(20,Math.min(1900,a.x+dir*Math.min(70,target?Math.max(0,Math.abs(target.x-a.x)-18):70)));return true;}
 const d={...state.derived,spellAtk:power,physAtk:power};
 combat.releaseSkill(id,a,state,world,d,{origin:abilityOrigin(a,kind),owner:kind,echo});return true;
}
function stepActor(dt,a,kind,state,world,combat,target,echo=false){
 initAbilityActor(a);a.hitFlash=Math.max(0,(a.hitFlash||0)-dt);a.attackVfx=Math.max(0,(a.attackVfx||0)-dt);a.animTime+=dt;a.animT=a.animTime;a.actionTime+=dt;a.actionTimer=Math.max(0,a.actionTimer-dt);const wasForm=a.formTimer>0;a.formTimer=Math.max(0,a.formTimer-dt);if(wasForm&&a.formTimer===0)a.formFlash=.4;a.formFlash=Math.max(0,(a.formFlash||0)-dt);a.mistTimer=Math.max(0,(a.mistTimer||0)-dt);for(const k of Object.keys(a.cooldowns))a.cooldowns[k]=Math.max(0,a.cooldowns[k]-dt);
 if(a.pendingAbility){a.pendingAbility.remaining-=dt;if(a.pendingAbility.remaining<=0){const pending=a.pendingAbility;a.pendingAbility=null;if(world.enemies.includes(pending.target)&&pending.target.hp>0){castActorAbility(pending.id,a,kind,state,world,combat,pending.target,{echo});a.castCount=(a.castCount||0)+1;a.castHistory??=[];a.castHistory.push(pending.id);if(a.castHistory.length>12)a.castHistory.shift();}}}
 if(a.mistTimer>0)for(const e of world.enemies)if(e.hp>0&&Math.hypot(e.x-a.x,e.y-a.y)<90)e.slowTimer=Math.max(e.slowTimer||0,.65);
 if(!target){if(a.actionTimer<=0)a.animState='idle';return;}
 if(a.actionTimer<=0)a.flip=target.x<a.x;const distance=Math.hypot(target.x-a.x,target.y-a.y),kit=actorKit(state,kind);
 if(a.actionTimer<=0){a.animState='idle';let chosen;
  for(let i=0;i<kit.length;i++){const index=(a.skillCursor+i)%kit.length,s=kit[index];if((a.cooldowns[s.id]||0)>0)continue;if(kind!=='hero'&&!echo&&s.id!=='basic'&&((kind==='ifrit'?state.disciple:state.secondDisciple).mp??50)<6)continue;if(s.id==='basic'&&distance>42||s.id==='mist'&&distance>120||s.id==='lightning'&&distance>210)continue;if(echo&&s.id==='clones'&&(a.cooldowns.clones||0)>0)continue;chosen=s;a.skillCursor=(index+1)%kit.length;break;}
  if(chosen&&distance<=310){a.cooldowns[chosen.id]=skillCooldown(state,kind,chosen.id,chosen.cd)/(1+(kind==='hero'?0:((kind==='ifrit'?state.disciple:state.secondDisciple).autoStats?.SPI||0)+companionGearStats(kind==='ifrit'?state.disciple:state.secondDisciple).SPI)*.002);a.animState=chosen.id==='basic'?'attack':'cast';a.skillId=['fireball','icelance','lightning'].includes(chosen.id)?chosen.id:'fireball';a.actionTime=0;a.actionDuration=.42;a.actionTimer=.55;a.pendingAbility={id:chosen.id,target,remaining:.16};}
  else if(distance>32&&move(a,target.x+(target.x>a.x?-26:26),target.y,dt))a.animState='walk';
 }
}
export function updateEchoes(dt,clones,kind,state,world,combat,owner=null){
 for(const c of clones){c.life=(c.life??c.timer)-dt;c.timer=c.life;if(c.life<=0){c.pendingAbility=null;continue;}const target=world.enemies.filter(e=>e.hp>0).sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y))[0];stepActor(dt,c,kind,state,world,combat,target,true);settleCompanionFeet(c,dt,world.platforms||PLATFORMS,owner);}
 return clones.filter(c=>c.life>0);
}
export function updateAbilityCompanion(dt,a,kind,player,state,world,combat){
 initAbilityActor(a);a.ownerKind=kind;const config=kind==='ifrit'?state.disciple:state.secondDisciple;if(!config.unlocked||config.deadUntil>Date.now()){a.clones=[];a.pendingAbility=null;return;}
 a.level=config.level;a.companionId=selectedCompanion(state,kind).id;
 a.moveSpeed=115+((config.autoStats?.AGI||0)+companionGearStats(config).AGI)*.15;
 const mode=config.mode,gap=state.awakenedTimer>0?125:state.activeMount!=='none'?90:54,sign=(player.flip?-1:1)*(kind==='ifrit'?-1:1),tx=Math.max(20,Math.min(1900,player.x+gap*sign));
 if(['defend','follow'].includes(mode)&&Math.hypot(a.x-player.x,a.y-player.y)>360){a.x=tx;a.y=player.y;a.vy=0;a.isGrounded=false;a.pendingAbility=null;}
 const range=mode==='attack'?Infinity:mode==='defend'?160:mode==='follow'?330:0;
 const target=world.enemies.filter(e=>e.hp>0&&(!e.isBoss||bossEligible(Math.max(state.level,config.level),world.province,e))&&Math.hypot(e.x-player.x,e.y-player.y)<range).sort((x,y)=>Math.hypot(x.x-a.x,x.y-a.y)-Math.hypot(y.x-a.x,y.y-a.y))[0];
 if(mode==='rest'){if(!a.pendingAbility?.manual)a.pendingAbility=null;stepActor(dt,a,kind,state,world,combat,null);if(a.actionTimer<=0)a.animState='idle';}
 else{stepActor(dt,a,kind,state,world,combat,target);if(!target&&a.actionTimer<=0)a.animState=mode==='attack'?'idle':move(a,tx,player.y,dt)?'walk':'idle';}
 if(mode==='rest'||mode==='attack'&&!target)a.desiredY=a.y;
 const guide=mode==='attack'?(target?.isFlying?{isFlying:true,isGrounded:false,y:target.y}:null):mode!=='rest'?player:null;
 settleCompanionFeet(a,dt,world.platforms||PLATFORMS,guide);
 a.clones=updateEchoes(dt,a.clones,kind,state,world,combat,a);
}
