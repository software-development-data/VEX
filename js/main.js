import{questAutoPlan105}from'./questAuto105.js';
import{installFeatureDock103}from'./featureDock103.js';
import{mitigatedDamage102}from'./progressionBalance102.js';
import{showNpc102,installNpc102,closeNpc102}from'./npcInteraction102.js';
let npcInteraction102=null;
import{installHudAssetMetrics101}from'./hudAssetMetrics101.js';
import{installGroupedMenu98}from'./panelLayout98.js';
import{tickAutoRecovery95}from'./autoRecovery95.js';
import{gameOption90,supportReady90}from'./gameSettings90.js';
import{questRoute89}from'./questNavigation89.js';
import{installTeleportStone88,teleportStoneX88,teleportDestination88}from'./teleport88.js';
let teleportStone88=null;
import {installDevilTreeInteraction83} from './treeInteraction83.js';
let treeInteraction83=null;
import {skillForKey82,ensureSkillLoadout82} from './skillLoadout82.js';
import {blinkInFx,hitSparkFx} from './paintedEffectTypes.js';
import {skillCooldown} from './skillMastery.js';
import {installCombatUtilities} from './itemActions.js';
import {bossEligible} from './bossEligibility.js';
import {acceptQuest} from './quests.js';
import {tickGardener} from './gardener.js';
import {refreshCommunity} from './community.js';
import {recoverParty,hurtCompanion} from './recovery.js';
import {currentQuest,claimQuest} from './quests.js';
import {heroSkillUnlocked} from './heroSkillUnlocks.js';
import {accountReady,requireAccount} from './accountUI.js';
import {MOUNTS_LOCKED,suspendRiding} from './mountAvailability.js';
import {heroRace} from './heroRaces.js';
import {activeMountBonuses} from './mountProgression.js';
import {respawnPoint} from './respawn.js';
import {edgeDestination,crossedMapExit} from './mapTraversal.js';
import {syncVexMap,awardVexCompanion} from './vexWorld.js';
import {villagersFor} from './villageNPCs.js';
import {spawnRecruitBoss} from './recruitment.js';
import {magnetLoot,grantPetXP} from './petProgression.js';
import {updateAbilityCompanion,castActorAbility,actorKit} from './actorAbilities.js';
import {ensureZegion,createZegionActor,resetZegion,updateZegion} from './zegion.js';
import {updateMountedFlight,consumeFlightMP,canLift} from './mountedFlight.js';
import {ensureTransformations,tickTransformations,tickHeroAwakening,activateDiscipleRage,discipleForm,heroForm} from './transformations.js';
import {loadPaintedEnvironment,installPaintedUI} from './paintedEnvironment.js';
import {loadPaintedAssets,paintedRaceReady95} from './paintedSprites.js';
import { installIcons } from "./icons.js";
// Vòng Lặp Chính - Làng Phù Thủy PixelFX (Lối Chơi 2D Platformer Bay Lượn Chuẩn Ngọc Rồng Online)

import { createInitialState, loadState, saveState, clearSavedState, grantExp, recalcVitality, addLog, getActivePet } from "./state.js";
import { WorldManager, WORLD_W, GROUND_Y, GRAVITY, PLATFORMS, MONOLITH_X, MONOLITH_Y, LEFT_PORTAL_X, LEFT_PORTAL_Y, PORTAL_X, PORTAL_Y, FARM_PLOT_POSITIONS } from "./world.js";
import { CombatManager, SKILLS } from "./combat.js";
import { PixelRenderer } from "./renderer.js";
import { UIManager } from "./ui.js";
import { tickFarm } from "./farming.js";
import { MOUNTS } from "./data/items.js";
import { getProvince } from "./data/provinces.js";



let state = null;
const world = new WorldManager();
const combat = new CombatManager();
let renderer = null;
let ui = null;

const player = {
  x: 165,
  y: GROUND_Y,
  vx: 0,
  vy: 0,
  isGrounded: true,
  isFlying: false,
  dropThroughTimer: 0,
  flip: false,
  animState: "idle",
  animTime: 0,
  animTimer: 0,
  invulnTimer: 0,
  hitFlash: 0,
  ghosts: []
};

const disciple = {
  x: 132,
  y: GROUND_Y,
  flip: false,
  animState: "idle",
  animTime: 0,
  attackCd: 0
};

const zegion=createZegionActor();
const keys = {};
const joy = { active: false, dx: 0, dy: 0 };
let autoFight = false;
let timeSec = 0;
let lastFrameMs = performance.now();
let farmTickAcc = 0;
let saveAcc = 0;
let petAtkAcc = 0;
let runningGame = false;

function cancelNavigation90(){
  state.questNavigation=null;
  for(const key of Object.keys(keys))keys[key]=false;
  joy.active=false;joy.dx=joy.dy=0;
  const base=document.getElementById('joystick-base'),thumb=document.getElementById('joystick-thumb');
  base?.classList.remove('moving');if(thumb)thumb.style.transform='translate(0px, 0px)';
}
let vexPolling=false,vexClockAcc=0;
function applyVexReward(outcome){state.vexAwarded??=[];if(!outcome?.completed||state.vexAwarded.includes(outcome.id))return;const result=awardVexCompanion(state,outcome.companionId);state.vexAwarded.push(outcome.id);state.lastRecruitResult=result;addLog(state,result.duplicate?'Đã có '+result.name+': nhận 1 vé đổi đệ tử.':'Đã hạ Super Vex và nhận '+result.name+'!');saveState(state);}
async function pullVexWorld(){if(!runningGame||vexPolling||location.hostname.endsWith('github.io'))return;vexPolling=true;try{for(const e of world.enemies.filter(e=>e.encounterId&&e.engaged&&Date.now()-(e.lastCombatAt||0)<10000))await fetch('api/world/vex/touch',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:e.encounterId,stage:e.vexStage})});const r=await fetch('api/world/vex');if(r.ok){const data=await r.json();if(data.shared){state.vexShared=true;state.vexWorld=data.world;for(const reward of data.rewards||[])applyVexReward(reward);syncVexMap(state,world);}else state.vexShared=false;}}catch{}finally{vexPolling=false;}}

