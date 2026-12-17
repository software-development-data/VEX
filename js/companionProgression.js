import{petBonuses}from'./petProgression.js';
import {companionGearStats,ensureCompanionEquipment} from './companionEquipment.js';
import {companionAutoStats} from './levelGrowth.js';
import {companionXpCurve} from './balance.js';
import {ensureCollection,selectedCompanion} from './companionCatalog.js';
export const COMPANION_SKILLS=Object.freeze({
 ifrit:[{id:'basic',name:'Hỏa quyền',level:1,mult:.7,cd:.9},{id:'fireball',name:'Chưởng lửa',level:6,mult:1.1,cd:2},{id:'lightning',name:'Sấm lửa',level:15,mult:1.45,cd:4},{id:'clones',name:'Phân thân',level:30,mult:.35,cd:18},{id:'transform',name:'Hóa rồng lửa',level:40,mult:1.5,cd:30}],
 zegion:[{id:'basic',name:'Đấm xuyên giáp',level:1,mult:.85,cd:.9},{id:'icelance',name:'Chưởng giáp',level:6,mult:.9,cd:2.5},{id:'mist',name:'Sương mù',level:10,mult:0,cd:11},{id:'lightning',name:'Sấm sét',level:20,mult:1.35,cd:4.5},{id:'clones',name:'Phân thân',level:30,mult:.35,cd:18},{id:'transform',name:'Hóa bọ',level:40,mult:1.5,cd:30}]
});
export const companionXpForNext=companionXpCurve;
export function ensureCompanionProgression(state){
 if(!state.secondDisciple)state.secondDisciple={name:'Zegion',unlocked:false,level:1,mode:'attack'};
 for(const d of [state.disciple,state.secondDisciple]){if(!['attack','defend','follow','rest'].includes(d.mode))d.mode='attack';ensureCompanionEquipment(d);d.level=Math.max(1,Math.min(120,Math.floor(d.level||1)));if(!Number.isFinite(d.exp)||d.exp<0)d.exp=0;}
 for(const kind of ['ifrit','zegion']){const d=kind==='ifrit'?state.disciple:state.secondDisciple;companionAutoStats(d,selectedCompanion(state,kind).profile);}
 ensureCollection(state);return state;
}
export function companionSkillCatalog(state,kind){
 const d=kind==='ifrit'?state.disciple:state.secondDisciple,entry=selectedCompanion(state,kind);
 return COMPANION_SKILLS[entry.profile].map(original=>{
  let spec=original;
  if(entry.id==='lam_diem')spec={...spec,id:spec.id==='fireball'?'icelance':spec.id,name:({basic:'Thủy quyền',fireball:'Thủy liên đạn',lightning:'Thủy lôi',transform:'Chân thể Slime'})[spec.id]||spec.name};
  if(entry.id==='hai_lam')spec={...spec,name:({basic:'Hải quyền',icelance:'Hải lưu',mist:'Sương biển',lightning:'Sấm biển',transform:'Hóa cá mập'})[spec.id]||spec.name};
  return spec.level===6&&['fireball','icelance','lightning'].includes(d.rangedSkill)?{...spec,id:d.rangedSkill,name:({fireball:'Chưởng lửa',icelance:'Băng tiễn',lightning:'Chưởng sấm'})[d.rangedSkill]}:spec;
 });
}
export function unlockedCompanionSkills(state,kind){ensureCompanionProgression(state);const d=kind==='ifrit'?state.disciple:state.secondDisciple;return d.unlocked?companionSkillCatalog(state,kind).filter(s=>d.level>=s.level&&(d.level>5||s.id==='basic')):[];}
export function grantCompanionXP(state,enemyXp,kind=null){ensureCompanionProgression(state);const amount=Math.max(0,Math.floor((enemyXp||0)*(kind?1:.6)*(1+Math.min(.99,(petBonuses(state.pets?.find(p=>p.uid===state.activePetUid)).exp||0)+((state.xpBoostUntil||0)>Date.now()?.25:0)))));for(const [slot,d]of [['ifrit',state.disciple],['zegion',state.secondDisciple]])if(d.unlocked&&(!kind||kind===slot)){d.exp+=amount;while(d.level<120&&d.exp>=companionXpForNext(d.level)){d.exp-=companionXpForNext(d.level);d.level++;}if(d.level===120)d.exp=0;}ensureCompanionProgression(state);}

export function companionPower(state,kind){const d=kind==='ifrit'?state.disciple:state.secondDisciple;const auto=companionAutoStats(d,selectedCompanion(state,kind).profile),gear=companionGearStats(d),stats=Object.fromEntries(Object.keys(auto).map(k=>[k,auto[k]+gear[k]]));const pet=state.pets?.find(p=>p.uid===state.activePetUid)||state.pets?.find(p=>p.id===state.activePet),bonus=petBonuses(pet);return Math.min(999,(1*1.11**(d.level-1)+stats.STR*.09+stats.INT*.11+stats.VIT*.02)*(1+(bonus.damage||0)+Math.max(pet?.atkBonus||0,pet?.spellBonus||0)));}
