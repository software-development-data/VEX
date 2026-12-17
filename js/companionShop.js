import {COMPANION_CATALOG,ensureCollection,equipCompanion} from './companionCatalog.js';
import {trainSkill,masteryRecord} from './skillMastery.js';
import {unlockedCompanionSkills,companionSkillCatalog} from './companionProgression.js';
export const TICKET_PRICES={exchange:1200,skill:800,exchangeSkill:1000};
export function buyTicket(state,type){const cost=TICKET_PRICES[type];if(!cost||state.gold<cost)return false;state.gold-=cost;state.companionTickets??={};state.companionTickets[type]=(state.companionTickets[type]||0)+1;return true;}
export function useRecruitTicket(){return null;} // Recruitment is awarded by Vex hunts only.
export function useExchangeTicket(state,id,kind){if(!(state.companionTickets?.exchange>0))return false;if(!equipCompanion(state,id,kind))return false;state.companionTickets.exchange--;return true;}
export function useSkillTicket(state,kind,id){if(!(state.companionTickets?.skill>0)||!unlockedCompanionSkills(state,kind).some(s=>s.id===id))return false;const r=masteryRecord(state,kind,id);if(r.level>=9)return false;state.companionTickets.skill--;trainSkill(state,kind,id,30);return true;}

export function exchangeRangedSkill(state,kind,id){const d=kind==='ifrit'?state.disciple:state.secondDisciple;if(!d?.unlocked||d.level<6||!['fireball','icelance','lightning'].includes(id)||(d.rangedSkill||companionSkillCatalog(state,kind).find(k=>k.level===6)?.id)===id||!(state.companionTickets?.exchangeSkill>0))return false;d.rangedSkill=id;state.companionTickets.exchangeSkill--;return true;}
