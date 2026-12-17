export const STARTER_QUESTS=[
 {id:'explore',name:'Bước chân đầu tiên',goal:2,metric:s=>new Set(s.visitedProvinces||[]).size,hint:'Bấm đá dịch chuyển, chọn một map đủ cấp rồi dịch chuyển để khám phá.',gold:300,xp:100},
 {id:'hunt',name:'Rèn luyện linh lực',goal:10,metric:s=>s.kills||0,hint:'Rời map chính, đánh bại 10 quái vật.',gold:700,xp:300},
 {id:'boss',name:'Thử thách thủ lĩnh',goal:1,metric:s=>s.bossKills||0,hint:'Tìm và đánh bại một boss ngoài map chính.',gold:1200,xp:800},
 {id:'farm-harvest',name:'Quả quỷ đầu mùa',goal:1,metric:s=>s.farm?.devilTree?.totalHarvests||0,hint:'Đến Trang Trại, thu hoạch cây quỷ khi có quả.',gold:150,xp:150},
 {id:'farm-fruit',name:'Hồi phục linh lực',goal:1,metric:s=>s.devilFruitUsed||0,hint:'Mở Trang bị → Hành trang, dùng một quả quỷ để hồi HP/MP.',gold:150,xp:200},
 {id:'equipment',name:'Trang bị chiến lợi phẩm',goal:1,metric:s=>Object.values(s.wornGear||{}).filter(Boolean).length,hint:'Nhặt trang bị từ quái và mặc trong Hành trang.',gold:200,xp:250}
];
export function currentQuest(state){state.questClaims??=[];const q=STARTER_QUESTS.find(q=>!state.questClaims.includes(q.id));return q?{...q,progress:Math.min(q.goal,q.metric(state)),ready:q.metric(state)>=q.goal}:null;}
export function acceptQuest(state){const q=currentQuest(state);if(!q)return null;state.acceptedQuestId=q.id;return q;}
export function claimQuest(state){const q=currentQuest(state);if(!q?.ready||state.acceptedQuestId!==q.id)return null;state.acceptedQuestId=null;state.inventory.potionsHp=(state.inventory.potionsHp||0)+2;state.inventory.potionsMp=(state.inventory.potionsMp||0)+2;state.questClaims.push(q.id);state.gold+=q.gold;return q;}
