import {PROVINCES} from './data/provinces.js';
import {HUB_MAPS} from './villageNPCs.js';
export function recordMapBossVictory(s,provinceId,enemy){if(!enemy.isBoss||(enemy.vexStage||enemy.isRecruitBoss))return false;s.clearedBossMaps??=[];if(!s.clearedBossMaps.includes(provinceId))s.clearedBossMaps.push(provinceId);return true;}
export function mapTravelBlock(s,from,to){if(s.level>(PROVINCES.find(p=>p.id===from)?.minLevel||1)+5||from===to||HUB_MAPS.includes(to)||to==='trangtrai'||HUB_MAPS.includes(from)||from==='trangtrai'||(s.visitedProvinces||[]).includes(to)||(s.clearedBossMaps||[]).includes(from))return '';return 'Đánh bại boss của map hiện tại để mở đường sang map mới.';}
