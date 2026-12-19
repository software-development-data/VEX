import{HERBS}from'./data/items.js';
import{feedFarmPets103}from'./cropUse103.js';
import{interactFarmPlot,tickFarm}from'./farming.js';
import{harvestDevilTree,ensureFarmSystems}from'./farmSystems.js';
export function gardenerStatus(s){const f=ensureFarmSystems(s);if((f.manualPlants||0)>=1&&f.devilTree.totalHarvests>=1)f.gardenerUnlocked=true;return{unlocked:!!f.gardenerUnlocked,planted:(f.manualPlants||0)>=1,tree:f.devilTree.totalHarvests>=1,enabled:!!f.gardenerEnabled};}
export function gardenerSeed103(s){const choice=s.farm?.gardenerSeed||'auto',stock=s.inventory.seeds||{};return choice==='auto'?Object.keys(HERBS).find(k=>stock[k]>0):HERBS[choice]&&stock[choice]>0?choice:null;}
export function tickGardener(s){const g=gardenerStatus(s);if(!g.unlocked||!g.enabled)return false;const previous=s.provinceId;s.provinceId='trangtrai';let changed=false;try{if(harvestDevilTree(s))changed=true;for(const p of s.farm.plots){
 // At most three immediate actions: harvest/clear, till, sow or water. Growth still takes real time.
 for(let action=0;action<3;action++){const seed=p.step===1?gardenerSeed103(s):null;if(p.step===1&&!seed||![0,1,2,4,6,7].includes(p.step))break;const result=interactFarmPlot(s,p.id,'next',seed);if(!result.ok)break;changed=true;}
 }if(feedFarmPets103(s))changed=true;}finally{s.provinceId=previous;}return changed;}

export function harvestFarm103(s){if(s.provinceId!=='trangtrai')return{plots:0,fruits:0};tickFarm(s);let plots=0;for(const p of s.farm.plots)if(p.step===6&&interactFarmPlot(s,p.id,'next').ok)plots++;const tree=harvestDevilTree(s);return{plots,fruits:tree?tree.fruitCount:0};}
