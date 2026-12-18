import{baseHeroStats102}from'./progressionBalance102.js';
export function migrateHeroPotential(s){if(s.potentialVersion===62)return;s.statPoints??=0;if(s.potentialVersion===55){for(const key of ['STR','AGI','VIT','INT','SPI']){const old=Math.max(0,s.stats[key]||0);s.stats[key]=Math.min(99,old);s.statPoints+=(old-s.stats[key]);}}else{s.stats={STR:0,AGI:0,VIT:0,INT:0,SPI:0};s.statPoints=Math.max(0,(s.level-1)*3);}s.potentialVersion=62;}

export function racialBase(s){return baseHeroStats102(s.level,s.heroRace);}
