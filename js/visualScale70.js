// Shared human body scale. Bent limbs alter silhouette height, not the actor's scale.
export const HUMAN_HEIGHT=64;
export function companionHeight70(level){const lv=Math.max(1,Number(level)||1);return lv<10?18+Math.min(8,lv-1):lv<20?36+(lv-10)*1.2:HUMAN_HEIGHT;}
export function adultCompanionScale70(key){const native={ 'disciple-female':289/4.5,'disciple-rage':289/4.5,zegion:288/4.5,lumier:216/4,azur:216/4 };return native[key]?HUMAN_HEIGHT/native[key]:1;}
