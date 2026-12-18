import {PROVINCES} from './data/provinces.js';
import {HUB_MAPS} from './villageNPCs.js';
// Persistent map-specific counters, independent of the master's level and global kills.
export function recordProvinceKill96(state,provinceId,boss=false){
 if(!PROVINCES.some(p=>p.id===provinceId))return;
 state.provinceKills96??={};state.provinceBossKills96??={};
 state.provinceKills96[provinceId]=(state.provinceKills96[provinceId]||0)+1;
 if(boss)state.provinceBossKills96[provinceId]=(state.provinceBossKills96[provinceId]||0)+1;
}
export const PROVINCE_QUESTS96=[...PROVINCES].sort((a,b)=>a.minLevel-b.minLevel).flatMap(p=>{
 const base={provinceId:p.id,minLevel:p.minLevel,landmark:p.landmark};
 const survey={...base,id:`province-${p.id}-survey`,name:`Khám phá ${p.landmark.split('  -  ')[0]}`,kind:'survey',goal:1,metric:s=>Number((s.visitedProvinces||[]).includes(p.id)),hint:`Đến ${p.name}: ${p.landmark}. Yêu cầu Lv.${p.minLevel}.`,gold:300+p.minLevel*25,xp:300};
 if(HUB_MAPS.includes(p.id))return[survey];
 return[survey,{...base,id:`province-${p.id}-hunt`,name:`Bảo vệ ${p.landmark.split('  -  ')[0]}`,kind:'hunt',goal:8,metric:s=>s.provinceKills96?.[p.id]||0,hint:`Hạ 8 quái tại ${p.name} sau khi nhận nhiệm vụ: ${p.monsters.map(m=>m.name).join(', ')}.`,gold:600+p.minLevel*45,xp:600},
 {...base,id:`province-${p.id}-boss`,name:`Thủ lĩnh ${p.name}`,kind:'boss',goal:1,metric:s=>s.provinceBossKills96?.[p.id]||0,hint:`Đánh bại ${p.boss.name} tại ${p.landmark} sau khi nhận nhiệm vụ.`,gold:1200+p.minLevel*80,xp:1200}];
});