async function startGameWithState(loadedState) {
  if(!await requireAccount())return;
  state = suspendRiding(ensureZegion(ensureTransformations(loadedState)));state.autoFightMode=0;state.questAutoId105=null;state.questAutoKind105=null;autoFight=false;cancelNavigation90();grantExp(state,0);
  if(!heroSkillUnlocked(state,'awaken')){state.awakenedTimer=0;state.heroTransformFlash=0;}
  player.pendingRespawn=state.hp<=0;player.race=heroRace(state).id;player.raceForm=heroForm(state);
  combat.pendingMelee = [];
  combat.pendingCasts = [];
  combat.castBeams = [];
  combat.queuedSkill = null;
  combat.meteorStrikes = [];
  combat.fxList = [];
  combat.clones=[];combat.raceAuras=[];
  player.actionToken=(player.actionToken||0)+1;player.actionTime=0;player.animTimer=0;player.skillId=null;
  recalcVitality(state, false);
  state.vexShared=false;state.vexPending=[];
  world.loadProvince(state.provinceId || "hanoi");
  syncVexMap(state,world);saveState(state);
  player.x = 165;
  player.y = GROUND_Y;
  player.vy = 0;
  player.isGrounded = true;
  player.isFlying = false;player.flightExhausted=false;player.flightNeedsRelease=false;player.flightArtActive=false;player.flightArtTime=0;player.flightLandingTimer=0;
  disciple.x = 132;
  disciple.y = GROUND_Y;disciple.vy=0;disciple.isGrounded=true;disciple.isFlying=false;
  disciple.cooldowns={};disciple.clones=[];disciple.formTimer=0;disciple.pendingAbility=null;
  resetZegion(zegion,player);

  document.getElementById("screen-title").classList.add("hidden");
  document.getElementById("screen-game").classList.remove("hidden");
  runningGame = true;installCombatUtilities(state,world,player,ui);treeInteraction83=installDevilTreeInteraction83(state,world,ui,renderer);teleportStone88=installTeleportStone88(state,world,ui,renderer);refreshCommunity(state);
  combat.spawnFx(blinkInFx, player.x, player.y, {});
}

function travelToProvince(provinceId, viaPortal, entrySide=1) {
  state.lastAttacker=null;
  const prov = getProvince(provinceId);
  const blocked=player.pendingRespawn?'':state.level<prov.minLevel?`Cần Lv.${prov.minLevel} để vào ${prov.name}.`:viaPortal?(teleportDestination88(state,provinceId)?'':'Điểm đến không hợp lệ.'):'';if(blocked){if(!state.travelHintAt||Date.now()-state.travelHintAt>3000){addLog(state,blocked);state.travelHintAt=Date.now();}return false;}
  state.provinceId = prov.id;
  state.revivedUsedInMap = false;
  syncVexMap(state,world);
  world.loadProvince(prov.id);
  syncVexMap(state,world);
  player.x = viaPortal ? teleportStoneX88(prov) : entrySide<0 ? WORLD_W-110 : 110;
  player.y = viaPortal ? MONOLITH_Y : GROUND_Y;
  player.vy = 0;player.vx=0;player.isGrounded=true;
  player.isFlying = false;player.flightExhausted=false;player.flightNeedsRelease=false;player.flightArtActive=false;player.flightArtTime=0;player.flightLandingTimer=0;
  disciple.x = player.x - 28;
  disciple.y = player.y;disciple.vy=0;disciple.isGrounded=player.isGrounded;disciple.isFlying=false;
  disciple.clones=[];disciple.pendingAbility=null;disciple.formTimer=0;
  resetZegion(zegion,player);
  combat.pendingMelee = [];
  combat.pendingCasts = [];
  combat.castBeams = [];
  combat.queuedSkill = null;
  combat.meteorStrikes = [];
  combat.fxList = [];
  player.actionToken=(player.actionToken||0)+1;player.actionTime=0;player.animTimer=0;player.skillId=null;
  combat.projectiles = [];
  combat.blackHoles = [];
  combat.clones = [];combat.raceAuras=[];
  combat.spawnFx(blinkInFx, player.x, player.y, {});
  addLog(state, `${viaPortal ? " Dịch chuyển tới" : " Đã đặt chân tới"} ${prov.name}! ${!state.visitedProvinces.includes(prov.id) ? "Bấm đá dịch chuyển để chọn và lưu map." : ""}`);
  if(!state.visitedProvinces.includes(prov.id))state.visitedProvinces.push(prov.id);state.mapArrival88={name:prov.name,until:Date.now()+2400};
  saveState(state);return true;
}

function tryInteract() {
  if(Math.hypot(player.x-teleportStoneX88(world.province),player.y-MONOLITH_Y)<48){ui.selectedMap88=world.province.id;ui.openModal('map',state,world);return;}

  if(world.province.isFarm){const spot=[[530,'chest',40],[700,'pasture',80],[1000,'tree',65],[1300,'mounts',100]].find(([x,,r])=>Math.abs(player.x-x)<r);if(spot){if(spot[1]==='tree'){treeInteraction83?.activate();return;}ui.farmTab=spot[1];ui.openModal('farm',state,world);return;}}
  const npc=villagersFor(world).find(n=>Math.hypot(n.x-player.x,n.y-player.y)<22);if(npc){showNpc102(ui,state,world,npc);return;}
  // 3. Gần Vườn Linh Thảo -> Mở giao diện Vườn 8 Bước
  const nearFarm = world.province.isFarm && FARM_PLOT_POSITIONS.some(p => Math.hypot(player.x - p.x, player.y - p.y) < 38);
  if (nearFarm) {
    ui.openModal("farm", state, world);
    return;
  }

  // 4. Nhặt vật phẩm dưới chân
  for (const d of [...world.drops]) {
    if (Math.hypot(player.x - d.x, player.y - d.y) < 32) {
      combat.collectDrop(d, state, world);
    }
  }
}

