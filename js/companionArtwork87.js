import{selectedCompanion}from'./companionCatalog.js';
export function companionSkillArtwork87(state,kind,id){
 if(id==='transform')return `party87-transform-${selectedCompanion(state,kind).id}.png`;
 return `party87-${['basic','fireball','icelance','lightning','mist','clones'].includes(id)?id:'basic'}.png`;
}
