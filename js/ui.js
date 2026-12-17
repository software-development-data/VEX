import{herbArtwork86}from'./materialArtwork86.js';
import {updateSkillLoadoutHUD82,renderSkillLoadout82} from './skillLoadout82.js';
function setHudText(id,text){const el=document.getElementById(id),value=String(text);if(el&&el.textContent!==value)el.textContent=value;}
import{gearName,GEAR_COLORS}from'./equipmentSystem.js';
import{renderEquipmentForge}from'./equipmentPanel.js';
import {VIETNAM_SCENES} from './paintedEnvironment.js';
import {renderItemShop} from './itemShop.js';
import {renderCommunity} from './community.js';
import {renderFarmPanel,appendHeroBag} from './farmPanels.js';
import {heroSkillLevel,heroSkillUnlocked} from './heroSkillUnlocks.js';
import {FUSION_COUNTS,fusionChance,fusePets,quickPetRecipe,quickFusePets} from './petFusion.js';
import {currentQuest,claimQuest,acceptQuest} from './quests.js';
import {MOUNTS_LOCKED,buyMount} from './mountAvailability.js';
import {petDropRates,PET_TIERS,petElement,ELEMENT_NAMES} from './petDrops.js';
import {heroSkill} from './raceSkills.js';
import {installSkillArtwork} from './skillArtwork.js';
import {HERO_RACES,heroRace} from './heroRaces.js';
import {farmNav,renderNursery} from './farmNursery.js';
import {mountStats} from './mountProgression.js';
import {respawnPoint,saveRespawnPoint} from './respawn.js';
import {renderCompanionPanel} from './companionPanel.js';
import {vexName,VEX_RULES} from './vexWorld.js';
import {companionAutoStats} from './levelGrowth.js';
import {companionSkillCatalog} from './companionProgression.js';
import {buyTicket,useRecruitTicket,useExchangeTicket,useSkillTicket,exchangeRangedSkill,TICKET_PRICES} from './companionShop.js';
import {COMPANION_CATALOG,ensureCollection,selectedCompanion} from './companionCatalog.js';
import {masteryRecord,skillXpForNext,skillCooldown} from './skillMastery.js';
import {ensurePet,petXpForNext,petPickupRadius} from './petProgression.js';
import {COMPANION_SKILLS,companionXpForNext,companionPower} from './companionProgression.js';
import {ZEGION_SKILLS,ensureZegion} from './zegion.js';
import {discipleForm,heroForm} from './transformations.js';
import {SKILL_CLIPS} from './skillChoreography.js';
import {drawPaintedPortrait} from './paintedSprites.js';
import { PLATFORMS, GROUND_Y } from "./world.js";
import { renderProvinceMap } from "./mapView.js";
// Giao diện HUD & 8 Hệ Thống Chuyên Sâu - Làng Phù Thủy PixelFX

import { ACADEMIES, HERBS, FARM_STEP_NAMES, PETS_CATALOG, MOUNTS, EQUIP_SLOTS, DRAGON_JEWELS, MARKET_TAX } from "./data/items.js";
import { REGIONS, PROVINCES, getProvince, getRegion } from "./data/provinces.js";
import { grantExp, STAT_CAP, expForNextLevel, allocateStat, getWaypointStatus, getActivePet, recalcVitality, addLog, verifyPlotSig, saveState } from "./state.js";
import { interactFarmPlot, simulateFarmThiefRaid, tickFarm } from "./farming.js";
import { SKILLS } from "./combat.js";
import { drawPixelFighter } from "./pixelCharacter.js";
import { EVOLUTIONS, getEvolution, nextEvolution } from "./evolution.js";

function companionCards(state,kind){const d=kind==='ifrit'?state.disciple:state.secondDisciple;const auto=companionAutoStats(d,selectedCompanion(state,kind).profile);return `<div class="auto-potential"><b>Tiềm năng tự cộng: ${(d.level-1)*5} điểm</b><small>STR +${auto.STR} · AGI +${auto.AGI} · VIT +${auto.VIT} · INT +${auto.INT} · SPI +${auto.SPI}</small></div><div class="companion-xp"><img src="assets/painted/party-companion-xp.jpg" alt="XP"><span>Lv.${d.level} · XP ${d.exp||0}/${companionXpForNext(d.level)}</span><progress max="${companionXpForNext(d.level)}" value="${d.exp||0}"></progress></div><div class="party-skills">${companionSkillCatalog(state,kind).map(s=>{const unlocked=d.level>=s.level,asset=s.id==='transform'?kind+'-transform':s.id==='clones'?'zegion-clones':s.id;const dmg=Math.round(companionPower(state,kind)*s.mult*({fireball:1.65,icelance:1.15,lightning:1.85}[s.id]||1));return `<button class="party-skill ${unlocked?'':'locked'}" data-party-kind="${kind}" data-party-skill="${s.id}" ${unlocked?'':'disabled'}><img src="assets/painted/party-${asset}.jpg" alt=""><b>${s.name}</b><small>Lv.${s.level} · ${unlocked?'Đã mở':'Khóa'}</small><small>${s.id==='transform'?'Biến hình 10s':s.id==='clones'?'2 bản sao · 5,5s':s.id==='mist'?'Làm chậm 4s':'Sát thương ~'+dmg+(s.id==='icelance'?' / mũi':'')}</small><small>Hồi ${skillCooldown(state,kind,s.id,s.cd).toFixed(1)}s · Luyện Lv.${masteryRecord(state,kind,s.id).level}/9 (${masteryRecord(state,kind,s.id).exp} XP)</small></button>`;}).join('')}</div>`;}

const DISCIPLE_MODES = [
  { id: "attack", label: " Tự Đánh" },
  { id: "defend", label: " Bảo Vệ" },
  { id: "follow", label: " Đi Theo" },
  { id: "rest", label: " Nghỉ Ngơi" }
];

const portraitCache=new Map();
function characterPortrait(level,academy,race='dragon'){
 const key=getEvolution(level).id+academy+race;if(portraitCache.has(key))return portraitCache.get(key);
 const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d'),g=c.createLinearGradient(0,0,128,128);g.addColorStop(0,'#31536d');g.addColorStop(1,'#17253c');c.fillStyle=g;c.fillRect(0,0,128,128);if(drawPaintedPortrait(c,race)){const data=cv.toDataURL();portraitCache.set(key,data);return data;}c.translate(64,232);c.scale(4.4,4.4);drawPixelFighter(c,0,0,{level,academy,hat:'witch',animState:'idle',animTime:0});const data=cv.toDataURL();portraitCache.set(key,data);return data;
}

export class UIManager {
  constructor(callbacks) {
    this.cb = callbacks;
    this.previewLevel = 1;
    this.previewRace='dragon';
    this.activeModal = null;
    this.selectedSeed = "huyet_nguyet";
    this.breedSelection = [];
  }

