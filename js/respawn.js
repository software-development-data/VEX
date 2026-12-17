import{HUB_MAPS}from'./villageNPCs.js';import{teleportDestination88,teleportStoneX88}from'./teleport88.js';
export function respawnPoint(state){const p=state.respawnPoint;if(p?.kind==='stone'){const map=teleportDestination88(state,p.provinceId);if(map)return{provinceId:map.id,x:teleportStoneX88(map),y:232};}return p&&HUB_MAPS.includes(p.provinceId)?{provinceId:p.provinceId,x:220,y:232}:{provinceId:'hanoi',x:220,y:232};}
export function saveRespawnPoint(state,provinceId){if(!HUB_MAPS.includes(provinceId))return false;state.respawnPoint={provinceId,x:220,y:232};return true;}
export function saveStoneRespawn88(state,id){const map=teleportDestination88(state,id);if(!map||state.provinceId!==id)return false;state.respawnPoint={provinceId:id,kind:'stone'};return true;}
