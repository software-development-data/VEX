export const BALANCE=Object.freeze({phase:'QUEST_FRIENDLY',xpRate:1,recruitChance:.25,recruitCooldown:45});
export const heroXpCurve=level=>Math.floor(80*Math.pow(Math.max(1,level),2.1)*Math.pow(1+Math.max(1,level)/100,.6));
export const companionXpCurve=level=>Math.floor(heroXpCurve(level)*4+120);
export function killXpAward(base,owner='hero'){const xp=Math.max(0,Math.floor((base||0)*BALANCE.xpRate));return owner==='ifrit'||owner==='zegion'?{hero:Math.floor(xp*.3),companion:xp,owner}:{hero:xp,companion:0,owner:'hero'};}
