import{ensurePet,grantPetXP,PET_MAX_LEVEL}from'./petProgression.js';
export const CROP_USES103=Object.freeze({huyet_nguyet:{hp:.2,mp:0,petXp:250},nam_tim:{hp:0,mp:.2,petXp:400},hoa_bang:{hp:.15,mp:.15,petXp:600}});
export function useCrop103(s,id,petUid=null,now=Date.now()){
 const fruit=/^fruit:[1-9]$/.test(id||''),field=fruit?id.slice(6):id,spec=fruit?{hp:Number(field)*.1,mp:Number(field)*.1,petXp:Number(field)*300}:Object.hasOwn(CROP_USES103,id)?CROP_USES103[id]:null,stock=fruit?s.inventory?.devilFruit:s.inventory?.herbs;if(!spec||!Number.isSafeInteger(stock?.[field])||stock[field]<1)return false;
 if(petUid){const pet=s.pets?.find(p=>p.uid===petUid);if(!pet||ensurePet(pet).level>=PET_MAX_LEVEL)return false;stock[field]--;grantPetXP(pet,spec.petXp);pet.lastCropFed103=now;s.statsDirty=true;return{pet:true,xp:spec.petXp};}
 if(!(s.hp>0)||!s.derived)return false;const maxHp=s.derived.maxHp,maxMp=s.derived.maxMp,hp=spec.hp?maxHp*spec.hp:0,mp=spec.mp?maxMp*spec.mp:0;if((!hp||s.hp>=maxHp)&&(!mp||s.mp>=maxMp))return false;
 stock[field]--;if(fruit)s.devilFruitUsed=(s.devilFruitUsed||0)+1;s.hp=Math.min(maxHp,s.hp+hp);s.mp=Math.min(maxMp,s.mp+mp);return{pet:false};
}
export function feedFarmPets103(s,now=Date.now()){
 if(!s.farm?.gardenerFeedPets)return false;let changed=false;const ids=[...new Set([...(s.farm.pasturePetUids||[]),...(s.pets||[]).filter(p=>p.uid!==s.activePetUid).map(p=>p.uid)])];
 for(const uid of ids){const pet=s.pets.find(p=>p.uid===uid);if(!pet||ensurePet(pet).level>=PET_MAX_LEVEL||now-(pet.lastCropFed103||0)<30000)continue;const food=Object.keys(CROP_USES103).find(id=>s.inventory.herbs[id]>0)||(s.farm.gardenerFeedFruit?Array.from({length:9},(_,i)=>'fruit:'+(i+1)).find(key=>s.inventory.devilFruit?.[key.slice(6)]>0):null);if(food&&useCrop103(s,food,uid,now))changed=true;}return changed;
}
