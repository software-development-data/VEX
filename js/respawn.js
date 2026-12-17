import{HUB_MAPS}from'./villageNPCs.js';
export function respawnPoint(state){const p=state.respawnPoint;return p&&HUB_MAPS.includes(p.provinceId)?{provinceId:p.provinceId,x:220,y:232}:{provinceId:'hanoi',x:220,y:232};}
export function saveRespawnPoint(state,provinceId){if(!HUB_MAPS.includes(provinceId))return false;state.respawnPoint={provinceId,x:220,y:232};return true;}