function toggleMount() {
  if(MOUNTS_LOCKED)return addLog(state,"Cưỡi thú đang tạm khóa. Thú đã mua vẫn được giữ.");
  const owned = state.ownedMounts;
  if (owned.length <= 1) {
    addLog(state, "Bạn chưa có Thú Cưỡi ngoài Chổi Bay! Hãy mở Lò Rèn để xem Thú Cưỡi.");
    return;
  }
  const idx = owned.indexOf(state.activeMount);
  state.activeMount = owned[(idx + 1) % owned.length];
  const m = MOUNTS.find(x => x.id === state.activeMount);
  addLog(state, ` Đổi trạng thái: ${m?.name || "Đi Bộ"}`);
}

function setAutoMode105(mode,questId=null,kind=null){state.autoFightMode=mode;autoFight=mode>0;state.questAutoId105=questId;state.questAutoKind105=kind;if(!autoFight){state.autoReturn=null;state.autoHuntPreference=null;}const button=document.getElementById('btn-auto-fight');if(button){button.classList.toggle('active',autoFight);button.textContent=questId?' AUTO: NHIỆM VỤ':[' AUTO: TẮT',' AUTO: QUÁI',' AUTO: BOSS'][mode];button.dataset.autoMode105=String(mode);button.dataset.questAuto105=questId||'';}}
function toggleAutoFight(){if(state.questAutoId105){cancelNavigation90();setAutoMode105(0);}else setAutoMode105(((state.autoFightMode||0)+1)%3);addLog(state,autoFight?'Đã bật Auto; tự hồi phục theo ngưỡng trong Cài đặt.':'Đã tắt Auto.');}
function startQuestAuto105(){closeNpc102(ui);cancelNavigation90();player.isFlying=false;state.autoReturn=null;state.autoHuntPreference=null;const plan=questAutoPlan105(state,world.province),q=plan.quest,route=plan.route;if(!q){setAutoMode105(0);addLog(state,'Đã hoàn thành các nhiệm vụ.');return;}if(!plan.mode){setAutoMode105(0);addLog(state,q.locked?'Cần Lv.'+(q.minLevel||1)+' để nhận nhiệm vụ.':'Chưa có map phù hợp để làm nhiệm vụ.');return;}setAutoMode105(plan.mode,q.id,route?.kind);if(route?.kind==='inventory'){ui.bagFilter68=route.filter;ui.openModal('equipment',state,world);addLog(state,'Auto đã mở hành trang; chọn vật phẩm hoặc trang bị để hoàn thành nhiệm vụ.');}else if(route&&route.kind!=='reward')state.questNavigation=route;addLog(state,'Auto nhiệm vụ: '+q.name);saveState(state);}

