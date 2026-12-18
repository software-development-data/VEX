// Shared semantic item artwork for inventory, shop, chest and forge.
export function stoneArtwork86(level=1){const n=Number(level);return `material86-stone-${Number.isInteger(n)&&n>=1&&n<=9?n:1}.png`;}
const herbs86=new Set(['huyet_nguyet','nam_tim','hoa_bang']);
export function herbArtwork86(id,seed=false){return herbs86.has(id)?`material86-${seed?'seed':'herb'}-${id}.png`:seed?'item-seeds.png':'item-herbs.png';}
export function stackArtwork86(key){
 const [group,id]=String(key).split('.');
 if(group==='stones')return stoneArtwork86(1);
 if(group==='stoneTiers')return stoneArtwork86(id);
 if(group==='herbs'||group==='seeds')return herbArtwork86(id,group==='seeds');
 if(group==='devilFruit')return 'devil-fruit.png';
 return {potionsHp:'loot-hp.png',potionsMp:'loot-mp.png',xpScrolls:'item-xp-scroll.png'}[key]||'feature99-inventory.webp';
}
