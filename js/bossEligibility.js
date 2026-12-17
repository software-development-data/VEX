export function bossEligible(level,province,enemy=null){return Number(level)<=Math.max(1,enemy?.level||province?.minLevel||1)+5;}