function setupControls() {
  window.addEventListener('loot-updated91',()=>{if(['equipment','disciple'].includes(ui.activeModal)&&!document.querySelector('.item-action-menu'))ui.renderModal(state,world);});
  window.addEventListener('travel-farm',()=>{document.querySelector('.hud-right-col')?.classList.remove('menu-open');document.getElementById('btn-menu-tray')?.setAttribute('aria-expanded','false');ui.closeModal();cancelNavigation90();state.autoReturn=null;travelToProvince('trangtrai',false);});
  setInterval(pullVexWorld,5000);
  window.addEventListener('vex-defeat',async e=>{const detail=e.detail,reportState=state;try{const r=await fetch('api/world/vex/defeat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:detail.id,stage:detail.stage})}),data=await r.json();if(state!==reportState)return;if(data.world)state.vexWorld=data.world;if(r.ok)applyVexReward(data.outcome);else addLog(state,data.error||'Chưa xác nhận hạ boss');state.vexPending=(state.vexPending||[]).filter(id=>id!==detail.id);syncVexMap(state,world);saveState(state);}catch{if(!detail.retry)addLog(state,'Chưa kết nối được máy chủ xác nhận boss; đang thử lại.');setTimeout(()=>{if(runningGame&&state===reportState)window.dispatchEvent(new CustomEvent('vex-defeat',{detail:{...detail,retry:true}}));},5000);}});

  window.addEventListener('hunt-recruit-boss',()=>{if(runningGame)ui.openModal('vexWorld',state,world);});
  window.addEventListener('party-changed',()=>{disciple.clones=[];disciple.pendingAbility=null;disciple.formTimer=0;disciple.cooldowns={};resetZegion(zegion,player);});
  window.addEventListener('companion-skill',e=>{if(!runningGame)return;const {kind,id}=e.detail||{};if(!['ifrit','zegion'].includes(kind))return;const actor=kind==='ifrit'?disciple:zegion,spec=actorKit(state,kind).find(s=>s.id===id);if(!spec||(actor.cooldowns?.[id]||0)>0||actor.actionTimer>0)return;const target=world.enemies.filter(x=>x.hp>0).sort((x,y)=>Math.hypot(x.x-actor.x,x.y-actor.y)-Math.hypot(y.x-actor.x,y.y-actor.y))[0];actor.cooldowns??={};actor.cooldowns[id]=skillCooldown(state,kind,id,spec.cd);actor.animState=id==='basic'?'attack':'cast';actor.actionTime=0;actor.actionDuration=.42;actor.actionTimer=.55;actor.pendingAbility={id,target,remaining:.16,manual:true};if(!target&&['transform','clones'].includes(id)){actor.pendingAbility=null;castActorAbility(id,actor,kind,state,world,combat,target);}});

  window.addEventListener("keydown", (e) => {
    if (!runningGame) return;
    const k = e.key.toLowerCase();

    if(ui.npcMenu102){if(k==='escape')closeNpc102(ui);return;}
    if (ui.activeModal) {
      if (k === "escape") ui.closeModal();
      return;
    }

    if((state.questNavigation||state.questAutoId105)&&["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(k)){state.questNavigation=null;keys.a=false;keys.d=false;if(state.questAutoId105)setAutoMode105(0);}
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
      e.preventDefault();
    }

    // Nhấn W / ArrowUp khi đang trên không -> bật Khinh Công (bay)!
    if ((k === "w" || k === "arrowup") && !keys[k]) {
      if (player.isGrounded) {
        player.vy = -225;
        player.isGrounded = false;
      } else if(canLift(player,state)){
        player.isFlying = true;
      }
    }

    // Nhấn S / ArrowDown để tụt xuống khỏi bệ đá hoặc hạ độ cao khi bay
    if ((k === "s" || k === "arrowdown") && !keys[k]) {
      player.dropThroughTimer = player.isFlying?0:0.22;
    }

    keys[k] = true;

    const assignedSkill=skillForKey82(state,k),skillByKey=assignedSkill&&SKILLS.find(s=>s.id===assignedSkill);
    if (skillByKey) {
      combat.castSkill(skillByKey.id, player, state, world);
    } else if (k === " " || k === "j") {
      combat.castSkill("basic", player, state, world);
    } else if (k === "h" || k === "4") {
      combat.useHerbPotion(player, state);
    } else if (k === "e") {
      tryInteract();
    } else if (k === "r") {
      toggleMount();
    } else if (k === "m" || k === "tab") {
      e.preventDefault();
      ui.openModal("map", state, world);
    }
  });

  const resetInput=()=>{cancelNavigation90();lastFrameMs=performance.now();};
  window.addEventListener('blur',resetInput);
  document.addEventListener('visibilitychange',resetInput);
  window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  // Virtual Joystick (Trái/Phải + Lên để nhảy/bay, Xuống để hạ)
  const jBase = document.getElementById("joystick-base");
  const jThumb = document.getElementById("joystick-thumb");
  if (jBase && jThumb) {
    const updateJoy = (clientX, clientY) => {
      const rect = jBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = Math.max(8,(rect.width-jThumb.getBoundingClientRect().width)/2-4);
      let dx = clientX - cx, dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      jThumb.style.transform = `translate(${dx}px, ${dy}px)`;
      joy.dx = dx / maxR;
      joy.dy = dy / maxR;
    };
    jBase.addEventListener("pointerdown", (e) => {
      cancelNavigation90();joy.active = true;jBase.classList.add('moving');
      jBase.setPointerCapture(e.pointerId);
      updateJoy(e.clientX, e.clientY);
    });
    jBase.addEventListener("pointermove", (e) => { if (joy.active) updateJoy(e.clientX, e.clientY); });
    const endJoy = () => {
      joy.active = false;jBase.classList.remove('moving');
      joy.dx = 0; joy.dy = 0;
      jThumb.style.transform = "translate(0px, 0px)";
    };
    jBase.addEventListener("pointerup", endJoy);
    jBase.addEventListener("pointercancel", endJoy);
  }

  document.getElementById("btn-modal-close").onclick = () => ui.closeModal();
  const portrait=document.querySelector('.portrait-medallion');portrait.setAttribute('role','button');portrait.tabIndex=0;portrait.setAttribute('aria-label','Mở bảng nhân vật và hành trang');portrait.onclick=()=>{ui.equipmentPane98='profile';ui.openModal('equipment',state,world);};portrait.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();portrait.click();}};
  document.getElementById("btn-open-stats").onclick = () => ui.openModal("stats", state, world);
  document.getElementById("btn-open-farm").onclick = () => ui.openModal("farm", state, world);
  document.getElementById("btn-open-map").onclick = () => ui.openModal("map", state, world);
  document.getElementById("btn-map-radar90").onclick = () => ui.openModal("map", state, world);
  document.getElementById("btn-open-pets").onclick = () => ui.openModal("pets", state, world);
  document.getElementById("btn-open-market").onclick = () => ui.openModal("market", state, world);
  document.getElementById("btn-open-forge").onclick = () => ui.openModal("forge", state, world);
  document.getElementById("btn-open-jewels").onclick = () => ui.openModal("jewels", state, world);
  document.getElementById('btn-open-vex-world').onclick=()=>ui.openModal('vexWorld',state,world);
  document.getElementById('btn-vex-board').onclick=()=>ui.openModal('vexWorld',state,world);
  document.getElementById("btn-open-disciple-shop").onclick=()=>ui.openModal("discipleShop",state,world);
  document.getElementById("btn-open-inventory").onclick=()=>ui.openModal("inventory",state,world);
  document.getElementById("btn-open-settings90").onclick=()=>ui.openModal("settings",state,world);
  document.getElementById("btn-open-disciple").onclick = () => ui.openModal("disciple", state, world);

  document.getElementById('btn-disciple-rage').onclick=()=>{if(activateDiscipleRage(state)){combat.spawnFx(hitSparkFx,disciple.x,disciple.y-22,{height:20});addLog(state,'Ifrit cuồng nộ: chuyển dạng nam trong 12 giây!');}};
  document.getElementById("btn-disciple-mode").onclick = () => ui.cycleDiscipleMode(state);
  document.getElementById("btn-soul-fusion").onclick = () => {
    if (!state.disciple.unlocked || state.disciple.fusionTimer > 0 || state.disciple.fusionCooldown > 0) return;
    state.disciple.fusionTimer = 60;
    state.disciple.fusionCooldown = 120;
    recalcVitality(state, false);
    combat.spawnFx(blinkInFx, player.x, player.y, {});
    addLog(state, " KÍCH HOẠT HỢP THỂ LINH HỒN! Toàn bộ chỉ số tăng +35% trong 60 giây!");
  };

  document.getElementById("btn-reset-save").onclick=()=>location.reload();

  document.getElementById('btn-open-quest-journal').onclick=()=>ui.openModal('quests',state,world);
  document.getElementById('btn-open-skill-loadout').onclick=()=>ui.openModal('skills',state,world);
  SKILLS.forEach(sk => {
    const btn = document.getElementById(`skill-btn-${sk.id}`);
    if(btn){btn.onclick=()=>{if(!ui.activeModal)combat.castSkill(sk.id,player,state,world);};if(sk.id!=='basic')btn.oncontextmenu=e=>{e.preventDefault();ui.openModal('skills',state,world);};}
  });

  document.getElementById("btn-herb-hud").onclick = () => combat.useHerbPotion(player, state);
  document.getElementById("btn-interact-hud").onclick = tryInteract;
  document.getElementById("btn-mount-hud").onclick = toggleMount;
  document.getElementById("btn-mount-hud").disabled=MOUNTS_LOCKED;
  document.getElementById("btn-mount-hud").title="Thú cưỡi · Tạm khóa";
  document.getElementById("btn-mount-hud").setAttribute("aria-label","Thú cưỡi · Tạm khóa");
  const journeyControl=document.getElementById('hud-journey');journeyControl.setAttribute('role','button');journeyControl.tabIndex=0;journeyControl.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();journeyControl.click();}};
  document.getElementById('hud-journey').onclick=startQuestAuto105;
  const questPanel=journeyControl.closest('.journey-panel');questPanel.onclick=journeyControl.onclick;journeyControl.onclick=null;journeyControl.onkeydown=null;journeyControl.removeAttribute('role');journeyControl.removeAttribute('tabindex');questPanel.setAttribute('role','button');questPanel.setAttribute('aria-label','Nhận nhiệm vụ và tự động thực hiện');questPanel.tabIndex=0;questPanel.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();questPanel.click();}};
  document.getElementById('btn-item-shop').onclick=()=>ui.openModal('shop',state,world);
  document.getElementById('btn-titles').onclick=()=>{ui.openModal('titles',state,world);};
  document.getElementById('btn-community').onclick=()=>ui.openModal('mail',state,world);
  document.getElementById('btn-rank69').onclick=()=>ui.openModal('rank',state,world);
  document.getElementById('btn-attendance69').onclick=()=>ui.openModal('attendance',state,world);
  document.querySelector('.player-box').onclick=()=>ui.openModal('equipment',state,world);
  document.getElementById("btn-auto-fight").onclick = toggleAutoFight;

  const jumpBtn = document.getElementById("btn-jump-fly");
  if (jumpBtn) {
    let flightPointer=null;
    jumpBtn.style.touchAction='none';
    jumpBtn.onpointerdown = e => {
      if(e.isPrimary===false)return;e.preventDefault();flightPointer=e.pointerId;jumpBtn.setPointerCapture(e.pointerId);keys.w=true;
      if(player.isGrounded){player.vy=-225;player.isGrounded=false;}else if(canLift(player,state))player.isFlying=true;
    };
    const releaseFlight=e=>{if(flightPointer===null||e.pointerId!==flightPointer)return;flightPointer=null;keys.w=false;};
    jumpBtn.onpointerup=releaseFlight;jumpBtn.onpointercancel=releaseFlight;jumpBtn.onlostpointercapture=releaseFlight;
    window.addEventListener('pointerup',releaseFlight);window.addEventListener('pointercancel',releaseFlight);
  }
}

