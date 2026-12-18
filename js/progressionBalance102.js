export const STAT_LIMITS102=Object.freeze({hp:999999,mp:999999,attack:999,def:99,crit:.09,potential:99});
export const RACE_TARGETS102=Object.freeze({dragon:{hp:12000,mp:10000,attack:420,def:32,crit:.02},slime:{hp:10000,mp:14000,attack:390,def:27,crit:.01},demon:{hp:11000,mp:11000,attack:450,def:35,crit:.04}});
export function baseHeroStats102(level,race='dragon'){const lv=Math.max(1,Math.min(120,Math.floor(Number(level)||1))),p=(lv-1)/119,t=RACE_TARGETS102[race]||RACE_TARGETS102.dragon,def0=race==='slime'?.3:race==='demon'?.7:1;return{hp:50+(t.hp-50)*p**1.65,mp:50+(t.mp-50)*p**1.65,attack:5+(t.attack-5)*p**1.35,def:def0+(t.def-def0)*p**1.2,crit:t.crit};}
export function gearLevelPower102(level){return 1+98*(Math.max(0,Math.min(119,(Number(level)||1)-1))/119)**1.35;}
export function mitigatedDamage102(raw,def=0){return Math.max(1,Math.floor(Math.max(0,raw)*100/(100+Math.max(0,Math.min(99,Number(def)||0)))));}
