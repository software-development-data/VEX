export const skillXpForNext=level=>30*level*level;
export function masteryRecord(state,kind,id){const owner=kind==='ifrit'?state.disciple:kind==='zegion'?state.secondDisciple:state;owner.skillMastery??={};return owner.skillMastery[id]??={level:1,exp:0};}
export function trainSkill(state,kind,id,amount=1){const r=masteryRecord(state,kind,id);if(r.level>=9){r.exp=0;return r;}const before=r.level;r.exp+=Math.max(0,amount);while(r.level<9&&r.exp>=skillXpForNext(r.level)){r.exp-=skillXpForNext(r.level);r.level++;}if(r.level===9)r.exp=0;if(kind==='hero'&&r.level!==before)state.statsDirty=true;return r;}
export function skillPower(state,kind,id){return 1+(masteryRecord(state,kind,id).level-1)*.08;}

export function skillCooldown(state,kind,id,base){const minimum={basic:.32,fireball:1,dash:2,icelance:4,mist:6,lightning:8,clones:14,meteor:20,blackhole:26,awaken:40,transform:40};return Math.max(base,minimum[id]||base)*(1-(masteryRecord(state,kind,id).level-1)*.04);}