function updatePlayer(dt) {
 const previousAnimState83=player.animState;
  player.race=heroRace(state).id;player.raceForm=heroForm(state);
  const wasGrounded = player.isGrounded;
  player.landingTimer = Math.max(0, (player.landingTimer || 0) - dt);
  const d = state.derived;
  const activeMount=state.awakenedTimer>0?'none':state.activeMount;
  const mount = MOUNTS.find(m => m.id === activeMount) || MOUNTS[0];
  const spd = (d.moveSpeed + 28) * (1 + activeMountBonuses(state).speed);

  let mx = joy.active ? joy.dx : 0;
  let autoLift=false,autoSink=false,autoHover=false;
  const upHeld = keys["w"] || keys["arrowup"] || (joy.active && joy.dy < -0.35);
  const downHeld = keys["s"] || keys["arrowdown"] || (joy.active && joy.dy > 0.45);

  if (keys["a"] || keys["arrowleft"]) mx -= 1;
  if (keys["d"] || keys["arrowright"]) mx += 1;

  // Auto-Fight kiểu Ngọc Rồng Online
  if (autoFight && (!state.questAutoId105||['hunt','boss'].includes(state.questAutoKind105)) && Math.abs(mx) < 0.1 && !upHeld && !downHeld && world.enemies.length > 0) {
    const eligibleEnemies=world.enemies.filter(e=>e.hp>0&&(state.questAutoKind105!=='boss'||e.isBoss)&&(!e.isBoss||state.autoFightMode===2&&bossEligible(state.level,world.province,e)));
    const matching=state.autoHuntPreference?.map===world.province.id?eligibleEnemies.filter(e=>e.fx===state.autoHuntPreference.fx):[],huntPool=matching.length?matching:eligibleEnemies;
    let target = huntPool[0], bestD = Infinity;
    for (const e of huntPool) {
      const dist = Math.hypot(e.x - player.x, e.y - player.y);
      if (dist < bestD) { bestD = dist; target = e; }
    }
    const aggressor=eligibleEnemies.find(e=>e.uid===state.lastAttacker);if(aggressor){target=aggressor;bestD=Math.hypot(target.x-player.x,target.y-player.y);}
    if (target) {
      state.lastAttacker=target.uid;state.autoHuntTarget={map:world.province.id,x:target.x,fx:target.fx,name:target.name};
      const dx = target.x - player.x, dy = target.y - player.y;
      if(player.animTimer<=0)player.flip = dx < 0;
      if (Math.abs(dx) > 26) mx = Math.sign(dx);
      if (dy < -24 && canLift(player,state)) {
        autoLift=true;
        player.isFlying = true;
        player.vy = -125;
      } else if (dy > 24 && !player.isGrounded) {
        autoSink=true;
        player.vy = 135;
      } else if(player.isFlying){autoLift=true;autoHover=true;}
      if (bestD < 130 && player.animTimer<=0) {
        for(const id of ensureSkillLoadout82(state)){if(!heroSkillUnlocked(state,id)||(combat.cooldowns[id]||0)>0||id==='lightning'&&(combat.raceAuras||[]).some(a=>a.actor===player)||id==='awaken'&&state.awakenedTimer>0)continue;if(combat.castSkill(id,player,state,world))break;}
      }
      if (bestD < 44 && player.animTimer<=0 && (combat.cooldowns["basic"] || 0) <= 0) {
        combat.castSkill("basic", player, state, world);
      }
    }
  }

  if (Math.abs(mx) > 0.08) {
    player.vx += (Math.max(-1, Math.min(1, mx)) * spd-player.vx)*(1-Math.exp(-dt*26));
    if(player.animTimer<=0)player.flip = mx < 0;
  } else {
    player.vx *= Math.exp(-dt*34);if(Math.abs(player.vx)<.5)player.vx=0;
  }

  const actualLiftHeld=upHeld||autoLift;
  const liftAllowed=canLift(player,state);
  if(activeMount!=='none')updateMountedFlight(player,actualLiftHeld&&liftAllowed,downHeld);
  else if(actualLiftHeld&&!player.isGrounded&&liftAllowed)player.isFlying=true;
  consumeFlightMP(dt,player,state,actualLiftHeld,downHeld||autoSink,autoHover);
  if(!player.isFlying){if(actualLiftHeld&&player.isGrounded&&liftAllowed&&!downHeld){player.vy=-225;player.isGrounded=false;}player.vy+=GRAVITY*dt;}

  const prevY = player.y;
  player.x += player.vx * dt;
  player.y += player.vy * dt;

  if (player.dropThroughTimer > 0) player.dropThroughTimer -= dt;

  player.isGrounded = false;
  // Va chạm bệ đá nhiều tầng (chỉ đỡ khi đang rơi xuống và không bấm S tụt)
  if (player.vy >= 0 && player.dropThroughTimer <= 0 && !player.isFlying) {
    for (const plat of PLATFORMS) {
      if (player.x >= plat.x - 4 && player.x <= plat.x + plat.w + 4 && prevY <= plat.y + 4 && player.y >= plat.y) {
        player.y = plat.y;
        player.vy = 0;
        player.isGrounded = true;
        player.flightExhausted=false;
        player.isFlying = false;
        break;
      }
    }
  }

  // Va chạm mặt đất chính
  if (player.y >= GROUND_Y) {
    player.y = GROUND_Y;
    player.flightExhausted=false;
    player.vy = 0;
    player.isGrounded = true;
    player.isFlying = false;
  }
  if (player.y < 44) {
    player.y = 44;
    if (player.vy < 0) player.vy = 0;
  }

  player.flightLandingTimer=Math.max(0,(player.flightLandingTimer||0)-dt);
  if(player.isGrounded){if(player.flightArtActive)player.flightLandingTimer=.12;player.flightArtActive=false;player.flightArtTime=0;}
  else if(player.isFlying||actualLiftHeld&&liftAllowed){if(!player.flightArtActive)player.flightArtTime=0;player.flightArtActive=true;player.flightArtTime=(player.flightArtTime||0)+dt;}
  player.x = Math.max(20, Math.min(WORLD_W - 20, player.x));
  const manualEdge101=keys.a||keys.d||keys.arrowleft||keys.arrowright||joy.active&&Math.abs(joy.dx)>.08;
  if(gameOption90(state,'edgeTravel')&&(!autoFight||manualEdge101)&&!state.questNavigation&&!ui.activeModal&&!player.pendingRespawn){
    const direction=crossedMapExit(player.x,mx,20,WORLD_W-20);
    const destination=direction&&edgeDestination(world.province.id,direction);
    if(destination)travelToProvince(destination.id,false,direction);
  }





  if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
  if (player.hitFlash > 0) player.hitFlash = Math.max(0, player.hitFlash - dt);

  player.ghosts.forEach(g => { g.alpha -= dt * 2.4; });
  player.ghosts = player.ghosts.filter(g => g.alpha > 0.05);

  if (!wasGrounded && player.isGrounded) player.landingTimer = .16;
  if (player.animTimer > 0) {
    player.actionTime = (player.actionTime || 0) + dt;
    player.animTimer -= dt;
  } else if (player.isFlying || !player.isGrounded) {
    player.animState = player.isFlying ? "fly" : "jump";
  } else {
    player.animState = Math.abs(player.vx) > 6 ? "walk" : "idle";
  }
  player.runStartElapsed=player.animState==='walk'?(previousAnimState83==='walk'?(player.runStartElapsed||0)+dt:0):-1;
  player.animTime += dt;

  // Chạm Cột Đá Linh Mạch tự động mở khóa Waypoint Xanh
  const prov = world.province;
  if (!state.visitedProvinces.includes(prov.id) && state.level >= prov.minLevel) {
    if (Math.hypot(player.x - teleportStoneX88(world.province), player.y - MONOLITH_Y) < 32) {
      state.visitedProvinces.push(prov.id);
      combat.spawnFx(blinkInFx,teleportStoneX88(world.province),MONOLITH_Y,{});
      addLog(state, ` Chạm Cột Đá Linh Mạch! Đã mở khóa Waypoint Xanh cho ${prov.name}.`);
      saveState(state);
    }
  }

  // Nhặt đồ khi bước/bay qua
  for (const drop of [...world.drops]) {
    if (Math.hypot(player.x - drop.x, player.y - drop.y) < 22) {
      combat.collectDrop(drop, state, world);
    }
  }
}

