import{mitigatedDamage102}from'./progressionBalance102.js';
import{companionAutoStats}from'./levelGrowth.js';
import{companionGearStats}from'./companionEquipment.js';
import{selectedCompanion}from'./companionCatalog.js';
import{petBonuses}from'./petProgression.js';
export function recoverEnemy(e,dt,now=Date.now()){e.lastCombatAt??=now;if(e.hp>0&&now-e.lastCombatAt>=60000)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.05*dt);}
export function companionVitals88(s,d,profile='ifrit'){
 const auto=companionAutoStats(d,profile),gear=companionGearStats(d),pet=s.pets?.find(p=>p.uid===s.activePetUid),bonus=petBonuses(pet),vit=auto.VIT+gear.VIT,intel=auto.INT+gear.INT,spi=auto.SPI+gear.SPI,all=1+(pet?.allStatsPct||0);
 return{maxHp:Math.min(999999,50*1.06**(d.level-1)*(1+vit*.01)*(1+bonus.hp)*all),maxMp:Math.min(999999,50*1.05**(d.level-1)*(1+(intel+spi)*.01)*(1+bonus.mp)*all),def:Math.min(99,vit*.05),regen:1+spi*.01};
}
export function recoverParty(s,dt,player,now=Date.now()){
 const regen=1+(s.derived.spi||0)*.01;
 if(s.hp>0&&now-(s.combatAt||0)>=10000){s.hp=Math.min(s.derived.maxHp,s.hp+s.derived.maxHp*.01*regen*dt);if(!player.isFlying&&!s.auraMaintained)s.mp=Math.min(s.derived.maxMp,s.mp+s.derived.maxMp*.02*regen*dt);}
 for(const [kind,d]of [['ifrit',s.disciple],['zegion',s.secondDisciple]]){
  if(!d?.unlocked)continue;const v=companionVitals88(s,d,selectedCompanion(s,kind).profile);d.maxHp=v.maxHp;d.maxMp=v.maxMp;d.def=v.def;d.hp=Math.max(0,Math.min(v.maxHp,d.hp??v.maxHp));d.mp=Math.max(0,Math.min(v.maxMp,d.mp??v.maxMp));
  if(d.deadUntil&&now>=d.deadUntil){d.deadUntil=0;d.hp=d.maxHp*.5;}
  if(d.hp>0&&now-(d.combatAt||0)>=10000){d.hp=Math.min(d.maxHp,d.hp+d.maxHp*.01*v.regen*dt);d.mp=Math.min(d.maxMp,d.mp+d.maxMp*.02*v.regen*dt);}
 }
}
export function hurtCompanion(d,damage,now=Date.now()){if(!d?.unlocked||d.deadUntil>now)return false;d.maxHp??=50*1.06**(d.level-1);d.hp=Math.max(0,(d.hp??d.maxHp)-mitigatedDamage102(damage,d.def||0));d.combatAt=now;if(d.hp<=0)d.deadUntil=now+30000;return true;}
