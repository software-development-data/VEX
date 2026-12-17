export const COMPANION_GEAR=Object.freeze({
 hat:{id:'hat',name:'Băng trán hộ vệ',slot:'hat',stat:'SPI',amount:3},
 robe:{id:'robe',name:'Áo choàng hộ vệ',slot:'robe',stat:'VIT',amount:5},
 staff:{id:'staff',name:'Giáp tay chiến đấu',slot:'staff',stat:'STR',amount:5},
 ring:{id:'ring',name:'Nhẫn linh lực',slot:'ring',stat:'INT',amount:5}
});
export function ensureCompanionEquipment(d){
 d.equipment??={hat:null,robe:null,staff:null,ring:null};d.bag??=[];
 // Only acquired companions receive a starting equipment kit, once.
 if(d.unlocked&&!d.gearInitialized){for(const item of Object.values(COMPANION_GEAR))d.bag.push({uid:(d.characterId||'companion')+'-'+item.id,itemId:item.id});d.gearInitialized=true;}
 return d;
}
export function companionGearStats(d){ensureCompanionEquipment(d);const stats={STR:0,AGI:0,VIT:0,INT:0,SPI:0};for(const item of Object.values(d.equipment)){const spec=COMPANION_GEAR[item?.itemId];if(spec)stats[spec.stat]+=spec.amount;}return stats;}
export function equipCompanionItem(d,uid){ensureCompanionEquipment(d);if(!d.unlocked)return false;const i=d.bag.findIndex(item=>item.uid===uid),item=d.bag[i],spec=COMPANION_GEAR[item?.itemId];if(!spec)return false;d.bag.splice(i,1);if(d.equipment[spec.slot])d.bag.push(d.equipment[spec.slot]);d.equipment[spec.slot]=item;return true;}
export function unequipCompanionItem(d,slot){ensureCompanionEquipment(d);if(!d.unlocked||!d.equipment[slot])return false;d.bag.push(d.equipment[slot]);d.equipment[slot]=null;return true;}
