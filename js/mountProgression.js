import{MOUNTS}from'./data/items.js';
import{ensurePet,grantPetXP}from'./petProgression.js';
export const MOUNT_MAX_LEVEL=9,CARE_COOLDOWN=30000;
export const mountXpForNext=level=>Math.ceil(1500*Math.pow(level,2.2));
const EXP={su_tu:.02,dai_bang:.035,ca_map:.04,ca_voi:.05,rong_xanh:.07};
export function ensureMountProgression(state){state.mountProgression??={};for(const id of state.ownedMounts||[])if(id!=='none'&&MOUNTS.some(m=>m.id===id)){const r=state.mountProgression[id]??={level:1,exp:0};r.level=Math.max(1,Math.min(9,Math.floor(r.level||1)));r.exp=Math.max(0,Number(r.exp)||0);if(r.level===9)r.exp=0;}return state.mountProgression;}
export function grantMountXP(state,id,amount){const r=ensureMountProgression(state)[id];if(!r||r.level===9)return 0;r.exp+=Math.max(0,Math.floor(amount));let count=0;while(r.level<9&&r.exp>=mountXpForNext(r.level)){r.exp-=mountXpForNext(r.level);r.level++;count++;}if(r.level===9)r.exp=0;return count;}
export function mountStats(state,id){const r=ensureMountProgression(state)[id],spec=MOUNTS.find(m=>m.id===id);if(!r||!spec)return{speed:0,exp:0,level:0};return{speed:spec.speedBonus+(r.level-1)*.03,exp:(EXP[id]||0)+(r.level-1)*.005,level:r.level};}
export function activeMountBonuses(state){return state.awakenedTimer>0?{speed:0,exp:0,level:0}:mountStats(state,state.activeMount);}
export function nurtureAnimal(state,kind,id,now=Date.now(),rng=Math.random){
 if(state.provinceId!=='trangtrai')return{ok:false,message:'Chỉ chăm sóc tại Trang Trại.'};
 const animal=kind==='pet'?state.pets?.find(p=>p.uid===id):kind==='mount'?ensureMountProgression(state)[id]:null;
 if(!animal)return{ok:false,message:'Bạn chưa sở hữu linh thú này.'};if(kind==='pet')ensurePet(animal);
 if(animal.level>=9)return{ok:false,message:'Đã đạt cấp tối đa.'};
 const wait=CARE_COOLDOWN-(now-(animal.lastCareAt||0));if(wait>0)return{ok:false,message:'Linh thú đang nghỉ · còn '+Math.ceil(wait/1000)+' giây.'};
 const herb=Object.keys(state.inventory.herbs).find(k=>state.inventory.herbs[k]>0);
 if(state.gold<100||!herb)return{ok:false,message:'Cần 100 vàng và 1 linh thảo đã thu hoạch.'};
 state.gold-=100;state.inventory.herbs[herb]--;animal.lastCareAt=now;
 const levels=kind==='pet'?grantPetXP(animal,750,rng):grantMountXP(state,id,250);
 return{ok:true,levels,message:'Đã chăm sóc · +'+(kind==='pet'?750:250)+' XP'+(levels?' · Lên '+levels+' cấp!':'.')};
}