function updateDiscipleAndPet(dt) {
  vexClockAcc+=dt;if(vexClockAcc>=1){vexClockAcc=0;syncVexMap(state,world);if(ui.activeModal==='vexWorld')ui.renderModal(state,world);}
  tickTransformations(state,dt);
  const disc = state.disciple;
  if (disc.fusionTimer > 0) {
    disc.fusionTimer = Math.max(0, disc.fusionTimer - dt);
    if (disc.fusionTimer === 0) recalcVitality(state, false);
  }
  if (disc.fusionCooldown > 0) disc.fusionCooldown = Math.max(0, disc.fusionCooldown - dt);
  if (disciple.attackCd > 0) disciple.attackCd = Math.max(0, disciple.attackCd - dt);

  const d = state.derived;
  if (supportReady90(state) && gameOption90(state,'supportHp') && (state.hp / d.maxHp) * 100 < disc.autoHealHpPct && state.inventory.potionsHp > 0) {
    state.inventory.potionsHp -= 1;
    state.hp = Math.min(d.maxHp, state.hp + Math.floor(d.maxHp * 0.45));
    combat.triggerHealFx(player.x, player.y);
    addLog(state, " Đệ tử tự động bơm bình HP cho sư phụ!");
  }
  if (supportReady90(state) && gameOption90(state,'supportMp') && (state.mp / d.maxMp) * 100 < disc.autoHealMpPct && state.inventory.potionsMp > 0) {
    state.inventory.potionsMp -= 1;
    state.mp = Math.min(d.maxMp, state.mp + Math.floor(d.maxMp * 0.5));
    addLog(state, " Đệ tử tự động bơm bình MP cho sư phụ!");
  }

  updateAbilityCompanion(dt,disciple,'ifrit',player,state,world,combat);
  magnetLoot(dt,state,world,player,[{...disciple,enabled:disc.unlocked&&!(disc.deadUntil>Date.now())&&gameOption90(state,'companionLoot')&&disc.mode!=='rest'},{...zegion,enabled:state.secondDisciple.unlocked&&!(state.secondDisciple.deadUntil>Date.now())&&gameOption90(state,'companionLoot')&&state.secondDisciple.mode!=='rest'}],drop=>combat.collectDrop(drop,state,world));
  const pet = getActivePet(state);
  if (pet) {
    petAtkAcc += dt;
    if (petAtkAcc >= 1.6) {
      petAtkAcc = 0;
      if (pet.mpRegen&&!player.isFlying) state.mp = Math.min(d.maxMp, state.mp + pet.mpRegen);
      if (pet.atkPct && world.enemies.length > 0) {
        const nearest = world.enemies.find(e => Math.hypot(e.x - player.x, e.y - player.y) < 180);
        if (nearest) {
          combat.spawnFx(hitSparkFx, nearest.x, nearest.y - 12, { height: 10 });
          if(grantPetXP(pet,30))recalcVitality(state,false);
          combat.damageEnemy(nearest, d.spellAtk * pet.atkPct*(1+(pet.level-1)*.12), state, world, player);
        }
      }
    }
  }
}

