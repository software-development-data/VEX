import{mapMonsterProfile,mapBossProfile}from'./bossBalance.js';
import{PROVINCE_QUESTS96}from'./provinceQuests96.js';
import{heroXpCurve}from'./balance.js';
export const STARTER_QUESTS=[
 {id:'explore',name:'Bước chân đầu tiên',goal:2,metric:s=>new Set(s.visitedProvinces||[]).size,hint:'Bấm đá dịch chuyển, chọn một map đủ cấp rồi dịch chuyển để khám phá.',gold:300,xp:100},
 {id:'hunt',name:'Rèn luyện linh lực',goal:10,metric:s=>s.kills||0,hint:'Rời map chính, đánh bại 10 quái vật.',gold:700,xp:300},
 {id:'boss',name:'Thử thách thủ lĩnh',goal:1,metric:s=>s.bossKills||0,hint:'Tìm và đánh bại một boss ngoài map chính.',gold:1200,xp:800},
 {id:'farm-harvest',name:'Quả quỷ đầu mùa',goal:1,metric:s=>s.farm?.devilTree?.totalHarvests||0,hint:'Đến Trang Trại, thu hoạch cây quỷ khi có quả.',gold:150,xp:150},
 {id:'farm-fruit',name:'Hồi phục linh lực',goal:1,metric:s=>s.devilFruitUsed||0,hint:'Mở Trang bị → Hành trang, dùng một quả quỷ để hồi HP/MP.',gold:150,xp:200},
 {id:'equipment',name:'Trang bị chiến lợi phẩm',goal:1,metric:s=>Object.values(s.wornGear||{}).filter(Boolean).length,hint:'Nhặt trang bị từ quái và mặc trong Hành trang.',gold:200,xp:250}
];
export function questXp94(q,level){const lv=Math.max(1,Math.min(120,Math.floor(Number(q.minLevel||level)||1))),normal=mapMonsterProfile({}, {fx:'flying-skull'},lv).exp;if(q.id==='hunt'||q.kind==='hunt')return Math.max(q.xp,normal*q.goal*2);if(q.id==='boss'||q.kind==='boss')return Math.max(q.xp,mapBossProfile({minLevel:lv,boss:{fx:'flying-skull'}}).exp*2);const share={explore:.75,'farm-harvest':.6,'farm-fruit':.5,equipment:.75}[q.id]||.5;return Math.max(q.xp,Math.ceil(heroXpCurve(lv)*share));}
export function currentQuest(state){
 state.questClaims??=[];
 const all=[...STARTER_QUESTS,...PROVINCE_QUESTS96],remaining=all.filter(q=>!state.questClaims.includes(q.id));
 const q=remaining.find(q=>q.id===state.acceptedQuestId)||remaining[0];if(!q)return null;
 const accepted=state.acceptedQuestId===q.id;
 if(accepted&&state.questReward94?.id!==q.id)state.questReward94={id:q.id,level:state.level,xp:questXp94(q,state.level),baseline:q.kind&&q.kind!=='survey'?q.metric(state):0};
 const progress=Math.max(0,Math.min(q.goal,q.metric(state)-(accepted?(state.questReward94.baseline||0):q.kind&&q.kind!=='survey'?q.metric(state):0)));
 return{...q,xp:accepted?state.questReward94.xp:questXp94(q,Math.max(state.level,q.minLevel||1)),progress,ready:progress>=q.goal,locked:state.level<(q.minLevel||1)};
}
export function acceptQuest(state){const q=currentQuest(state);if(!q||q.locked)return null;if(state.acceptedQuestId!==q.id){state.acceptedQuestId=q.id;state.questReward94={id:q.id,level:state.level,xp:q.xp,baseline:q.kind&&q.kind!=='survey'?q.metric(state):0};}return currentQuest(state);}
export function claimQuest(state){const q=currentQuest(state);if(!q?.ready||state.acceptedQuestId!==q.id)return null;state.acceptedQuestId=null;state.questReward94=null;state.inventory.potionsHp=(state.inventory.potionsHp||0)+2;state.inventory.potionsMp=(state.inventory.potionsMp||0)+2;state.questClaims.push(q.id);state.gold+=q.gold;return q;}
