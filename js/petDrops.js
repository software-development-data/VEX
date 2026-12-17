import {PETS_CATALOG} from './data/items.js';
export const PET_TIERS=['F','E','D','C','B','A','S','SS','SSR'];
export const PET_BASE_RATES=Object.freeze({F:.005,E:.002,D:.001,C:.0005,B:.00025,A:.0001,S:.00002,SS:.000005,SSR:.000001});
export const PET_ELEMENTS={meo_den:'hoa',coc_vang:'tho',doi_tinh:'loi',linh_cau:'tho',tieu_long:'thuy',ho_ly_tinh:'am',phuong_hoang:'hoa',co_long:'quang'};
export const ELEMENT_NAMES={hoa:'Hỏa',tho:'Thổ',loi:'Lôi',thuy:'Thủy',am:'Ám',quang:'Quang'};
export function petElement(p){return p.element||PET_ELEMENTS[p.id]||'quang';}
const SCALE={F:.2,E:.3,D:.45,C:.6,B:.8,A:1,S:1,SS:1.3,SSR:1};
export function petDropRates(state){const luck=Math.max(0,Math.min(300,Number(state.luck)||0)),factor=1+luck/100;return Object.fromEntries(PET_TIERS.map(t=>[t,PET_BASE_RATES[t]*factor]));}
export function rollPetDrop(state,rng=Math.random){const rates=petDropRates(state);let roll=rng(),tier=null;for(const t of [...PET_TIERS].reverse()){if(roll<rates[t]){tier=t;break;}roll-=rates[t];}if(!tier)return null;return makePetSpec(tier,rng);}
export function makePetSpec(tier,rng=Math.random){const sourceTier=['S','SS'].includes(tier)?'S':tier==='SSR'?'SSR':'A',pool=PETS_CATALOG.filter(p=>p.tier===sourceTier),spec={...pool[Math.min(pool.length-1,Math.floor(rng()*pool.length))],tier};for(const key of ['goldBonus','defBonus','critBonus','atkBonus','spellBonus','allStatsPct','atkPct','mpRegen'])if(typeof spec[key]==='number')spec[key]*=SCALE[tier];spec.element=petElement(spec);return spec;}
export function receivePetDrop(state,spec){if(!spec||!PET_TIERS.includes(spec.tier)||!PETS_CATALOG.some(p=>p.id===spec.id))return null;state.petDropSerial=(state.petDropSerial||0)+1;const pet={...spec,uid:'pet_drop_'+Date.now()+'_'+state.petDropSerial,level:1,exp:0,bonusRolls:[],source:'monster'};state.pets.push(pet);if(!state.activePetUid)state.activePetUid=pet.uid;return pet;}