function followPlayer(dt) {
  const gap=state.awakenedTimer>0?105:state.activeMount!=='none'?82:42;
  const tx = Math.max(20,Math.min(WORLD_W-20,player.x + (player.flip ? gap : -gap)));
  const ty = player.y;
  const dx = tx - disciple.x, dy = ty - disciple.y;
  const dist = Math.hypot(dx, dy);
  if (dist > 12) {
    disciple.x += (dx / dist) * 95 * dt;
    disciple.y += (dy / dist) * 80 * dt;
    disciple.flip = dx < 0;
    return true;
  }
  return false;
}

function onEnemyAttackPlayer(e) {
  if (player.invulnTimer > 0 || player.pendingRespawn) return;
  state.lastAttacker=e.uid;state.combatAt=Date.now();e.lastCombatAt=Date.now();e.engaged=true;
  for(const [actor,config] of [[disciple,state.disciple],[zegion,state.secondDisciple]]){if(config?.unlocked&&!(config.deadUntil>Date.now())&&Math.hypot(e.x-actor.x,e.y-actor.y)<35&&Math.hypot(e.x-actor.x,e.y-actor.y)<Math.hypot(e.x-player.x,e.y-player.y)){hurtCompanion(config,e.atk);actor.hitFlash=.2;return;}}
  const d = state.derived;
  if (Math.random() < d.dodgeRate) return;
  const dmg = mitigatedDamage102(e.atk,d.def);
  state.hp -= dmg;
  player.hitFlash = 0.2;

  if(state.hp<=0){if(autoFight){state.autoReturn={...(state.autoHuntTarget||{map:world.province.id,x:player.x}),y:player.y};state.autoHuntPreference={...state.autoReturn};}state.hp=0;player.pendingRespawn=true;}

}

function loop(nowMs) {
  const dt = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  timeSec += dt;

  if (!runningGame) {
    ui.renderPreview(timeSec);
    requestAnimationFrame(loop);
    return;
  }

  if (state.awakenedTimer > 0) {
    if(tickHeroAwakening(state,dt)){state.heroTransformFlash=.5;recalcVitality(state,false);}
  }
  if(state.hp<=0)player.pendingRespawn=true;
  const d = state.derived;
  state.auraMaintained=(combat.raceAuras||[]).some(a=>!a.echo&&a.actor===player);recoverParty(state,dt,player);tickAutoRecovery95(state,dt);

  if(state.questNavigation){
    const route=typeof state.questNavigation==='string'?{map:state.questNavigation,x:220,kind:'accept'}:state.questNavigation;
    if(route.questId&&currentQuest(state)?.id!==route.questId){state.questNavigation=null;keys.a=false;keys.d=false;if(state.questAutoId105)setAutoMode105(0);}
    else if(world.province.id!==route.map){if(travelToProvince(route.map,true)===false){state.questNavigation=null;keys.a=false;keys.d=false;if(state.questAutoId105)setAutoMode105(0);}}
    else{const delta=route.x-player.x;keys.d=delta>12;keys.a=delta< -12;if(Math.abs(delta)<=12){keys.a=false;keys.d=false;const waiting=route.kind==='harvest'&&Date.now()<(state.farm.devilTree?.readyAt||0);if(!waiting){state.questNavigation=null;if(route.kind==='accept'){const accepted=acceptQuest(state);if(accepted)addLog(state,'Đã nhận nhiệm vụ: '+accepted.name);}else if(route.kind==='harvest')treeInteraction83?.activate();else if(route.kind==='boss'||route.kind==='hunt')addLog(state,currentQuest(state)?.hint||'Đã tới khu vực nhiệm vụ.');saveState(state);}}}
  }
  updatePlayer(dt);
  updateDiscipleAndPet(dt);
  updateZegion(dt,zegion,player,state,world,combat);
  world.update(dt, player, onEnemyAttackPlayer);
  if(player.pendingRespawn){cancelNavigation90();const home=respawnPoint(state);travelToProvince(home.provinceId,false);player.x=home.x;player.y=home.y;player.isGrounded=true;player.pendingRespawn=false;player.invulnTimer=2;if(state.autoReturn)state.autoReturn.resumeAt=Date.now()+3000;disciple.x=home.x-54;disciple.y=home.y;resetZegion(zegion,player);state.hp=state.derived.maxHp;state.mp=state.derived.maxMp;addLog(state,'Trọng thương! Đã hồi sinh tại '+world.province.name+' theo tọa độ đã lưu.');saveState(state);}

  combat.update(dt, player, state, world);if(state.statsDirty){delete state.statsDirty;recalcVitality(state,false);}

  if(state.autoReturn&&autoFight&&!player.pendingRespawn&&Date.now()>=(state.autoReturn.resumeAt||0)){const back=state.autoReturn;if(world.province.id!==back.map)travelToProvince(back.map,false);else{if(Math.abs(player.x-back.x)>10)player.x+=(back.x-player.x)*Math.min(1,dt*3);else state.autoReturn=null;}}
  const quest=currentQuest(state);if(quest?.ready&&state.acceptedQuestId===quest.id){const reward=claimQuest(state);if(reward){if(state.questAutoId105===reward.id){cancelNavigation90();setAutoMode105(0);}grantExp(state,reward.xp);addLog(state,'Tự nhận thưởng: '+reward.name);saveState(state);if(['residence','quests'].includes(ui.activeModal))ui.renderModal(state,world);}}
  farmTickAcc += dt;
  if (farmTickAcc >= 1) {
    farmTickAcc = 0;
    tickFarm(state);if(tickGardener(state))saveState(state);
    if (ui.activeModal === "farm" && !["tree","chest","pasture"].includes(ui.farmTab)) ui.renderModal(state, world);
  }

  saveAcc += dt;
  if (saveAcc >= 10) {
    saveAcc = 0;
    saveState(state);
    if(!document.hidden)refreshCommunity(state,'heartbeat');
  }

  renderer.render(dt, timeSec, state, world, player, disciple, combat,zegion);npcInteraction102?.update();treeInteraction83?.update();teleportStone88?.update();
  // Text, cooldown decimals and radar need 12 Hz; actor motion keeps every frame.
  if(!ui.lastHudAt || nowMs-ui.lastHudAt>=80){ui.updateHud(state,world,player,combat);ui.lastHudAt=nowMs;}
  requestAnimationFrame(loop);
}

