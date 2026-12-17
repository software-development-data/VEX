import {installHudGeometry81} from './hudGeometry81.js';
// Approved authored artwork only: never generate pixel icons while assets load.
export const SKILL_ART_KEYS=Object.freeze(['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']);
export function installSkillArtwork(){
 installHudGeometry81();
 const chosen=document.getElementById('hud-overlay')?.dataset.heroRace,active=['slime','demon'].includes(chosen)?chosen:'dragon';
 for(const name of SKILL_ART_KEYS){
  const race=document.getElementById('skill-btn-awaken')?.dataset.race;
  if(!chosen&&name==='awaken'&&race&&race!=='dragon')continue;
  const old=document.querySelector('#skill-btn-'+name+' .sk-ico');if(!old)continue;
  const custom=name==='lightning'||name==='clones'&&active!=='slime',nativeFrame=custom||active==='dragon'||name==='basic',im=document.createElement('img');im.className='sk-ico skill-art'+(nativeFrame?'':' race-skill-art');im.alt='';im.src=custom?'assets/painted/skill-racial-'+active+'-'+name+'.png':name==='basic'?'assets/painted/control-attack.png?v=55':'assets/painted/skill-'+(nativeFrame?'':active+'-')+name+'.png';if(['fireball','icelance','lightning','clones','dash'].includes(name)){im.src='assets/painted/hud68-'+active+'-'+name+'.png';im.className='sk-ico skill-art round-skill-art hud-skill-art66';}if(['meteor','blackhole','awaken'].includes(name)){im.className='sk-ico skill-art advanced-round-art';}old.replaceWith(im);
 }
}
