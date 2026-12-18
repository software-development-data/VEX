import{baseHeroStats102}from'./progressionBalance102.js';
import{heroXpCurve}from'./balance.js';
// Intrinsic enemy stats: only the monster's own level and species affect these values.
export const MONSTER_SPECIES=Object.freeze({
 wolf:{hp:1,atk:1,exp:1},frog:{hp:1.25,atk:1.1,exp:1.15},
 jellyfish:{hp:1.1,atk:1.2,exp:1.2},bat:{hp:1,atk:1.15,exp:1.1},
 eyeball:{hp:1.2,atk:1.3,exp:1.3},wisp:{hp:1.05,atk:1.35,exp:1.25},
 slime:{hp:1.4,atk:1.05,exp:1.18},'flying-skull':{hp:1.35,atk:1.45,exp:1.5},
 ghost:{hp:1.3,atk:1.4,exp:1.4},snake:{hp:1.15,atk:1.25,exp:1.22},
 butterfly:{hp:1,atk:1.1,exp:1.05}
});
export function mapMonsterProfile(province={},template={},level=province.minLevel||1){
 const lv=Math.max(1,Math.min(120,Math.floor(Number(level)||1))),n=lv-1,base=baseHeroStats102(lv),species=MONSTER_SPECIES[template.fx]||MONSTER_SPECIES.wolf;
 return{level:lv,hp:Math.ceil(Math.max(100+50*n,base.hp*2)*species.hp),atk:Math.ceil(Math.max(10+3*n,base.attack*1.4)*species.atk),exp:Math.ceil(heroXpCurve(lv)/(6+6*n/119)*species.exp),gold:Math.max(1,Math.floor(8+lv*1.2))};
}
export function mapBossProfile(province={}){
 const normal=mapMonsterProfile(province,province.boss||{}),lv=normal.level;
 return{level:lv,hp:normal.hp*5,mp:Math.ceil(50*1.05**(lv-1)),atk:Math.ceil(normal.atk*1.8),exp:normal.exp*7,gold:normal.gold*8};
}
export function relativeMonsterXp(enemyLevel,attackerLevel){const gap=Math.floor(enemyLevel)-Math.floor(attackerLevel);return gap>=0?Math.min(3,1+gap*.15):Math.max(.01,.85**-gap);}
