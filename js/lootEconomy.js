import{ensureEquipment,gearStats}from'./equipmentSystem.js';
export const DROP_RATES={gold:.35,bossGold:.7,stone:.025,bossStone:.3,diamond:.0005,bossDiamond:.001,gear:.004,bossGear:.02,xpScroll:.003,bossXpScroll:.012,jewel:.01};
export function rollGear(province={},rng=Math.random){const slots=['staff','robe','hat','ring'],slot=slots[Math.min(3,Math.floor(rng()*4))],level=Math.max(1,province.minLevel||1),r=rng(),quality=r<.0005?6:r<.003?5:r<.015?4:r<.06?3:r<.25?2:1;return{slot,level,quality,rarity:quality-1,enhance:0,name:({staff:'Giáp tay',robe:'Áo choàng',hat:'Băng trán',ring:'Nhẫn'})[slot]+` Lv.${level} +${quality}`,amount:Math.ceil((2+level*.4)*quality)};}
export function gearBonuses(s){ensureEquipment(s);const b={attack:0,spell:0,def:0,hp:0,mp:0,crit:0,xp:0};for(const g of Object.values(s.wornGear)){if(!g)continue;const stats=gearStats(g);for(const k of Object.keys(b))b[k]+=stats[k]||0;}return b;}

export function equipHeroGear(s,uid){s.gearBag??=[];s.wornGear??={};const i=s.gearBag.findIndex(g=>g.uid===uid);if(i<0)return false;const g=s.gearBag.splice(i,1)[0];if(s.wornGear[g.slot])s.gearBag.push(s.wornGear[g.slot]);s.wornGear[g.slot]=g;return true;}
export function unequipHeroGear(s,slot){s.gearBag??=[];s.wornGear??={};if(!s.wornGear[slot])return false;s.gearBag.push(s.wornGear[slot]);delete s.wornGear[slot];return true;}
export function consumeXpScroll(s,now=Date.now()){if(!(s.inventory.xpScrolls>0)||s.hp<=0)return false;s.inventory.xpScrolls--;s.xpBoostUntil=Math.max(now,s.xpBoostUntil||0)+15*60000;return true;}
