import{featureArtwork92}from'./featureArtwork92.js';
import {SKILL_ART_KEYS,installSkillArtwork} from './skillArtwork.js';
const artwork={boss:'ui87-boss.png',recruit:'ticket87-recruit.png',inventory:'ui86-inventory.png',chest:'ui86-chest.png',jump:'ui68-icon-jump.png',potion:'ui68-icon-potion.png',interact:'ui68-icon-interact.png',mount:'ui68-icon-mount.png',stats:'ui68-icon-stats.png',farm:'ui68-icon-farm.png',map:'ui68-icon-map.png',pets:'ui68-icon-pets.png',market:'ui68-icon-market.png',forge:'ui68-icon-forge.png',jewels:'ui68-icon-jewels.png',disciple:'ui68-icon-disciple.png',mail:'ui83-mail.png',rank:'ui83-rank.png',attendance:'ui83-attendance.png',skills:'ui83-skills.png',titles:'ui68-icon-titles.png',shop:'ui68-icon-shop.png',reset:'ui68-icon-reset.png',gold:'ui83-gold.png',diamond:'ui83-diamond.png',lotus:'ui-lotus.png',fusion:'ui-fusion.png',none:'ui-none.png',hat:'equip-hat.png',auto:'auto-off.png',quest:'ui68-icon-stats.png',settings:'ui83-settings.png',sound:'ui83-sound.png',return:'ui68-icon-reset.png'};
export function icon(name,cls='ui-icon'){
 const skill=SKILL_ART_KEYS.includes(name),file=skill?'skill-'+name+'.png':featureArtwork92(name)||artwork[name]||'ui-none.png';
 return `<img class="${cls} ${skill?'skill-art':'painted-ui-icon'}" src="assets/painted/${file}" alt="" aria-hidden="true">`;
}
export function installIcons(){
 document.querySelectorAll('[data-icon]').forEach(el=>{if(el.dataset.iconInstalled92)return;const label=document.createElement('span');while(el.firstChild)label.append(el.firstChild);el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon));el.append(label);el.dataset.iconInstalled92='true';});
 for(const key of ['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']){const b=document.getElementById('skill-btn-'+key);if(b){const old=b.querySelector('.sk-ico');if(old)old.outerHTML=icon(key,'sk-ico');}}
 installSkillArtwork();
}