async function initApp() {
  const authenticated=await accountReady;
  installIcons();
  installHudAssetMetrics101();
  installGroupedMenu98();
  installFeatureDock103();
  const menu=document.getElementById('btn-menu-tray');menu.addEventListener('click',()=>{const open=document.querySelector('.hud-right-col').classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));});
  const tray=document.getElementById('btn-skill-tray');
  tray.addEventListener('click',()=>{const open=document.querySelector('.skills-dock').classList.toggle('tray-open');tray.setAttribute('aria-expanded',String(open));});
  const canvas = document.getElementById("game-canvas");
  const textCanvas = document.getElementById("ui-text-canvas");
  renderer = new PixelRenderer(canvas, textCanvas);
  ui = new UIManager({ onModalOpen:cancelNavigation90,travelToProvince:(...args)=>{cancelNavigation90();state.autoReturn=null;return travelToProvince(...args);} });

  npcInteraction102=installNpc102(()=>state,world,ui,renderer);
  const loaded = loadState();
  if (loaded?.tampered) {
    alert(" Phát hiện dữ liệu lưu trữ bị chỉnh sửa trái phép! Hệ thống Anti-Cheat đã khởi tạo lại nhân vật an toàn.");
    clearSavedState();
  }

  ui.initTitleScreen(
    async (cfg) => {
      if(!await requireAccount())return;
      const fresh = createInitialState(cfg);
      saveState(fresh);
      startGameWithState(fresh);
    },
    loaded?.state || null,
    () => {
      if (loaded?.state) startGameWithState(loaded.state);
    }
  );

  setupControls();
  window.addEventListener("vex-auth-required",()=>{runningGame=false;document.getElementById("screen-game").classList.add("hidden");document.getElementById("screen-title").classList.remove("hidden");});
  const artPreview=document.getElementById('preview-mage-canvas'),artCaption=document.querySelector('.preview-caption'),captionText=artCaption.textContent;
  artPreview.style.opacity='0';artPreview.style.transition='opacity 160ms';artCaption.textContent='Đang tải ảnh nhân vật…';
  const enterButtons=['btn-start-game','btn-continue-game'].map(id=>document.getElementById(id)),entryLabels95=enterButtons.map(b=>b.textContent);enterButtons.forEach(b=>{b.disabled=true;b.textContent='Đang chuẩn bị…';});
  const refreshPreview95=()=>{if(!paintedRaceReady95(heroRace(ui.savedPreview||ui.previewRace).id))return;artPreview.style.opacity='1';artCaption.textContent=loaded?.state?.playerName||document.getElementById('inp-char-name').value.trim()||heroRace(ui.previewRace).name;};
  window.addEventListener('painted-character-update95',refreshPreview95);document.getElementById('hero-race-choices').addEventListener('click',()=>{artPreview.style.opacity=paintedRaceReady95(heroRace(ui.savedPreview||ui.previewRace).id)?'1':'0';refreshPreview95();});

  Promise.all([loadPaintedAssets(),loadPaintedEnvironment()]).then(()=>{ui.refreshCharacterArt();artPreview.style.opacity='1';artCaption.textContent=loaded?.state?.playerName||document.getElementById('inp-char-name').value.trim()||heroRace(ui.previewRace).name;enterButtons.forEach((b,i)=>{b.disabled=!authenticated;b.textContent=entryLabels95[i];});const demoRace=sessionStorage.getItem('vex_demo_enter');sessionStorage.removeItem('vex_demo_enter');const accountEnter=sessionStorage.getItem('vex_account_enter');sessionStorage.removeItem('vex_account_enter');if(authenticated&&loaded?.state&&(accountEnter||demoRace&&loaded.state.heroRace===demoRace))startGameWithState(loaded.state);});
  let artRefreshTimer;window.addEventListener('painted-environment-update',()=>{clearTimeout(artRefreshTimer);artRefreshTimer=setTimeout(()=>{renderer.sceneCache=null;renderer.backdropCache=null;},120);});
  loadPaintedEnvironment().then(()=>{installPaintedUI();renderer.sceneCache=null;renderer.backdropCache=null;});
  requestAnimationFrame(loop);
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