  initTitleScreen(onStartGame, savedState, onLoadSaved) {
    const loadBtn = document.getElementById("btn-continue-game");
    if (savedState && loadBtn) {
      this.savedPreview = savedState;
      this.previewLevel = savedState.level;
      document.getElementById("screen-title").classList.add("has-character");
      document.getElementById("saved-character").classList.remove("hidden");
      setHudText("saved-name",savedState.playerName);
      setHudText("saved-detail",`Cấp ${savedState.level} · ${heroRace(savedState).name} · ${ACADEMIES[savedState.academy]?.name || "Pháp sư"} · ${getProvince(savedState.provinceId).name}`);
      document.querySelector(".preview-caption").textContent = "Nhân vật đã lưu của bạn";
      document.querySelector(".subtitle").textContent = "Hành trình của bạn đang chờ.";
      loadBtn.classList.remove("hidden");
      loadBtn.onclick = onLoadSaved;
    }

    document.querySelectorAll('[data-preview-level]').forEach(btn => {
      btn.onclick = () => {
        this.previewLevel = Number(btn.dataset.previewLevel);
        document.querySelectorAll('[data-preview-level]').forEach(b => b.classList.toggle('active', b === btn));
      };
    });
    const raceChoices=document.getElementById('hero-race-choices');
    raceChoices.innerHTML=Object.values(HERO_RACES).map(r=>`<button type="button" data-hero-race="${r.id}" aria-pressed="${r.id==='dragon'}" class="race-choice ${r.id==='dragon'?'active':''}"><img src="assets/painted/${r.portrait}" alt=""><span>${r.name}</span></button>`).join('');
    raceChoices.querySelectorAll('[data-hero-race]').forEach(b=>b.onclick=()=>{this.previewRace=b.dataset.heroRace;raceChoices.querySelectorAll('button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});setHudText('hero-race-description',heroRace(this.previewRace).description);});
    const previewName=()=>{const text=this.savedPreview?.playerName||document.getElementById('inp-char-name').value.trim()||heroRace(this.previewRace).name;document.querySelector('.preview-caption').textContent=text;};
    document.getElementById('inp-char-name').addEventListener('input',previewName);raceChoices.addEventListener('click',previewName);previewName();
    const recovery=sessionStorage.getItem('vex_registration_recovery');if(recovery){const notice=document.createElement('aside');notice.className='registration-receipt';const message=document.createElement('p');message.textContent='Đăng ký thành công. Lưu mã khôi phục của bạn: '+recovery;const close=document.createElement('button');close.type='button';close.textContent='Đã lưu mã';close.onclick=()=>{sessionStorage.removeItem('vex_registration_recovery');notice.remove();};notice.append(message,close);document.querySelector('.config-pane').prepend(notice);}
    const startBtn = document.getElementById("btn-start-game");
    startBtn.onclick = () => {
      const input=document.getElementById('inp-char-name'),name=input.value.trim();
      if(!this.savedPreview&&!name){input.reportValidity();input.focus();return;}
      if (this.savedPreview) return onLoadSaved();
      const server = "Thăng Long";
      const academy=({dragon:'hoa',slime:'thuy',demon:'loi'})[this.previewRace]||'hoa';
      const hat = document.querySelector(".hat-btn.active")?.dataset.hat || "witch";
      onStartGame({ name, server, academy, hat,heroRace:this.previewRace });
    };

    document.querySelectorAll(".acad-card").forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll(".acad-card").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      };
    });

    document.querySelectorAll(".hat-btn").forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll(".hat-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      };
    });
  }

  refreshCharacterArt(){portraitCache.clear();const p=document.getElementById("hud-portrait");if(p)p.dataset.key="";}

  renderPreview(timeSec) {
    const cv = document.getElementById("preview-mage-canvas");
    if (!cv || cv.offsetParent === null) return;
    const ctx = cv.getContext("2d");
    if (cv.width !== 480) { cv.width = 480; cv.height = 440; }
    const academy = this.savedPreview?.academy || document.querySelector(".acad-card.active")?.dataset.acad || "hoa";
    const hat = this.savedPreview?.hat || document.querySelector(".hat-btn.active")?.dataset.hat || "witch";
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.save();
    ctx.translate(240, 365);
    ctx.scale(5.5, 5.5);
    ctx.fillStyle = "#8ce7da22";
    ctx.beginPath(); ctx.ellipse(0, 0, 21, 5, 0, 0, Math.PI * 2); ctx.fill();
    drawPixelFighter(ctx, 0, 0, { race:heroRace(this.savedPreview||this.previewRace).id,level: this.previewLevel, academy, hat, animState: "idle", animTime: timeSec });
    ctx.restore();
  }

  updateHud(state, world, player, combat) {
    if(this.activeModal==='farm'&&this.farmTab==='tree'){const b=document.querySelector('#tree-harvest'),t=state.farm.devilTree;if(b&&t){const wait=Math.max(0,Math.ceil((t.readyAt-Date.now())/1000));b.disabled=wait>0;const fruits=document.querySelector('#tree-fruit-preview');if(fruits)fruits.hidden=wait>0;const image=document.querySelector('#tree-stage-image'),src='assets/painted/devil-tree-'+(wait?'':'ripe-')+'lv'+t.level+'.png';if(image&&image.getAttribute('src')!==src)image.src=src;b.textContent=wait?'Đang mọc · '+wait+'s':'Thu hoạch';}}
    const d = state.derived;
    const active=player.animTimer>0&&['cast','attack'].includes(player.animState),clip=SKILL_CLIPS[player.skillId];
    document.getElementById('hud-overlay').dataset.acting=String(active);
    let castBar=document.getElementById('cast-status');if(!castBar){castBar=document.createElement('div');castBar.id='cast-status';castBar.innerHTML='<i></i>';document.querySelector('.player-box').append(castBar);}
    castBar.hidden=!active;castBar.firstElementChild.style.width=`${Math.min(100,(player.actionTime||0)/(player.actionDuration||.32)*100)}%`;
    castBar.title=!active?'':clip&&(player.actionTime||0)<clip.release/d.castSpeedMul?'Đang tụ lực':'Đang thu thế';

    const portrait=document.getElementById('hud-portrait'),portraitKey=getEvolution(state.level).id+state.academy+heroRace(state).id;
    if(portrait && portrait.dataset.key!==portraitKey){portrait.src=characterPortrait(state.level,state.academy,heroRace(state).id);portrait.dataset.key=portraitKey;}
    const vitals=document.getElementById('companion-vitals');if(vitals){const d=this.companionSlot==='zegion'?state.secondDisciple:state.disciple;vitals.textContent='HP '+Math.ceil(d.hp??d.maxHp??50)+'/'+Math.ceil(d.maxHp??50)+' · MP '+Math.ceil(d.mp??d.maxMp??50)+'/'+Math.ceil(d.maxMp??50)+(d.deadUntil>Date.now()?' · Hồi sinh '+Math.ceil((d.deadUntil-Date.now())/1000)+'s':'');}
    const journey=document.getElementById('hud-journey');
    if(journey){const q=currentQuest(state),key=q?q.id+':'+q.progress:'complete';if(journey.dataset.quest!==key){journey.dataset.quest=key;journey.replaceChildren();const text=document.createElement('div');text.textContent=q?`${q.name}: ${q.progress}/${q.goal}`:'Đã hoàn thành nhiệm vụ khởi đầu';journey.append(text);if(q){journey.title=q.hint+` Thưởng ${q.gold} vàng, ${q.xp} XP.`;if(q.ready&&state.acceptedQuestId===q.id){const button=document.createElement('button');button.className='btn-xs';button.textContent='Nhận thưởng';button.onclick=()=>{const reward=claimQuest(state);if(reward){grantExp(state,reward.xp);addLog(state,`Hoàn thành ${reward.name}: +${reward.gold} vàng, +${reward.xp} XP.`);saveState(state);}};journey.append(button);}else{const hint=document.createElement('small');hint.textContent=state.acceptedQuestId===q.id?q.hint:'Gặp Trưởng làng để nhận nhiệm vụ này.';journey.append(hint);}}}}
    const evolutionText = document.getElementById('hud-evolution');
    if (evolutionText) {
      const form = getEvolution(state.level), next = nextEvolution(state.level);
      evolutionText.textContent = active ? `${clip&&(player.actionTime||0)<clip.release/d.castSpeedMul?'Đang tụ lực':'Đang thu thế'} · ${player.skillId==='awaken'?heroRace(state).awakening:heroSkill(SKILLS.find(s=>s.id===player.skillId),state.heroRace)?.name||'Đánh thường'}` : `${form.name}  -  ${next ? `Thăng bậc Lv.${next.level}` : 'Bậc ma pháp tối cao'}`;
    }
    if(evolutionText&&state.awakenedTimer>0&&!active)evolutionText.textContent=`${heroRace(state).awakening} · ${Math.ceil(state.awakenedTimer)}s${heroRace(state).id==='dragon'?' · Công/Phép/Thủ ×2':''}`;
    if(evolutionText&&active&&combat.queuedSkill)evolutionText.textContent+=` · Tiếp: ${heroSkill(SKILLS.find(s=>s.id===combat.queuedSkill.skillId),state.heroRace)?.name||''}`;
    const needExp = expForNextLevel(state.level);

    setHudText("hud-name",state.playerName);
    setHudText("hud-level",`Lv.${state.level}`);
    setHudText("hud-hp-text",`${Math.floor(state.hp).toLocaleString()} / ${Math.ceil(d.maxHp).toLocaleString()}`);
    setHudText("hud-mp-text",`${Math.floor(state.mp).toLocaleString()} / ${Math.ceil(d.maxMp).toLocaleString()}`);
    document.getElementById('hud-exp-text').title='Pet/trang bị cộng thêm EXP; cuộn EXP +25% trong 15 phút. Cấp càng cao cần càng nhiều EXP.';
    setHudText("hud-exp-text",`EXP ${Math.floor((state.exp / needExp) * 100)}%`);

    document.getElementById("hud-hp-fill").style.width = `${Math.min(100, (state.hp / d.maxHp) * 100)}%`;
    document.getElementById("hud-mp-fill").style.width = `${Math.min(100, (state.mp / d.maxMp) * 100)}%`;
    document.getElementById("hud-exp-fill").style.width = `${Math.min(100, (state.exp / needExp) * 100)}%`;

    setHudText("hud-gold",state.gold.toLocaleString("vi-VN"));
    setHudText("hud-diamonds",state.diamonds.toLocaleString("vi-VN"));

    const prov = world.province;
    const reg = world.region;
    setHudText("hud-map-title",`${prov.name}`);
    setHudText("hud-map-sub",`${reg.name}  -  ${prov.landmark}`);

    const modeObj = DISCIPLE_MODES.find(m => m.id === state.disciple.mode) || DISCIPLE_MODES[0];
    setHudText("btn-disciple-mode",state.disciple.unlocked?modeObj.label:"Chưa có đệ tử");
    document.getElementById("btn-disciple-mode").disabled=!state.disciple.unlocked;

    const rageButton=document.getElementById('btn-disciple-rage');if(rageButton){const d=state.disciple,isIfrit=selectedCompanion(state,'ifrit').id==='ifrit',label=isIfrit?'Ifrit':selectedCompanion(state,'ifrit').name;rageButton.disabled=!d.unlocked||d.rageTimer>0||d.rageCooldown>0;rageButton.textContent=!d.unlocked?"Săn boss nhận đệ tử":d.rageTimer>0?`${label}${isIfrit?' nam':''} · ${Math.ceil(d.rageTimer)}s`:d.rageCooldown>0?`Cuồng nộ · ${Math.ceil(d.rageCooldown)}s`:`${label}${isIfrit?' nữ':''} · Cuồng nộ`;}
    const skillHud=document.getElementById('hud-overlay'),race=heroRace(state);if(skillHud){skillHud.dataset.heroRace=race.id;if(skillHud.dataset.skillIconRace!==race.id){installSkillArtwork();skillHud.dataset.skillIconRace=race.id;}}
    const dragonButton=document.getElementById('skill-btn-awaken');if(dragonButton)dragonButton.dataset.race=race.id;

    const pet = getActivePet(state);
    setHudText("hud-pet-badge",pet ? ` ${pet.name} Lv.${pet.level}/9 [${pet.tier}]` : " Chưa có Pet");

    const fusionBtn = document.getElementById("btn-soul-fusion");
    fusionBtn.disabled=!state.disciple.unlocked;
    if (state.disciple.fusionTimer > 0) {
      fusionBtn.textContent = ` Hợp Thể (${Math.ceil(state.disciple.fusionTimer)}s)`;
      fusionBtn.classList.add("active");
    } else if (state.disciple.fusionCooldown > 0) {
      fusionBtn.textContent = `Hợp Thể (${Math.ceil(state.disciple.fusionCooldown)}s)`;
      fusionBtn.classList.remove("active");
    } else {
      fusionBtn.textContent = " Hợp Thể Linh Hồn";
      fusionBtn.classList.remove("active");
    }

    // Stat points notification
    const statBadge = document.getElementById("badge-stat-pts");
    if (statBadge) {
      statBadge.textContent = state.statPoints > 0 ? state.statPoints : "";
      statBadge.style.display = state.statPoints > 0 ? "inline-flex" : "none";
    }

    // Skill cooldowns
    SKILLS.forEach(base => {
      const sk=heroSkill(base,state.heroRace);
      const btn = document.getElementById(`skill-btn-${sk.id}`);
      if (!btn) return;
      const unlock=heroSkillLevel(sk.id),locked=!heroSkillUnlocked(state,sk.id);btn.disabled=locked;btn.classList.toggle('level-locked',locked);btn.classList.toggle('aura-active',sk.id==='lightning'&&(combat.raceAuras||[]).some(a=>a.actor===player));btn.setAttribute('aria-pressed',String(sk.id==='lightning'&&(combat.raceAuras||[]).some(a=>a.actor===player)));btn.dataset.unlockLevel=String(unlock);btn.dataset.skillNumber=String(SKILLS.findIndex(s=>s.id===sk.id)+1);const label=btn.querySelector('small');if(label&&label.textContent!==((sk.id==='basic'?'Đánh':sk.name)+(sk.id==='lightning'&&(combat.raceAuras||[]).some(a=>a.actor===player)?' · Bật':'')))label.textContent=(sk.id==='basic'?'Đánh':sk.name)+(sk.id==='lightning'&&(combat.raceAuras||[]).some(a=>a.actor===player)?' · Bật':'');
      let lock=btn.querySelector('.sk-lock');if(!lock){lock=document.createElement('span');lock.className='sk-lock';btn.append(lock);}lock.hidden=!locked;if(lock.textContent!=='Lv.'+unlock)lock.textContent='Lv.'+unlock;
      btn.setAttribute('aria-label',sk.name+(locked?' · Mở ở Lv.'+unlock:''));btn.dataset.skillName=sk.name;const mastery=masteryRecord(state,'hero',sk.id);btn.title=`${sk.name} · ${locked?"Khóa · Mở ở":"Đã mở từ"} Lv.${unlock} · ${sk.mp} MP · Hồi ${skillCooldown(state,'hero',sk.id,sk.cd).toFixed(1)}s · ${sk.desc} · Luyện Lv.${mastery.level}/9 · ${mastery.exp}/${mastery.level===9?'MAX':skillXpForNext(mastery.level)} XP`;
      const cd = combat.cooldowns[sk.id] || 0;
      const cdEl = btn.querySelector(".sk-cd");
      if (cd > 0.05) {
        if(cdEl.textContent!==cd.toFixed(1))cdEl.textContent=cd.toFixed(1);
        cdEl.style.display = "flex";
      } else {
        cdEl.style.display = "none";
      }
      btn.classList.toggle("no-mp", state.mp < sk.mp);
    });

    const announcement=document.getElementById('vex-world-announcement'),message=state.vexWorld?.messages?.[0];if(announcement&&message&&announcement.textContent!==message.text)announcement.textContent=message.text;
    this.drawRadar(state, world, player);

    // Log box
    const logEl = document.getElementById("hud-log-line");
    if(logEl&&state.logs[0]&&logEl.textContent!==state.logs[0])logEl.textContent=state.logs[0];
    updateSkillLoadoutHUD82(state);
  }

  drawRadar(state, world, player) {
    const cv=document.getElementById('radar-canvas');if(!cv)return;
    if(cv.width!==414||cv.height!==80){cv.width=414;cv.height=80;}
    const c=cv.getContext('2d'),W=414,H=80;c.clearRect(0,0,W,H);c.save();c.beginPath();c.roundRect(0,0,W,H,24);c.clip();
    this.radarPaintings??={};const scene=VIETNAM_SCENES[world.province.id]||'hanoi';let painting=this.radarPaintings[scene];if(!painting){painting=new Image();painting.src='assets/painted/vietnam-'+scene+'.jpg';this.radarPaintings[scene]=painting;}c.fillStyle='#102d36';c.fillRect(0,0,W,H);if(painting.complete&&painting.naturalWidth){this.radarThumbnails??={};let thumb=this.radarThumbnails[scene];if(!thumb){thumb=document.createElement('canvas');thumb.width=W;thumb.height=H;const cropH=painting.naturalWidth*H/W;thumb.getContext('2d').drawImage(painting,0,(painting.naturalHeight-cropH)/2,painting.naturalWidth,cropH,0,0,W,H);this.radarThumbnails[scene]=thumb;}c.globalAlpha=1;c.drawImage(thumb,0,0);c.globalAlpha=1;}
    const sx=x=>16+x/1920*(W-32),sy=y=>8+y/270*(H-16);
    c.strokeStyle='#a8bf91';c.lineWidth=3;c.beginPath();c.moveTo(20,sy(GROUND_Y));c.lineTo(200,sy(GROUND_Y));c.stroke();
    c.strokeStyle='#7caa97';c.lineWidth=2;for(const p of PLATFORMS){c.beginPath();c.moveTo(sx(p.x),sy(p.y));c.lineTo(sx(p.x+p.w),sy(p.y));c.stroke();}
    for(const [x,color]of [[52,'#91c5bf'],[1860,'#bb99e8']]){c.shadowColor=color;c.shadowBlur=6;c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.ellipse(sx(x),sy(220),4,6,0,0,Math.PI*2);c.stroke();}c.shadowBlur=0;
    for(const e of world.enemies){c.fillStyle=e.isBoss?'#e1a993':'#ce8c89';c.beginPath();c.arc(sx(e.x),sy(e.y),e.isBoss?3:2,0,Math.PI*2);c.fill();}
    const px=sx(player.x),py=sy(player.y);c.fillStyle='#eed79c';c.shadowColor='#e9d68e';c.shadowBlur=8;c.beginPath();c.moveTo(px,py-5);c.lineTo(px+3,py);c.lineTo(px,py+4);c.lineTo(px-3,py);c.closePath();c.fill();c.shadowBlur=0;
    c.restore();
  }

  cycleDiscipleMode(state) {
    const idx = DISCIPLE_MODES.findIndex(m => m.id === state.disciple.mode);
    const next = DISCIPLE_MODES[(idx + 1) % DISCIPLE_MODES.length];
    state.disciple.mode = next.id;
    addLog(state, ` Đệ tử chuyển sang chế độ: ${next.label}`);
  }

  openModal(name, state, world) {
    if(name==='farm'&&!world.province.isFarm){window.dispatchEvent(new CustomEvent('travel-farm'));return;}
    if(name==='inventory')name='equipment';if(name==='community')name='mail';
    this.activeModal = name;
    document.querySelector('.hud-right-col')?.classList.remove('menu-open');
    document.getElementById('btn-menu-tray')?.setAttribute('aria-expanded','false');
    const modal = document.getElementById("game-modal");
    modal.dataset.view = name;
    modal.classList.remove("hidden");
    this.renderModal(state, world);
  }

  closeModal() {
    this.activeModal = null;
    document.getElementById("game-modal").classList.add("hidden");
  }

  renderModal(state, world) {
    if (!this.activeModal) return;
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    bodyEl.classList.toggle('character69-equipment',this.activeModal==='equipment');

    if(this.activeModal==='skills'){titleEl.textContent='Kỹ năng & phím tắt';renderSkillLoadout82(bodyEl,state,SKILLS.map(k=>heroSkill(k,state.heroRace)),()=>saveState(state));}
    else if (this.activeModal === "stats") {
      titleEl.textContent = ` Nhân Vật & Tiềm Năng`;

    const needExp = expForNextLevel(state.level);
      const d = state.derived;
      const statDefs = [
        { k: "STR", name: "Sức Mạnh (STR)", desc: "Tăng sát thương đấm tay & cận chiến" },
        { k: "AGI", name: "Nhanh Nhẹn (AGI)", desc: "Tăng Tốc độ di chuyển, thi triển, Né & Chí Mạng" },
        { k: "VIT", name: "Thể Lực (VIT)", desc: "Tăng HP tối đa & Phòng thủ chống chịu" },
        { k: "INT", name: "Trí Tuệ (INT)", desc: "Tăng MP tối đa & Sát thương phép thuật" },
        { k: "SPI", name: "Tinh Thần (SPI)", desc: "Tăng hồi HP/MP & buff Pet / Đệ tử" }
      ];
      bodyEl.innerHTML = `
        <p class="auto-potential">Mỗi cấp nhận 3 tiềm năng; mỗi điểm tăng 1% phần chỉ số tương ứng. Mỗi nhánh tối đa 99 điểm. Chỉ số nền tăng theo tỉ lệ riêng của tộc.</p><div class="stat-summary-grid">
          <div class="info-pill">Cấp độ: <b>Lv.${state.level}</b></div>
          <div class="info-pill">Điểm Tiềm Năng: <b class="gold-txt">${state.statPoints}</b></div>
          <div class="info-pill">EXP: <b>${state.exp.toLocaleString()} / ${needExp.toLocaleString()}</b></div>
          <div class="info-pill">Công Phép: <b class="cyan-txt">${d.spellAtk}</b> | Công Vật Lý: <b>${d.physAtk}</b></div>
          <div class="info-pill">Thủ: <b>${d.def}</b> | Chí Mạng: <b>${(d.critRate * 100).toFixed(2)}%</b></div>
          <div class="info-pill">Mỗi cấp: <b>Tăng chỉ số theo % của tộc · +3 tiềm năng</b></div>
        </div>
        <div class="evolution-roadmap">${EVOLUTIONS.map(e => `<div class="evolution-step ${state.level >= e.level ? 'unlocked' : ''}"><b>Lv.${e.level}  -  ${e.name}</b><small>${e.description}</small></div>`).join('')}</div>
        <div class="stat-rows">
          ${statDefs.map(sd => {
            const val = state.stats[sd.k];
            const pct = Math.min(100, (val / STAT_CAP) * 100);
            return `
              <div class="stat-row">
                <div class="stat-meta">
                  <b>${sd.name}</b> <span class="cap-badge">${d[sd.k==='INT'?'intel':sd.k.toLowerCase()]} tổng · rèn ${val}/${STAT_CAP}</span>
                  <small>${sd.desc}</small>
                  <div class="cap-bar"><div class="cap-fill" style="width:${pct}%"></div></div>
                </div>
                <div class="stat-actions">
                  <button class="btn-sm" data-stat="${sd.k}" data-amt="1">+1</button>
                  <button class="btn-sm" data-stat="${sd.k}" data-amt="5">+5</button>
                </div>
              </div>`;
          }).join("")}
        </div>
      `;
      bodyEl.querySelectorAll("[data-stat]").forEach(btn => {
        btn.onclick = () => {
          const res = allocateStat(state, btn.dataset.stat, Number(btn.dataset.amt));
          if (!res.ok) addLog(state, res.msg);
          saveState(state);
          this.renderModal(state, world);
        };
      });
    }

    else if(this.activeModal==='farm'&&state.provinceId!=='trangtrai'){titleEl.textContent='Trang Trại';bodyEl.innerHTML='<p>Rương đồ, cây quỷ và pet giữ vườn nằm ở map Trang Trại.</p><button class="btn-sm primary" id="travel-farm">Đến Trang Trại</button>';bodyEl.querySelector('#travel-farm').onclick=()=>{this.cb.travelToProvince('trangtrai',false);this.closeModal();};}
    else if(this.activeModal==='farm'&&['chest','tree','pasture'].includes(this.farmTab)){titleEl.textContent='Trang Trại';renderFarmPanel(this,bodyEl,state,world);farmNav(this,bodyEl,state,world);}
    else if(this.activeModal==='farm'&&this.farmTab&&this.farmTab!=='crops'){titleEl.textContent='Trang Trại · Chăm sóc linh thú';renderNursery(this,bodyEl,state,world);}
    else if (this.activeModal === "farm") {
      tickFarm(state);
      const nowSec = Math.floor(Date.now() / 1000);
      titleEl.textContent = "Trang Trại · Trồng linh thảo";
      bodyEl.innerHTML = `
        <div class="farm-header-bar">
          <div>
            <span> Hạt giống:</span>
            ${Object.values(HERBS).map(h => `
              <button class="btn-chip ${this.selectedSeed === h.id ? "active" : ""}" data-pick-seed="${h.id}">
                <img class="material86-seed-icon" src="assets/painted/${herbArtwork86(h.id,true)}" alt="">${h.name} (${state.inventory.seeds[h.id] || 0})
              </button>
            `).join("")}
          </div>
          <div class="farm-anti-cheat">
            <span> Bắt trộm: <b>${state.farm.thiefCatches}</b> (+${state.farm.finesCollected.toLocaleString()} Vàng)</span>
            <button class="btn-sm warn" id="btn-test-thief"> Mô Phỏng Kẻ Trộm</button>
            <button class="btn-sm ${state.farm.guardPetEnabled ? "ok" : ""}" id="btn-toggle-pet-guard">
              ${state.farm.guardPetEnabled ? " Pet Giữ Vườn: BẬT" : " Pet Giữ Vườn: TẮT"}
            </button>
          </div>
        </div>
        <div class="farm-grid">
          ${state.farm.plots.map(p => {
            const herb = p.herbId ? HERBS[p.herbId] : null;
            const remain = herb && p.step >= 2 && p.step < 6 ? Math.max(0, herb.growSec - (nowSec - p.plantedAt)) : 0;
            const sigOk = verifyPlotSig(p);
            let btnLabel = "Xới Đất Phép";
            if (p.step === 1) btnLabel = `Gieo ${HERBS[this.selectedSeed].name}`;
            else if (p.step === 2) btnLabel = "Tưới Nước & Bón Phân";
            else if (p.step === 3) btnLabel = `Đang Lớn (${remain}s)`;
            else if (p.step === 4) btnLabel = " Bắt Sâu / Trừ Tà!";
            else if (p.step === 5) btnLabel = `Chờ Chín (${remain}s)`;
            else if (p.step === 6) btnLabel = " Thu Hoạch Ngay!";
            else if (p.step === 7) btnLabel = " Dọn Cây Héo";

            return `
              <div class="farm-card step-${p.step}">
                <div class="farm-card-top">
                  <b>Ô #${p.id + 1}</b>
                  <span class="sig-pill ${sigOk ? "ok" : "bad"}">${sigOk ? "Unix Sig OK" : "Tamper!"}</span>
                </div>
                <div class="farm-step-name">${FARM_STEP_NAMES[p.step]}</div>
                <div class="farm-herb-info">${herb ? herb.name : "Chưa có linh thảo"}</div>
                <div class="farm-trap-line">
                  Bảo vệ: ${p.trapType === "linh_cau_bua" ? " Linh Cẩu" : p.trapType === "bua_cam" ? " Bẫy Bùa Cạm" : "Trống"}
                </div>
                <div class="farm-card-actions">
                  <button class="btn-sm primary" data-farm-act="${p.id}">${btnLabel}</button>
                  <button class="btn-sm" data-farm-trap="${p.id}" data-trap="bua_cam" title="Đặt Bẫy Bùa Cạm (${state.inventory.traps.bua_cam || 0})"> (${state.inventory.traps.bua_cam || 0})</button>
                  <button class="btn-sm" data-farm-trap="${p.id}" data-trap="linh_cau_bua" title="Đặt Linh Cẩu (${state.inventory.traps.linh_cau_bua || 0})"> (${state.inventory.traps.linh_cau_bua || 0})</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="herb-stash">
          <b>Kho Linh Thảo Đã Thu Hoạch:</b>
          ${Object.values(HERBS).map(h => `
            <span>${h.name}: <b>${state.inventory.herbs[h.id] || 0}</b>
              <button class="btn-xs" data-sell-herb="${h.id}">Bán (+${h.sellGold}V)</button>
            </span>
          `).join(" | ")}
        </div>
      `;

      farmNav(this,bodyEl,state,world);
      bodyEl.querySelectorAll("[data-pick-seed]").forEach(b => {
        b.onclick = () => { this.selectedSeed = b.dataset.pickSeed; this.renderModal(state, world); };
      });
      bodyEl.querySelectorAll("[data-farm-act]").forEach(b => {
        b.onclick = () => {
          const res = interactFarmPlot(state, Number(b.dataset.farmAct), "step", this.selectedSeed);
          addLog(state, res.msg);
          saveState(state);
          this.renderModal(state, world);
        };
      });
      bodyEl.querySelectorAll("[data-farm-trap]").forEach(b => {
        b.onclick = () => {
          const res = interactFarmPlot(state, Number(b.dataset.farmTrap), "setTrap", b.dataset.trap);
          addLog(state, res.msg);
          saveState(state);
          this.renderModal(state, world);
        };
      });
      bodyEl.querySelectorAll("[data-sell-herb]").forEach(b => {
        b.onclick = () => {
          const id = b.dataset.sellHerb;
          if ((state.inventory.herbs[id] || 0) > 0) {
            state.inventory.herbs[id] -= 1;
            state.gold += HERBS[id].sellGold;
            addLog(state, ` Bán 1 ${HERBS[id].name} thu +${HERBS[id].sellGold} Vàng.`);
            saveState(state);
            this.renderModal(state, world);
          }
        };
      });
      document.getElementById("btn-test-thief").onclick = () => {
        simulateFarmThiefRaid(state);
        saveState(state);
        this.renderModal(state, world);
      };
      document.getElementById("btn-toggle-pet-guard").onclick = () => {
        state.farm.guardPetEnabled = !state.farm.guardPetEnabled;
        saveState(state);
        this.renderModal(state, world);
      };
    }

    else if (this.activeModal === "map") {
      titleEl.textContent = "Thế Giới · 35 map (34 tỉnh + Trang Trại)";
      const curProv = world.province;
      bodyEl.innerHTML = `
        <button class="btn-sm primary" id="map-open-farm">Trang Trại Linh Thảo · Map thứ 35</button><div class="map-legend">
          <span class="leg green"> Xanh: Đã lưu tọa độ & đủ cấp (Bấm dịch chuyển ngay)</span>
          <span class="leg yellow"> Vàng: Đủ cấp nhưng chưa chạm Cột Đá (Đi từ tỉnh lân cận tới)</span>
          <span class="leg gray"> Xám: Chưa đủ cấp độ yêu cầu</span>
        </div>
        <div class="map-layout">
          <div class="vn-map-board">
            ${renderProvinceMap(PROVINCES, state, curProv, getWaypointStatus)}
          </div>
          <div class="region-list">
            ${REGIONS.map(r => `
              <div class="reg-block">
                <div class="reg-title" style="color:${r.color}">${r.name} <small>(${r.levelRange})</small></div>
                <div class="reg-provs">
                  ${PROVINCES.filter(p => p.regionId === r.id).map(p => {
                    const st = getWaypointStatus(state, p);
                    const isNeighbor = curProv.neighbors.includes(p.id);
                    const canWalk = st === "yellow" && isNeighbor;
                    const label = st === "green" ? "Dịch chuyển" : canWalk ? "Đi bộ sang" : `Lv.${p.minLevel}`;
                    return `
                      <button class="prov-row ${st} ${p.id === curProv.id ? "current" : ""}" data-prov="${p.id}">
                        <span>${PROVINCES.indexOf(p)+1}. ${p.name}</span>
                        <small>${label}</small>
                      </button>`;
                  }).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;

      bodyEl.querySelector('#map-open-farm').onclick=()=>{this.closeModal();window.dispatchEvent(new CustomEvent('travel-farm'));};
      bodyEl.querySelectorAll("[data-prov]").forEach(btn => {
        btn.onclick = () => {
          const target = getProvince(btn.dataset.prov);
          const st = getWaypointStatus(state, target);
          const isNeighbor = curProv.neighbors.includes(target.id);
          if (st === "green") {
            this.cb.travelToProvince(target.id, true);
            this.closeModal();
          } else if (st === "yellow" && isNeighbor) {
            this.cb.travelToProvince(target.id, false);
            this.closeModal();
          } else if (st === "yellow") {
            addLog(state, ` ${target.name} chưa chạm Cột Đá Linh Mạch! Hãy di chuyển qua các tỉnh lân cận (${target.neighbors.map(n => getProvince(n).name).join(", ")}) để tới mở khóa.`);
          } else {
            addLog(state, ` Cần đạt Lv.${target.minLevel} để vào ${target.name}.`);
          }
        };
      });
    }

    else if (this.activeModal === "pets") {
      titleEl.textContent = " Linh Thú · F → E → D → C → B → A → S → SS → SSR";
      this.breedSelection=this.breedSelection.filter(uid=>state.pets.some(p=>p.uid===uid)&&!state.farm?.pasturePetUids?.includes(uid));
      const selectedTier=state.pets.find(p=>p.uid===this.breedSelection[0])?.tier||'F',required=FUSION_COUNTS[selectedTier],fusionInfo=fusionChance(this.breedSelection.map(uid=>state.pets.find(p=>p.uid===uid)));
      bodyEl.innerHTML = `
        <div class="breed-box">
          <div>
            <b> Dung hợp pet cùng hạng:</b>
            <p class="muted">F/E/D: 2 · C/B: 3 · A: 4 · S: 5 · SS: 6 · SSR: 8. Tỉ lệ nền: A 50% · S 45% · SS 40% · SSR 35%. Đủ bộ cùng hệ +10 điểm % (A 60%, S 55%). Trộn hệ: mỗi pet bổ sung cùng hệ con đầu +1 điểm %, khác hệ +0,1 điểm %. Thành công lên hạng kế tiếp, kết quả Lv.1; SSR tăng chỉ số. Thất bại giữ 1 pet gốc cùng cấp/chỉ số, tiêu hao số còn lại.</p>
          </div>
          <div class="breed-actions">
            <span>Đã chọn: <b>${this.breedSelection.length}/${required}</b> Pet ${selectedTier} · Thành công ${this.breedSelection.length===required?(fusionInfo.chance*100).toFixed(1):"—"}%</span>
            <button class="btn-sm primary" id="btn-breed-pet" ${this.breedSelection.length === required ? "" : "disabled"}> Dung hợp</button>

          </div>
        </div>
        <p>Pet rơi khi hạ quái: ${PET_TIERS.map(t=>t+" "+(petDropRates(state)[t]*100).toFixed(["S","SS","SSR"].includes(t)?4:2)+"%").join(" · ")} · May mắn ${Number(state.luck)||0}%. Chưa có pet thì hãy ra map chiến đấu.</p><div class="pet-grid">
          ${state.pets.map(p => {
            ensurePet(p);
            const isActive = p.uid === state.activePetUid;
            const isSel = this.breedSelection.includes(p.uid);
            return `
              <div class="pet-card tier-${p.tier} ${isActive ? "active" : ""}">
                <div class="pet-head">
                  <img src="assets/painted/pet-portrait-${p.id}.png" width="64" height="64" alt=""><b>${p.name}</b>
                  <span class="tier-badge ${p.tier}">${p.tier}</span>
                </div>
                <small>Hệ ${ELEMENT_NAMES[petElement(p)]||petElement(p)}</small><small>${p.desc}</small><p>Lv.${p.level}/9 · XP ${p.exp}/${p.level===9?'MAX':petXpForNext(p.level)} · Nhặt đồ ${petPickupRadius(p)}m</p><small>Thưởng đã nhận: ${p.bonusRolls.map(r=>`${r.stat} +${Math.round(r.value*100)}%`).join(', ')||'Lên cấp để nhận thưởng ngẫu nhiên'}</small>
                <div class="pet-btns">
                  <button class="btn-xs primary" data-equip-pet="${p.uid}">${isActive ? "Đang Xuất Chiến" : "Xuất Chiến"}</button>
                  ${true ? `<button class="btn-xs ${isSel ? "warn" : ""}" data-sel-breed="${p.uid}" ${state.farm?.pasturePetUids?.includes(p.uid)?"disabled":""}>${isSel ? "Bỏ Chọn" : "Chọn dung hợp"}</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      this.petView=this.petView||'list';
      bodyEl.insertAdjacentHTML('afterbegin',`<nav class="pet-view-tabs"><button class="btn-sm ${this.petView==='list'?'primary':''}" data-pet-view="list">Danh sách pet</button><button class="btn-sm ${this.petView==='fusion'?'primary':''}" data-pet-view="fusion">Dung hợp</button></nav>`);
      if(this.petView==='list'){bodyEl.querySelector('.breed-box')?.remove();bodyEl.querySelectorAll('[data-sel-breed]').forEach(b=>b.remove());}else bodyEl.querySelectorAll('[data-equip-pet]').forEach(b=>b.remove());
      bodyEl.querySelectorAll('[data-pet-view]').forEach(b=>b.onclick=()=>{this.petView=b.dataset.petView;this.renderModal(state,world);});
      bodyEl.querySelectorAll("[data-equip-pet]").forEach(b => {
        b.onclick = () => {
          if(state.farm?.pasturePetUids?.includes(b.dataset.equipPet))return addLog(state,'Đưa pet về túi từ nông trại trước khi xuất chiến.');state.activePetUid = b.dataset.equipPet;
          recalcVitality(state, false);
          saveState(state);
          this.renderModal(state, world);
        };
      });
      bodyEl.querySelectorAll("[data-sel-breed]").forEach(b => {
        b.onclick = () => {
          const uid = b.dataset.selBreed;
          if (this.breedSelection.includes(uid)) {
            this.breedSelection = this.breedSelection.filter(x => x !== uid);
          } else if (this.breedSelection.length===0 || pTierMatches(state,this.breedSelection,uid) && this.breedSelection.length < required) {
            this.breedSelection.push(uid);
          }
          this.renderModal(state, world);
        };
      });
      const actions=bodyEl.querySelector('.breed-actions');if(actions){actions.insertAdjacentHTML('beforeend','<button class="btn-sm" id="quick-pet-select62">Chọn nhanh pet</button><button class="btn-sm" id="quick-pet-fuse62">Dung hợp nhanh 1 lượt</button>');bodyEl.querySelector('#quick-pet-select62').onclick=()=>{this.breedSelection=quickPetRecipe(state);this.renderModal(state,world);};bodyEl.querySelector('#quick-pet-fuse62').onclick=()=>{const result=quickFusePets(state);addLog(state,result.message);this.breedSelection=[];recalcVitality(state,false);saveState(state);this.renderModal(state,world);};}
      const fusionButton=document.getElementById("btn-breed-pet");if(fusionButton)fusionButton.onclick=()=>{const result=fusePets(state,this.breedSelection);addLog(state,result.message);if(result.ok){this.breedSelection=[];recalcVitality(state,false);saveState(state);this.renderModal(state,world);}};
    }

    else if (this.activeModal === "market") {
      titleEl.textContent = " Chợ Phù Thủy (Chợ Tự Do  -  Thuế 5% Vàng / 2% Kim Cương)";
      const allListings = [...state.market.myListings, ...state.market.listings];
      bodyEl.innerHTML = `
        <div class="market-tax-banner">
          <span> Thuế giao dịch Vàng: <b>5%</b></span>
          <span> Thuế giao dịch Kim Cương: <b>2%</b></span>
          <span> Đã thu thuế chống lạm phát: <b>${state.market.totalTaxPaidGold.toLocaleString()} Vàng</b>  -  <b>${state.market.totalTaxPaidDiamond} KC</b></span>
        </div>
        <div class="market-sell-bar">
          <b>Bày bán sạp hàng của bạn:</b>
          <select id="mkt-sell-item">
            <option value="stone_5">5 Đá Cường Hóa (Gợi ý 3.200 Vàng)</option>
            <option value="herb_hy">1 Linh Thảo Huyết Nguyệt (Gợi ý 1.250 Vàng)</option>
            <option value="herb_nt">1 Nấm Tím Cổ Ngữ (Gợi ý 2.100 Vàng)</option>
            <option value="herb_hb">1 Hoa Băng Tinh Thể (Gợi ý 6 Kim Cương)</option>
          </select>
          <input id="mkt-sell-price" type="number" value="3200" min="1" style="width:90px">
          <select id="mkt-sell-curr">
            <option value="gold">Vàng (Thuế 5%)</option>
            <option value="diamond">Kim Cương (Thuế 2%)</option>
          </select>
          <button class="btn-sm primary" id="btn-list-market"> Đăng Bán</button>
        </div>
        <div class="market-list">
          ${allListings.map(item => {
            const tax = Math.max(1, Math.ceil(item.price * MARKET_TAX[item.currency]));
            const currIcon = item.currency === "gold" ? " Vàng" : " KC";
            return `
              <div class="mkt-row">
                <div>
                  <b>${item.name}</b> <small class="muted">(${item.seller})</small>
                  <div class="muted">${item.desc}</div>
                </div>
                <div class="mkt-price">
                  <span>${item.price.toLocaleString()} ${currIcon}</span>
                  <small class="muted">Thuế ${item.currency === "gold" ? "5%" : "2%"}: ${tax}</small>
                </div>
                <div>
                  ${item.isPlayer
                    ? `<button class="btn-xs warn" data-mkt-simulate-buy="${item.uid}">Khách Mua Ngay</button>`
                    : `<button class="btn-xs primary" data-mkt-buy="${item.uid}">Mua</button>`
                  }
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      document.getElementById("btn-list-market").onclick = () => {
        const key = document.getElementById("mkt-sell-item").value;
        const price = Math.max(1, Math.floor(Number(document.getElementById("mkt-sell-price").value) || 100));
        const curr = document.getElementById("mkt-sell-curr").value;

        let name = "", type = "", amount = 1, herbId = null;
        if (key === "stone_5") {
          if (state.inventory.stones < 5) return addLog(state, "Không đủ 5 Đá Cường Hóa!");
          state.inventory.stones -= 5;
          name = "5 Đá Cường Hóa Linh Thạch"; type = "stone"; amount = 5;
        } else {
          const map = { herb_hy: "huyet_nguyet", herb_nt: "nam_tim", herb_hb: "hoa_bang" };
          herbId = map[key];
          if ((state.inventory.herbs[herbId] || 0) < 1) return addLog(state, `Không đủ ${HERBS[herbId].name}!`);
          state.inventory.herbs[herbId] -= 1;
          name = HERBS[herbId].name; type = "herb";
        }
        state.market.myListings.push({
          uid: "my_" + Date.now(),
          seller: state.playerName,
          isPlayer: true,
          name, type, amount, herbId, price, currency: curr,
          desc: "Hàng ký gửi Chợ Tự Do Làng Phù Thủy."
        });
        addLog(state, ` Đã bày bán ${name} với giá ${price} ${curr === "gold" ? "Vàng" : "Kim Cương"}.`);
        saveState(state);
        this.renderModal(state, world);
      };

      bodyEl.querySelectorAll("[data-mkt-simulate-buy]").forEach(b => {
        b.onclick = () => {
          const item = state.market.myListings.find(x => x.uid === b.dataset.mktSimulateBuy);
          if (!item) return;
          const taxRate = MARKET_TAX[item.currency];
          const tax = Math.max(1, Math.floor(item.price * taxRate));
          const net = Math.max(1, item.price - tax);
          if (item.currency === "gold") {
            state.gold += net;
            state.market.totalTaxPaidGold += tax;
          } else {
            state.diamonds += net;
            state.market.totalTaxPaidDiamond += tax;
          }
          state.market.myListings = state.market.myListings.filter(x => x.uid !== item.uid);
          addLog(state, ` Bán thành công ${item.name}! Thu về ${net} (đã trừ thuế ${tax}).`);
          saveState(state);
          this.renderModal(state, world);
        };
      });

      bodyEl.querySelectorAll("[data-mkt-buy]").forEach(b => {
        b.onclick = () => {
          const item = state.market.listings.find(x => x.uid === b.dataset.mktBuy);
          if (!item) return;
          if (item.currency === "gold" && state.gold < item.price) return addLog(state, "Không đủ Vàng!");
          if (item.currency === "diamond" && state.diamonds < item.price) return addLog(state, "Không đủ Kim Cương!");

          const tax = Math.max(1, Math.floor(item.price * MARKET_TAX[item.currency]));
          if (item.currency === "gold") {
            state.gold -= item.price;
            state.market.totalTaxPaidGold += tax;
          } else {
            state.diamonds -= item.price;
            state.market.totalTaxPaidDiamond += tax;
          }

          if (item.type === "stone") state.inventory.stones += item.amount;
          else if (item.type === "seed") state.inventory.seeds[item.seedId] = (state.inventory.seeds[item.seedId] || 0) + item.amount;
          else if (item.type === "petEgg") {
            const poolA = PETS_CATALOG.filter(p => p.tier === "A");
            const pick = poolA[Math.floor(Math.random() * poolA.length)];
            state.pets.push({ uid: "p_" + Date.now(), ...pick, level: 1 });
          } else if (item.type === "jewel") {
            const idx = state.inventory.jewels.findIndex(v => !v);
            if (idx >= 0) state.inventory.jewels[idx] = true;
          }

          addLog(state, ` Mua thành công ${item.name}! (Thuế thị trường: ${tax} ${item.currency === "gold" ? "Vàng" : "KC"})`);
          saveState(state);
          this.renderModal(state, world);
        };
      });
    }

    else if(this.activeModal==='forge'){titleEl.textContent='Lò rèn · Trang bị trắng–đỏ · Tối đa +9';renderEquipmentForge(this,bodyEl,state,world);}

    else if (this.activeModal === "jewels") {
      titleEl.textContent = " 7 Viên Ngọc Linh Việt & Triệu Hồi Cổ Long";
      const allReady = state.inventory.jewels.every(Boolean);
      bodyEl.innerHTML = `
        <p class="muted">Săn Boss Yêu Tướng tại các tỉnh trọng điểm (Hà Nội, Quảng Ninh, Cao Bằng, Hà Tĩnh, Gia Lai, Tây Ninh, Cần Thơ) để thu thập đủ 7 Viên Ngọc Linh!</p>
        <div class="jewel-grid">
          ${DRAGON_JEWELS.map((j, i) => `
            <div class="jewel-slot ${state.inventory.jewels[i] ? "owned" : ""}">
              <span class="j-orb">${state.inventory.jewels[i] ? "" : ""}</span>
              <small>${j}</small>
            </div>
          `).join("")}
        </div>
        <div class="wish-box">
          <b>Điều Ước Cổ Long Thần Thoại ${allReady ? "(Sẵn sàng triệu hồi!)" : "(Chưa đủ 7 viên)"}</b>
          <div class="wish-btns">
            <button class="btn-sm primary" data-wish="gold" ${allReady ? "" : "disabled"}> 100.000 Vàng</button>
            <button class="btn-sm primary" data-wish="stones" ${allReady ? "" : "disabled"}> 25 Đá Cường Hóa</button>
            <button class="btn-sm primary" data-wish="pet" ${allReady ? "" : "disabled"}> Pet Cổ Long SSR</button>
            <button class="btn-sm primary" data-wish="diamonds" ${allReady ? "" : "disabled"}> 60 Kim Cương</button>
          </div>
        </div>
      `;
      bodyEl.querySelectorAll("[data-wish]").forEach(b => {
        b.onclick = () => {
          if (!state.inventory.jewels.every(Boolean)) return;
          state.inventory.jewels = [false, false, false, false, false, false, false];
          const w = b.dataset.wish;
          if (w === "gold") state.gold += 100000;
          else if (w === "stones") state.inventory.stones += 25;
          else if (w === "diamonds") state.diamonds += 60;
          else if (w === "pet") {
            const coLong = PETS_CATALOG.find(p => p.id === "co_long");
            state.pets.push({ uid: "p_ssr_" + Date.now(), ...coLong, level: 1 });
          }
          addLog(state, " Cổ Long Thần Thoại đã ban điều ước!");
          saveState(state);
          this.renderModal(state, world);
        };
      });
    }

    else if(this.activeModal==='vexWorld'){
      titleEl.textContent='Thế Giới · Vex & Super Vex';const w=state.vexWorld;
      bodyEl.innerHTML=`<div class="vex-world-summary"><b>${state.vexShared?'Lịch thế giới chung · máy chủ thử nghiệm':'Lịch thử trên thiết bị này'}</b><p>Hạ Vex trước, sau đó hạ Super Vex cùng số thứ tự để nhận đệ tử đi theo. Đã có đệ tử đó: nhận 1 vé đổi đệ tử. Hồi sau ${(w?.respawnMs||VEX_RULES.respawnMs)/60000} phút tại map ngẫu nhiên.</p><button id="vex-open-map" class="btn-sm">Mở bản đồ tìm đường</button></div><div class="vex-boss-list">${(w?.encounters||[]).map(e=>{const p=getProvince(e.mapId),remaining=Math.max(0,Math.ceil((e.readyAt-Date.now())/1000)),name=COMPANION_CATALOG[e.companionId].name;return `<article class="vex-boss-row"><img src="assets/painted/${e.stage==='super'?'super-vex':'vex'}-portrait.png" alt="" class="vex-boss-thumbnail"><div><b>${vexName(e)}</b><p>${p.name} · ${e.stage==='cooldown'?'Hồi '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0'):e.stage==='super'?'Dạng Super đang hoạt động':'Dạng thường đang hoạt động'}</p><small>Đệ tử đi cùng: ${name}</small></div></article>`;}).join('')}</div><h4>Thông báo thế giới</h4><div class="vex-message-log">${(w?.messages||[]).slice(0,30).map(m=>`<p><b>${m.author}:</b> ${m.text}</p>`).join('')}</div>`;
      bodyEl.querySelector('#vex-open-map').onclick=()=>this.openModal('map',state,world);
    }

    else if(this.activeModal==='inventory'){titleEl.textContent='Hành trang';bodyEl.innerHTML='';appendHeroBag(this,bodyEl,state,world);}
    else if(this.activeModal==='equipment'){
      titleEl.textContent='Nhân vật & Hành trang';const d=state.derived;
      bodyEl.innerHTML=`<div class="equipment-layout"><div class="equipment-surface"><canvas id="equipment-hero" width="240" height="300"></canvas>${EQUIP_SLOTS.map((slot,i)=>`<div class="equipment-slot item-${i}"><img src="assets/painted/equip-${slot.id}.png" alt=""><b style="color:${GEAR_COLORS[state.wornGear?.[slot.id]?.rarity||0]}!important" title="${state.wornGear?.[slot.id]?gearName(state.wornGear[slot.id]):slot.name}">${state.wornGear?.[slot.id]?gearName(state.wornGear[slot.id]):slot.name}</b><small>${state.wornGear?.[slot.id]?'Cường hóa +'+state.wornGear[slot.id].enhance:'Nền +'+(state.equip[slot.id]||0)}</small></div>`).join('')}</div><div class="equipment-details"><h3>${state.playerName} · Lv.${state.level}</h3><p>HP ${Math.ceil(d.maxHp).toLocaleString()} · MP ${Math.ceil(d.maxMp).toLocaleString()}</p><p>Công ${Math.round(d.physAtk)} · Phép ${Math.round(d.spellAtk)} · Thủ ${Math.round(d.def)}</p><p>Chí mạng ${(d.critRate*100).toFixed(2)}%</p><p>Chỉ số nền tăng theo % của tộc; mỗi cấp +3 tiềm năng. Điểm tiềm năng cộng tay còn ${state.statPoints}.</p><button class="btn-sm primary" id="equipment-forge">Cường hóa trang bị</button><button class="btn-sm" id="equipment-stats">Tiềm năng nhân vật</button></div></div>`;
      const cv=bodyEl.querySelector('#equipment-hero'),c=cv.getContext('2d');c.translate(120,280);c.scale(3.3,3.3);drawPixelFighter(c,0,0,{race:heroRace(state).id,level:state.level,academy:state.academy,animState:'idle',animTime:0});
      appendHeroBag(this,bodyEl,state,world);
      bodyEl.querySelector('#equipment-forge').onclick=()=>this.openModal('forge',state,world);bodyEl.querySelector('#equipment-stats').onclick=()=>this.openModal('stats',state,world);
    }

    else if(this.activeModal==='shop'){titleEl.textContent='Cửa hàng vật phẩm';renderItemShop(this,bodyEl,state,world);}
    else if(['mail','rank','attendance','titles'].includes(this.activeModal)){titleEl.textContent=({mail:'Hòm thư',rank:'Bảng xếp hạng',attendance:'Điểm danh',titles:'Nhân vật · Danh hiệu'})[this.activeModal];renderCommunity(this,bodyEl,state,world);}
    else if(this.activeModal==='residence'){
      titleEl.textContent='Trưởng làng · Nhiệm vụ & hồi sinh';const saved=respawnPoint(state);
      bodyEl.innerHTML=`<section class="companion-empty"><h3>${world.province.name}</h3><p>Điểm hồi sinh hiện tại: <b>${getProvince(saved.provinceId).name}</b></p><p>Lưu tại đây để khi chết trở về bên NPC, hồi đầy HP và MP. Chỉ bốn map chính được đặt làm điểm hồi sinh.</p><button class="btn-sm primary" id="save-residence">Lưu tọa độ tại ${world.province.name}</button></section>`;
      const q=currentQuest(state);if(q){const box=document.createElement('section');box.className='farm-extension';const text=document.createElement('p');text.textContent=q.name+' · '+q.hint+' · '+q.progress+'/'+q.goal+' · Thưởng '+q.gold+' vàng, '+q.xp+' XP, 2 bình HP và 2 bình MP';box.append(text);const b=document.createElement('button');b.className='btn-sm primary';b.textContent=state.acceptedQuestId===q.id?(q.ready?'Hoàn thành nhiệm vụ':'Đang thực hiện'):'Nhận nhiệm vụ';b.disabled=state.acceptedQuestId===q.id&&!q.ready;b.onclick=()=>{if(state.acceptedQuestId!==q.id)acceptQuest(state);else{const reward=claimQuest(state);if(reward)grantExp(state,reward.xp);}saveState(state);this.renderModal(state,world);};box.append(b);bodyEl.append(box);}
      bodyEl.querySelector('#save-residence').onclick=()=>{if(saveRespawnPoint(state,world.province.id)){addLog(state,'Đã lưu điểm hồi sinh tại '+world.province.name);saveState(state);this.renderModal(state,world);}};
    }
    else if(this.activeModal==='disciple'){titleEl.textContent='Đệ Tử · Hồ sơ cá nhân';renderCompanionPanel(this,bodyEl,state,world,companionCards,DISCIPLE_MODES);}
    else if (["discipleShop"].includes(this.activeModal)) {
      ensureZegion(state);ensureCollection(state);
      titleEl.textContent=this.activeModal==='discipleShop'?'Shop Đệ Tử':'Quản Lý Đệ Tử';
      bodyEl.innerHTML = `
        <section class="pet-card"><h3>Tiệm vé đệ tử</h3><p>Săn Vex → Super Vex để nhận đệ tử. Đổi đội giữ nguyên cấp và XP. Vé kỹ năng: +30 điểm luyện, tối đa Lv.9.</p>${Object.entries(TICKET_PRICES).map(([id,cost])=>`<button class="btn-sm" data-ticket="${id}"><img src="assets/painted/${({recruit:'item-disciple-ticket',exchange:'ui-reset',skill:'loot-xp',exchangeSkill:'ui-reset'})[id]}.png" width="36" height="36" alt="">${({recruit:'Vé nhận đệ tử',exchange:'Vé đổi đệ tử',skill:'Vé luyện kỹ năng',exchangeSkill:'Vé đổi kỹ năng'})[id]} · ${cost} vàng (${state.companionTickets?.[id]||0})</button>`).join('')}<button class="btn-sm" id="hunt-recruit-boss">Tìm Vex → Super Vex · Nhận đệ tử</button><p>${Object.values(state.companionRoster).filter(r=>r.owned).map(r=>`<span>${r.name} Lv.${r.level} <button class="btn-xs" data-roster="${r.id}" data-slot="ifrit">Đổi vào ô 1</button><button class="btn-xs" data-roster="${r.id}" data-slot="zegion">Đổi vào ô 2</button></span>`).join(' · ')}</p><div>${['ifrit','zegion'].map(kind=>`<label>${kind==='ifrit'?'Đệ tử 1':'Đệ tử 2'}<select id="train-${kind}">${companionSkillCatalog(state,kind).map(sk=>`<option value="${sk.id}">${sk.name}</option>`).join('')}</select><button class="btn-xs" data-train="${kind}">Dùng vé luyện</button><select id="swap-${kind}"><option value="fireball">Chưởng lửa</option><option value="icelance">Băng tiễn</option><option value="lightning">Chưởng sấm</option></select><button class="btn-xs" data-swap-skill="${kind}">Đổi chưởng (Lv.6)</button></label>`).join('')}</div></section>
        <div class="disciple-panel"><section class="zegion-panel"><img class="zegion-portrait" src="assets/painted/${['lumier','azur'].includes(selectedCompanion(state,'zegion').skin)?'companions/'+selectedCompanion(state,'zegion').skin+'/runtime/idle.png':'zegion-01.png'}" alt="${selectedCompanion(state,'zegion').name}"><h4>Đệ tử 2 · ${state.secondDisciple.name} · Lv.${state.secondDisciple.level}</h4><p>Tự đánh tìm quái toàn map. Đi theo hỗ trợ chưởng tầm xa. Kỹ năng và XP riêng cho từng đệ tử.</p>${companionCards(state,'zegion')}<div class="mode-row">${DISCIPLE_MODES.map(m=>`<button class="btn-sm ${state.secondDisciple.mode===m.id?'primary':''}" data-zmode="${m.id}">${m.label}</button>`).join('')}</div></section><h4>Đệ tử 1 · ${state.disciple.name}</h4>${companionCards(state,'ifrit')}<p>Hình thái: <b>${selectedCompanion(state,'ifrit').id==='ifrit'?(discipleForm(state)==='rage'?'Ifrit nam · Cuồng nộ':'Ifrit nữ · Bình thường'):selectedCompanion(state,'ifrit').name}</b>. Cuồng nộ 12 giây, hồi 45 giây; kích hoạt bằng nút Cuồng nộ hoặc khi sư phụ thức tỉnh/gặp nguy hiểm. Tăng sát thương và tốc độ đánh.</p>
          <p>Đệ tử <b>${state.disciple.name}</b> (Lv.${state.disciple.level}) tự động nhặt Vàng, Đá Cường Hóa, Ngọc Linh rơi trên đất và tự bơm máu/MP cho sư phụ!</p>
          <div class="mode-row">
            ${DISCIPLE_MODES.map(m => `
              <button class="btn-sm ${state.disciple.mode === m.id ? "primary" : ""}" data-dmode="${m.id}">${m.label}</button>
            `).join("")}
          </div>
          <div class="disciple-toggles">
            <label><input type="checkbox" id="chk-auto-loot" ${state.disciple.autoLoot ? "checked" : ""}> Tự động nhặt đồ rơi trên đất</label>
            <label>Ngưỡng bơm bình HP (%): <input type="number" id="inp-heal-hp" value="${state.disciple.autoHealHpPct}" min="10" max="90" style="width:60px"> (Còn ${state.inventory.potionsHp} bình)</label>
            <label>Ngưỡng bơm bình MP (%): <input type="number" id="inp-heal-mp" value="${state.disciple.autoHealMpPct}" min="10" max="90" style="width:60px"> (Còn ${state.inventory.potionsMp} bình)</label>
          </div>
          <div class="potion-buy">
            <button class="btn-sm" id="btn-buy-pots"> Mua 5 Bình HP + 5 Bình MP (800 Vàng)</button>
          </div>
        </div>
      `;
      if(this.activeModal==='discipleShop'){bodyEl.querySelector('.disciple-panel').remove();
      bodyEl.querySelectorAll('[data-ticket]').forEach(b=>b.onclick=()=>{if(!buyTicket(state,b.dataset.ticket))addLog(state,'Không đủ vàng mua vé.');saveState(state);this.renderModal(state,world);});

      bodyEl.querySelector('#hunt-recruit-boss').onclick=()=>window.dispatchEvent(new CustomEvent('hunt-recruit-boss'));
      bodyEl.querySelectorAll('[data-roster]').forEach(b=>b.onclick=()=>{if(!useExchangeTicket(state,b.dataset.roster,b.dataset.slot))addLog(state,'Cần vé đổi; không thể xếp cùng một đệ tử vào cả hai ô.');else window.dispatchEvent(new CustomEvent('party-changed'));saveState(state);this.renderModal(state,world);});
      bodyEl.querySelectorAll('[data-swap-skill]').forEach(b=>b.onclick=()=>{const kind=b.dataset.swapSkill;if(!exchangeRangedSkill(state,kind,bodyEl.querySelector('#swap-'+kind).value))addLog(state,'Cần Lv.5, vé đổi kỹ năng và chọn chưởng khác.');saveState(state);this.renderModal(state,world);});
      bodyEl.querySelectorAll('[data-train]').forEach(b=>b.onclick=()=>{const kind=b.dataset.train;if(!useSkillTicket(state,kind,bodyEl.querySelector('#train-'+kind).value))addLog(state,'Cần vé luyện, đủ cấp mở kỹ năng và chưa đạt Lv.9.');saveState(state);this.renderModal(state,world);});
      }else{bodyEl.querySelector('.pet-card').remove();bodyEl.insertAdjacentHTML('afterbegin',`<div class="companion-portraits"><div><canvas id="party-first-preview" width="128" height="160"></canvas><b>${state.disciple.name} · Lv.${state.disciple.level}</b></div><div><canvas id="party-second-preview" width="128" height="160"></canvas><b>${state.secondDisciple.name} · Lv.${state.secondDisciple.level}</b></div></div>`);for(const [id,key]of [['party-first-preview','ifrit'],['party-second-preview','zegion']]){const c=bodyEl.querySelector('#'+id).getContext('2d');c.translate(64,150);c.scale(2,2);drawPixelFighter(c,0,0,{skin:selectedCompanion(state,key).skin,level:(key==='ifrit'?state.disciple:state.secondDisciple).level,disciple:true,animState:'idle',animTime:0});}
      bodyEl.querySelectorAll("[data-dmode]").forEach(b => {
        b.onclick = () => { state.disciple.mode = b.dataset.dmode; saveState(state); this.renderModal(state, world); };
      });
      bodyEl.querySelectorAll('[data-party-skill]').forEach(b=>b.onclick=()=>window.dispatchEvent(new CustomEvent('companion-skill',{detail:{kind:b.dataset.partyKind,id:b.dataset.partySkill}})));
      bodyEl.querySelectorAll('[data-zmode]').forEach(b=>{b.onclick=()=>{state.secondDisciple.mode=b.dataset.zmode;saveState(state);this.renderModal(state,world);};});
      document.getElementById("chk-auto-loot").onchange = (e) => { state.disciple.autoLoot = e.target.checked; saveState(state); };
      document.getElementById("inp-heal-hp").onchange = (e) => { state.disciple.autoHealHpPct = Math.max(10, Math.min(90, Number(e.target.value) || 45)); saveState(state); };
      document.getElementById("inp-heal-mp").onchange = (e) => { state.disciple.autoHealMpPct = Math.max(10, Math.min(90, Number(e.target.value) || 35)); saveState(state); };
      document.getElementById("btn-buy-pots").onclick = () => {
        if (state.gold < 800) return addLog(state, "Không đủ 800 Vàng!");
        state.gold -= 800;
        state.inventory.potionsHp += 5;
        state.inventory.potionsMp += 5;
        saveState(state);
        this.renderModal(state, world);
      };
      }
      const nav=document.createElement('button');nav.className='btn-sm';nav.textContent=this.activeModal==='disciple'?'Mở Shop Đệ Tử':'Quản Lý Đệ Tử';nav.onclick=()=>this.openModal(this.activeModal==='disciple'?'discipleShop':'disciple',state,world);bodyEl.prepend(nav);
    }
    if(['equipment','stats','titles'].includes(this.activeModal)){const nav=document.createElement('nav');nav.className='character69-nav';nav.innerHTML=[['equipment','Nhân vật & Hành trang'],['stats','Tiềm năng'],['titles','Danh hiệu']].map(([id,name])=>`<button class="btn-sm ${this.activeModal===id?'primary':''}" data-character-tab="${id}">${name}</button>`).join('');bodyEl.prepend(nav);nav.querySelectorAll('button').forEach(b=>b.onclick=()=>this.openModal(b.dataset.characterTab,state,world));}

  }
}

function pTierMatches(state,selected,uid){return state.pets.find(p=>p.uid===selected[0])?.tier===state.pets.find(p=>p.uid===uid)?.tier;}
