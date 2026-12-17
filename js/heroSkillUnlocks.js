export const HERO_SKILL_LEVELS=Object.freeze({basic:1,fireball:3,dash:5,icelance:8,lightning:12,clones:18,meteor:25,blackhole:35,awaken:40});
export function heroSkillLevel(id){return HERO_SKILL_LEVELS[id]??Infinity;}
export function heroSkillUnlocked(state,id){return Number(state.level)>=heroSkillLevel(id);}
