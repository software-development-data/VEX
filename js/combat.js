import{recordProvinceKill96}from'./provinceQuests96.js';
import{saveRewards91}from'./rewardPersistence91.js';
import {relativeMonsterXp} from './bossBalance.js';
import {fireballFx,smallExplFx,iceLanceFx,freezeFx,chainLightFx,blackHoleFx,meteorFx,magicCircleFx,blinkOutFx,blinkInFx,healAoeFx,blessingFx,poofFx,hitSparkFx,damageNumFx,critNumFx,levelUpFx} from './paintedEffectTypes.js';
import{useRecoveryItem}from'./itemActions.js';
import {bossEligible} from './bossEligibility.js';
import {recordMapBossVictory} from './mapProgression.js';
import {DROP_RATES,rollGear} from './lootEconomy.js';
import {startRacialAura,stopRacialAura,updateRacialAuras} from './racialAura.js';
import {heroSkillUnlocked} from './heroSkillUnlocks.js';
import {rollPetDrop,receivePetDrop} from './petDrops.js';
import {dragonFlightActive,dragonFlightOrigin} from './dragonFlightArt.js';
import {heroSkill,heroSkillArt} from './raceSkills.js';
import {heroRace} from './heroRaces.js';
import {trainSkill,skillPower,skillCooldown} from './skillMastery.js';
import {grantPetXP,petBonuses} from './petProgression.js';
import {killXpAward,BALANCE} from './balance.js';
import {rollRecruit} from './recruitment.js';
import {defeatVexEncounter,awardVexCompanion,syncVexMap} from './vexWorld.js';
import {grantCompanionXP} from './companionProgression.js';
import {updateEchoes,initAbilityActor} from './actorAbilities.js';
import {heroForm,dragonSkillOrigin,activateDiscipleRage} from './transformations.js';
import {projectileAim} from './projectileAim.js';
import {paintedAssetsReady,paintedSkillOrigin} from './paintedSprites.js';
import {getMountRig} from './mountRig.js';
import {SKILL_CLIPS,skillReleaseOrigin} from './skillChoreography.js';
import { ANIMATION_TIMING } from "./animationTiming.js";
// Authored effect identities, combat timing and damage logic.

// Effects are painted sprites; retain only a cheap lifetime handle for existing callers.
function createFx(mod,options){let age=0;const duration=mod.meta?.duration||1;return{options,update(dt){age+=dt;},done(){return age>=duration;}};}


















import { grantExp, addLog, getActivePet, recalcVitality,saveState } from "./state.js";
import { DRAGON_JEWELS } from "./data/items.js";
import { WORLD_W, GROUND_Y } from "./world.js";

export const SKILLS = [
  { id: "basic", key: "J", alt: "Space", name: "Liên Hoàn Quyền", mp: 0, cd: 0.32, desc: "3 nhịp đánh áp sát, hồi +5 MP đòn thứ 3." },
  { id: "fireball", key: "Z", alt: "1", name: "Chưởng Long Viêm", mp: 14, cd: 1.3, desc: "Phóng cầu lửa nổ lan khi chạm mục tiêu." },
  { id: "icelance", key: "X", alt: "2", name: "Băng Tiễn Hàn Băng", mp: 18, cd: 2.0, desc: "Bắn 3 mũi băng xuyên mục tiêu & làm chậm 40% trong 3s." },
  { id: "lightning", key: "K", alt: "3", name: "Long Uy", mp: 28, cd: 3.5, desc: "Bật/tắt vùng uy áp quanh người, gây khiếp sợ và choáng ngắn. Duy trì 5 MP/s." },
  { id: "clones", key: "V", name: "Phân Thân Bùa Giấy", mp: 40, cd: 12.0, desc: "Triệu hồi 2 Phân Thân bay đánh quái trong 5,5s, dùng bộ kỹ năng sư phụ." },
  { id: "dash", key: "F", name: "Lướt Ảnh Độn Thổ", mp: 10, cd: 1.8, desc: "Lướt tức thời trên không/mặt đất & miễn nhiễm 0.5s." },
  { id: "meteor", key: "B", name: "Mưa Thiên Thạch Ngũ Hành", mp: 55, cd: 9.0, desc: "Gọi 6 thiên thạch rơi càn quét toàn màn hình." },
  { id: "blackhole", key: "N", name: "Hố Đen Hư Không", mp: 60, cd: 11.0, desc: "Hút toàn bộ quái (cả quái bay) về tâm trong 4s rồi phát nổ!" },
  { id: "awaken", key: "C", name: "Hóa Rồng", mp: 0, cd: 28.0, desc: "Hóa Rồng 20s: ×2 sát thương đấm, kỹ năng và phòng thủ; hồi MP. Không tăng máu tối đa." }
];

export class CombatManager {
  constructor() {
    this.fxList = [];
    this.projectiles = [];
    this.blackHoles = [];
    this.meteorStrikes = [];
    this.clones = [];
    this.cooldowns = {};
    this.combo = 0;
    this.pendingMelee = [];
    this.pendingCasts = [];
    this.castBeams = [];
    this.queuedSkill = null;
    this.seedCounter = 1;
  }

  nextSeed() {
    this.seedCounter = (this.seedCounter % 997) + 1;
    return this.seedCounter;
  }

  spawnFx(mod, x, y, opts = {}) {
    if(opts.text&&opts.targetId&&opts.merge!==false){const value=Number(String(opts.text).replace(/[^0-9.]/g,'')),prior=this.fxList.findLast(f=>f.targetId===opts.targetId&&f.text&&f.age<.12);if(prior&&Number.isFinite(value)){prior.amount=(prior.amount||Number(prior.text.replace(/[^0-9.]/g,''))||0)+value;prior.crit=prior.crit||mod===critNumFx;prior.text=prior.crit?prior.amount+'!':'-'+prior.amount;return prior.inst;}}

    const inst = createFx({meta:{duration:opts.text?1.2:.45}}, { x, y, seed: this.nextSeed(), ...opts });
    this.fxList.push({ inst, x, y, age:0,size:opts.size||null,text:opts.text||null,crit:mod===critNumFx,targetId:opts.targetId,art:opts.art||(mod===hitSparkFx?'impact':mod===chainLightFx?'lightning':mod===healAoeFx||mod===blessingFx?'awaken':mod===blinkInFx||mod===blinkOutFx?'dash':mod===meteorFx?'meteor':mod===magicCircleFx?'blackhole':'basic'),firstStep:this.releaseAge });
    if(this.fxList.length>96)this.fxList.splice(0,this.fxList.length-96);
    return inst;
  }

  triggerLevelUp(x, y) {
    this.spawnFx(levelUpFx, x, y, { text: "LEVEL UP!" });
  }

  triggerHealFx(x, y) {
    this.spawnFx(healAoeFx, x, y, {});
  }

  useHerbPotion(player,state){
    if(state.hp<=0)return false;
    const hp=useRecoveryItem(state,'potionsHp'),mp=useRecoveryItem(state,'potionsMp');
    if(!hp&&!mp){addLog(state,'Không cần hồi phục hoặc đã hết bình HP/MP.');return false;}
    this.triggerHealFx(player.x,player.y);addLog(state,'Đã dùng bình hiện có: mỗi bình hồi 50% chỉ số tương ứng.');return true;
  }

  castSkill(skillId, player, state, world) {
    const sk = heroSkill(SKILLS.find(s => s.id === skillId),state.heroRace);
    if (!sk || state.hp<=0 || !heroSkillUnlocked(state,skillId)) return false;
    if(skillId==='lightning'&&stopRacialAura(this,player))return true;
    if ((this.cooldowns[skillId] || 0) > 0) return false;
    if (state.mp < sk.mp) return false;
    if(player.animTimer>0&&skillId!=="dash"){this.queuedSkill={skillId,actionToken:player.actionToken,provinceId:world.province.id,ttl:player.animTimer+.20};return false;}

    const d = state.derived;
    player.skillId = skillId;
    player.actionTime = 0;
    player.actionToken = (player.actionToken || 0) + 1;
    player.actionDuration = ANIMATION_TIMING.punch.duration / d.castSpeedMul;
    state.mp -= sk.mp;state.combatAt=Date.now();trainSkill(state,'hero',skillId);
    this.cooldowns[skillId] = skillCooldown(state,'hero',skillId,sk.cd) / d.castSpeedMul;

    const selected=world.enemies.find(e=>e.uid===state.lastAttacker&&e.hp>0);if(selected)player.flip=selected.x<player.x;
    if(typeof document!=='undefined'){const button=document.getElementById('skill-btn-'+skillId);if(button){button.classList.add('skill-fired');for(const animation of button.getAnimations?.({subtree:true})||[]){if(animation.animationName==='gold-control-pulse'){animation.currentTime=0;animation.play();}}clearTimeout(button.glowTimer);button.glowTimer=setTimeout(()=>button.classList.remove('skill-fired'),550);}}
    const dir = player.flip ? -1 : 1;

    if (skillId === "basic") {
      this.combo = (this.combo + 1) % 3;
      player.animState = "attack";
      player.animTimer = player.actionDuration;
      if (this.combo === 2) {
        state.mp = Math.min(d.maxMp, state.mp + 5 + Math.floor(d.spi * 0.1));
      }

      // Face a living nearby target without teleporting the actor at each punch.
      const near = world.enemies.find(e=>e.hp>0&&e.uid===state.lastAttacker&&Math.hypot(e.x-player.x,e.y-player.y)<75)||world.enemies.find(e => e.hp>0&&Math.hypot(e.x - player.x, e.y - player.y) < 75);
      if (near) {
        state.lastAttacker=near.uid;
        player.flip = near.x < player.x;
      }

      const atkDir = player.flip ? -1 : 1;
      const airHand=heroRace(state).id==='dragon'&&heroForm(state)==='human'&&state.activeMount==='none'&&dragonFlightActive(player)&&!['cast','attack'].includes(player.animState)?dragonFlightOrigin(player):null;
      this.pendingMelee.push({ remaining: ANIMATION_TIMING.punch.impact / d.castSpeedMul,
        handOffset:airHand?{x:airHand.x-player.x,y:airHand.y-player.y}:null,damage: d.physAtk * (sk.power||1) * (this.combo === 2 ? 1.38 : 1), dir: atkDir,
        actionToken: player.actionToken, provinceId: world.province.id });
      return true;
    }

    const clip=SKILL_CLIPS[skillId];
    if(clip){
      player.animState='cast';player.actionDuration=clip.duration/d.castSpeedMul;player.animTimer=player.actionDuration;
      this.pendingCasts.push({remaining:clip.release/d.castSpeedMul,skillId,actionToken:player.actionToken,provinceId:world.province.id,derived:{...d}});
      return true;
    }
    return this.releaseSkill(skillId,player,state,world,d);
  }

  releaseSkill(skillId,player,state,world,d=state.derived,context={}){
    const owner=context.owner||player.ownerKind||'hero';
    const variant=owner==='hero'?heroRace(state).id:'dragon',spec=heroSkill(SKILLS.find(s=>s.id===skillId),variant)||{},art=heroSkillArt(skillId,variant);const mastery=skillPower(state,owner,skillId)*(spec.power||1);d={...d,spellAtk:d.spellAtk*mastery,physAtk:d.physAtk*mastery};
    const emitFx=(mod,x,y,opts={})=>this.spawnFx(mod,x,y,variant==='dragon'?opts:{...opts,art});
    const dir=player.flip?-1:1;
    const rig=getMountRig(state.awakenedTimer>0?'none':state.activeMount,player.animTime,player.flip,player.animState);
    const origin=context.origin|| (heroForm(state)==='dragon'?dragonSkillOrigin(player):paintedAssetsReady()?paintedSkillOrigin({...player,race:heroRace(state).id,raceForm:heroForm(state)},rig):skillReleaseOrigin(skillId,{...player,x:player.x+rig.rider.x},rig.rider.y));
    if (skillId === "fireball") {
      const aim=projectileAim(origin,dir,world.enemies,215);
      const fxInst = createFx(fireballFx, { x: origin.x, y: origin.y, flip: player.flip, seed: this.nextSeed() });
      this.projectiles.push({
        type: "fireball",art,ownerKind:context.owner||player.ownerKind||'hero',
        spawnAge: this.releaseAge,
        x: origin.x,
        y: origin.y,
        vx: aim.vx,
        vy: aim.vy,
        dmg: d.spellAtk * 1.65,
        aoe: spec.aoe??38,
        hitSet: new Set(),
        life: 1.5,
        fxInst
      });
      return true;
    }

    if (skillId === "icelance") {
      const aim=projectileAim(origin,dir,world.enemies,245);
      for (const vyOff of Array.from({length:spec.shots??3},(_,i)=>(i-((spec.shots??3)-1)/2)*28)) {
        const fxInst = createFx(iceLanceFx, { x: origin.x, y: origin.y, flip: player.flip, seed: this.nextSeed() });
        this.projectiles.push({
          type: "icelance",art,ownerKind:context.owner||player.ownerKind||'hero',
          spawnAge: this.releaseAge,
          x: origin.x,
          y: origin.y,
          vx: aim.vx,
          vy: aim.vy+vyOff,
          dmg: d.spellAtk * 1.15,
          pierce: true,
          slow: spec.slow??3.0,
          hitSet: new Set(),
          life: 1.3,
          fxInst
        });
      }
      return true;
    }

    if (skillId === "lightning") {
      if(owner==='hero')return startRacialAura(this,player,state,world,d.spellAtk,!!context.echo);
      emitFx(chainLightFx, origin.x, origin.y, { flip: player.flip });
      const targets = world.enemies
        .filter(e => Math.hypot(e.x - player.x, e.y - player.y) < 220)
        .sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y))
        .slice(0, spec.targets??4);
      targets.forEach((e, idx) => {
        this.castBeams.push({art,x1:origin.x,y1:origin.y,x2:e.x,y2:e.y-16,life:.20,total:.20});
        const before=e.hp;this.damageEnemy(e, d.spellAtk * (1.85 - idx * 0.15), state, world, player);if(spec.slow)e.slowTimer=Math.max(e.slowTimer||0,spec.slow);if(spec.leech&&state.hp>0)state.hp=Math.min(state.derived.maxHp,state.hp+Math.floor(Math.max(0,before-e.hp)*spec.leech));
      });
      return true;
    }

    if (skillId === "clones") {
      if(owner==='hero'&&variant!=='slime'){
        const targets=world.enemies.filter(e=>e.hp>0&&Math.hypot(e.x-player.x,e.y-player.y)<(variant==='dragon'?145:220)).sort((a,b)=>Math.hypot(a.x-player.x,a.y-player.y)-Math.hypot(b.x-player.x,b.y-player.y));
        emitFx(magicCircleFx,player.x,player.y-22,{art,size:variant==='dragon'?170:100});
        for(const e of targets.slice(0,variant==='demon'?3:targets.length)){const before=e.hp;this.damageEnemy(e,d.spellAtk*(variant==='dragon'?2.4:2),state,world,player);if(variant==='dragon'){e.x=Math.max(24,Math.min(WORLD_W-24,e.x+(e.x<player.x?-1:1)*(e.isBoss?12:48)));}else{const actual=Math.max(0,before-Math.max(0,e.hp));if(state.hp>0)state.hp=Math.min(state.derived.maxHp,state.hp+Math.floor(actual*.3));emitFx(magicCircleFx,e.x,e.y-20,{art});}}
        return true;
      }
      this.clones=[];
      for (const offX of (spec.cloneCount===1?[26]:[-26,26])) {
        const cx = Math.max(24, Math.min(WORLD_W - 24, player.x + offX));
        emitFx(poofFx, cx, player.y, {});
        this.clones.push({ art:heroSkillArt('clones',variant),x: cx, y: player.y, flip: player.flip, timer: 5.5, life:5.5,ownerKind:'hero', attackCd: 0.4, spawnAge:this.releaseAge, animT: 0 });
      }
      addLog(state, `Triệu hồi ${this.clones.length} bản sao bằng ${spec.name||'Phân thân'} trong 5,5s, dùng kỹ năng đã mở của sư phụ.`);
      return true;
    }

    if (skillId === "dash") {
      emitFx(blinkOutFx, player.x, player.y, { flip: player.flip });
      player.animState = "dash";
      player.animTimer = 0.25;
      player.invulnTimer = spec.invuln??0.5;
      player.ghosts.push({ x: player.x, y: player.y, flip: player.flip, alpha: 0.7 });
      player.x = Math.max(20, Math.min(WORLD_W - 20, player.x + dir * (spec.distance??92)));
      player.ghosts.push({ x: player.x - dir * 38, y: player.y, flip: player.flip, alpha: 0.5 });
      emitFx(blinkInFx, player.x, player.y, { flip: player.flip });
      return true;
    }

    if (skillId === "meteor") {
      emitFx(magicCircleFx, player.x, Math.min(GROUND_Y, player.y), {});
      for (let i = 0; i < (spec.count??6); i++) {
        const tx = Math.max(80, Math.min(WORLD_W - 80, player.x + dir * (35 + i * 52) + (Math.random() * 34 - 17)));
        emitFx(meteorFx, tx, GROUND_Y, {});
        this.meteorStrikes.push({ art,x: tx, y: GROUND_Y, delay: 0.62, dmg: d.spellAtk * 2.15,ownerKind:context.owner||player.ownerKind||'hero', triggered: false, spawnAge:this.releaseAge });
      }
      return true;
    }

    if (skillId === "blackhole") {
      const bx = Math.max(60, Math.min(WORLD_W - 60, player.x + dir * 105));
      const by = player.y;
      const bhFx = createFx(blackHoleFx, { x: bx, y: by, seed: this.nextSeed() });
      this.blackHoles.push({ art,pull:spec.pull??1,mpGain:spec.mpGain||0,x: bx, y: by, timer: spec.duration??4.0, spawnAge:this.releaseAge, tickCd: 0.4,ownerKind:context.owner||player.ownerKind||'hero', dmg: d.spellAtk * 0.75, fxInst: bhFx });
      return true;
    }

    if (skillId === "awaken") {
      state.awakenedTimer = 20.0;
      state.heroTransformFlash=.7;
      activateDiscipleRage(state);
      recalcVitality(state, false);
      state.mp = state.derived.maxMp;
      emitFx(magicCircleFx, player.x, player.y, {});
      emitFx(blessingFx, player.x, player.y, {});
      addLog(state,heroRace(state).awakening+(heroRace(state).id==='dragon'?"! ×2 sát thương đấm, kỹ năng và phòng thủ trong 20s.":"! Hồi MP và tăng sức mạnh trong 20s."));
      return true;
    }

    return false;
  }

  damageEnemy(e, rawDmg, state, world, player,ownerKind=player?.ownerKind||'hero') {
    if (!e || e.hp <= 0) return;
    const attackerLevel=ownerKind==='ifrit'?state.disciple.level:ownerKind==='zegion'?state.secondDisciple.level:state.level;if(e.isBoss&&!bossEligible(Math.max(state.level,attackerLevel),world.province,e)){if(Date.now()-(state.bossLevelWarning||0)>3000){state.bossLevelWarning=Date.now();addLog(state,'Cao hơn boss quá 5 cấp: không thể gây sát thương hoặc nhận chiến lợi phẩm.');}return;}
    e.lastCombatAt=Date.now();e.engaged=true;state.combatAt=Date.now();
    const d = state.derived;
    const isCrit = Math.random() < d.critRate;
    const dmg = Math.min(99999,Math.max(1, Math.floor(rawDmg * (isCrit ? 1.85 : 1) * (0.93 + Math.random() * 0.14))));
    e.hp -= dmg;
    e.hitFlash = 0.16;

    if (isCrit) {
      this.spawnFx(critNumFx, e.x, e.y - 24, { text: `${dmg}!`, label: "CRIT",targetId:e.uid,merge:state.gameSettings?.compactEffects!==false });
    } else {
      this.spawnFx(damageNumFx, e.x, e.y - 20, { text: `-${dmg}`,targetId:e.uid,merge:state.gameSettings?.compactEffects!==false });
    }

    if (e.hp <= 0) {
      this.handleEnemyKilled(e, state, world, player,ownerKind);
    }
  }

  handleEnemyKilled(e, state, world, player,ownerKind='hero') {
    const dropsBefore91=world.drops?.length||0;
    world.enemies = world.enemies.filter(x => x !== e);
    state.kills += 1;
    recordProvinceKill96(state,world.province?.id,e.isBoss&&!e.isRecruitBoss);
    state.firstBossLoot??={};const bossKey=e.isRecruitBoss?'vex-'+e.vexStage:world.province?.id;const firstBoss=e.isBoss&&!state.firstBossLoot[bossKey];const firstBonus=firstBoss?1.5:1;if(firstBoss)state.firstBossLoot[bossKey]=true;
    const petDrop=rollPetDrop(state,()=>Math.random()/((e.isBoss?1.5:1)*firstBonus));if(petDrop)world.spawnDrop(e.x,e.y-8,"pet",petDrop,petDrop.name+" ["+petDrop.tier+"]");
    if (e.isBoss) {state.bossKills += 1;recordMapBossVictory(state,world.province.id,e);}

    const pet = getActivePet(state);
    const goldMul = 1;
    const goldGain=Math.max(1,Math.floor((Number(e.gold)||1)*goldMul));

    if(Math.random()/firstBonus<(e.isBoss?DROP_RATES.bossGold:DROP_RATES.gold))world.spawnDrop(e.x,e.y,"gold",goldGain,`${goldGain}V`);
    if(Math.random()/firstBonus<(e.isBoss?DROP_RATES.bossGear:DROP_RATES.gear))world.spawnDrop(e.x,e.y,"gear",rollGear({...world.province,minLevel:e.level||world.province?.minLevel}),"Trang bị");
    if(Math.random()/firstBonus<(e.isBoss?DROP_RATES.bossXpScroll:DROP_RATES.xpScroll))world.spawnDrop(e.x,e.y,"xpScroll",1,"Cuộn EXP");
    if (Math.random()/firstBonus < (e.isBoss ? DROP_RATES.bossStone : DROP_RATES.stone)) {
      const tier=Math.min(9,1+Math.floor((e.level||world.province?.minLevel||1)/15)+(e.isBoss?1:0));world.spawnDrop(e.x+8,e.y,'stone',e.isBoss?3:1,(e.isBoss?'3 ':'')+'Đá Lv.'+tier);if(world.drops?.length)world.drops.at(-1).stoneTier=tier;
    }
    if (e.isBoss && Number.isInteger(e.jewel) && !state.inventory.jewels[e.jewel] && Math.random()<DROP_RATES.jewel) {
      world.spawnDrop(e.x - 8, e.y, "jewel", e.jewel, `Ngọc ${e.jewel + 1}`);
    }
    if (Math.random()/firstBonus < (e.isBoss?DROP_RATES.bossDiamond:DROP_RATES.diamond)) {
      world.spawnDrop(e.x + 12, e.y - 8, "diamond", e.isBoss?2:1, e.isBoss?"2 KC":"1 KC");
    }

    const attackerLevel=ownerKind==='ifrit'?state.disciple.level:ownerKind==='zegion'?state.secondDisciple.level:state.level,relativeXp=relativeMonsterXp(e.level||world.province?.minLevel||1,attackerLevel);const reward=killXpAward(Math.max(1,Math.floor(e.exp*relativeXp+1e-9)),ownerKind);if(reward.companion)grantCompanionXP(state,reward.companion,ownerKind);
    const leveled = grantExp(state,reward.hero);
    addLog(state,`+${reward.hero} XP · ${(world.drops?.length||0)>dropsBefore91?'Chiến lợi phẩm rơi tại vị trí quái; đi tới để nhặt.':'Quái không rơi vật phẩm lần này.'}`);
    if(e.encounterId){
      if(state.vexShared&&typeof window!=='undefined'){state.vexPending??=[];state.vexPending.push(e.encounterId);window.dispatchEvent(new CustomEvent('vex-defeat',{detail:{id:e.encounterId,stage:e.vexStage}}));}
      else {const outcome=defeatVexEncounter(state.vexWorld,e.encounterId,e.vexStage);if(outcome.completed){const result=awardVexCompanion(state,outcome.companionId);state.lastRecruitResult=result;addLog(state,result.duplicate?'Đã có '+result.name+': nhận 1 vé đổi đệ tử.':'Đã hạ Super Vex và nhận '+result.name+'!');}else if(outcome.transformed)addLog(state,e.name+' đã hóa Super Vex! Hạ dạng này để nhận đệ tử.');syncVexMap(state,world);saveState(state);}
    }

    if (leveled > 0) {
      this.triggerLevelUp(player.x, player.y);
    }

    saveRewards91(state);
    this.spawnFx(smallExplFx, e.x, e.y - 10, {art:'impact',size:16});
  }

  update(dt, player, state, world) {
    updateRacialAuras(this,dt,player,state,world);
    for(const beam of this.castBeams)beam.life-=dt;this.castBeams=this.castBeams.filter(b=>b.life>0);
    this.pendingCasts=this.pendingCasts.filter(cast=>{
      if(cast.provinceId!==world.province.id || cast.actionToken!==player.actionToken || state.hp<=0)return false;
      cast.remaining-=dt;if(cast.remaining>1e-8)return true;
      this.releaseAge=Math.max(0,-cast.remaining);
      this.releaseSkill(cast.skillId,player,state,world,cast.derived);
      this.releaseAge=undefined;return false;
    });
    // Resolve the hit at the contact pose, after anticipation. Cancel interrupted/travelled punches.
    this.pendingMelee = this.pendingMelee.filter(hit => {
      if(hit.provinceId !== world.province.id || hit.actionToken !== player.actionToken || state.hp <= 0) return false;
      hit.remaining -= dt;
      if(hit.remaining > 1e-8) return true;
      const hx=player.x+(hit.handOffset?.x??hit.dir*18),hy=player.y+(hit.handOffset?.y??-16);
      for(const enemy of [...world.enemies]) {
        if(Math.abs(enemy.x-hx)<42 && (hit.handOffset?Math.abs(enemy.y-16-hy):Math.abs(enemy.y-player.y))<36)
          {this.spawnFx(hitSparkFx,enemy.x,enemy.y-16,{height:12});this.damageEnemy(enemy, hit.damage*skillPower(state,'hero','basic'), state, world, player);}
      }
      return false;
    });
    for (const k of Object.keys(this.cooldowns)) {
      if (this.cooldowns[k] > 0) this.cooldowns[k] = Math.max(0, this.cooldowns[k] - dt);
    }

    for(const item of this.fxList){item.age=(item.age||0)+(item.firstStep??dt);item.inst.update(item.firstStep??dt);delete item.firstStep;}
    this.fxList = this.fxList.filter(item => !item.inst.done());

    for (const p of this.projectiles) {
      const step=p.spawnAge??dt;delete p.spawnAge;
      p.life -= step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.fxInst.options.x = p.x;
      p.fxInst.options.y = p.y;
      p.fxInst.update(step);

      for (const e of [...world.enemies]) {
        if (p.hitSet.has(e.uid)) continue;
        if (Math.abs(e.x - p.x) < 26 && Math.abs((e.y - 16) - p.y) < 26) {
          p.hitSet.add(e.uid);
          if (p.slow) e.slowTimer = p.slow;
          this.damageEnemy(e, p.dmg, state, world, player,p.ownerKind);
          if (p.type === "fireball") {
            this.spawnFx(smallExplFx, p.x, p.y + 12, {});
            for (const other of [...world.enemies]) {
              if (other !== e && Math.hypot(other.x - p.x, (other.y - 14) - p.y) < p.aoe) {
                this.damageEnemy(other, p.dmg * 0.65, state, world, player,p.ownerKind);
              }
            }
            p.life = 0;
            break;
          }
          if (p.type === "icelance") {
            this.spawnFx(freezeFx, e.x, e.y, {});
          }
        }
      }
    }
    this.projectiles = this.projectiles.filter(p => p.life > 0 && p.x > -40 && p.x < WORLD_W + 40);

    for (const m of this.meteorStrikes) {
      m.delay -= m.spawnAge??dt;delete m.spawnAge;
      if (!m.triggered && m.delay <= 0) {
        m.triggered = true;
        for (const e of [...world.enemies]) {
          if (Math.abs(e.x - m.x) < 56) {
            this.damageEnemy(e, m.dmg, state, world, player,m.ownerKind);
          }
        }
      }
    }
    this.meteorStrikes = this.meteorStrikes.filter(m => !m.triggered);

    for (const bh of this.blackHoles) {
      const step=bh.spawnAge??dt;delete bh.spawnAge;
      bh.timer -= step;
      bh.tickCd -= step;
      bh.fxInst.update(step);
      for (const e of world.enemies) {
        const dx = bh.x - e.x, dy = bh.y - e.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 165 && dist > 6) {
          e.x += (dx / dist) * 85 * step * (bh.pull??1);
          e.y += (dy / dist) * 70 * step * (bh.pull??1);
        }
      }
      if (bh.tickCd <= 0) {
        bh.tickCd = 0.65;
        for (const e of [...world.enemies]) {
          if (Math.hypot(e.x - bh.x, e.y - bh.y) < 62) {
            const before=e.hp;this.damageEnemy(e, bh.dmg, state, world, player,bh.ownerKind);if(bh.mpGain&&before>e.hp)state.mp=Math.min(state.derived.maxMp,state.mp+bh.mpGain);
          }
        }
      }
      if (bh.timer <= 0) {
        this.spawnFx(smallExplFx, bh.x, bh.y, bh.art?.includes('-')?{art:bh.art}:{});
        for (const e of [...world.enemies]) {
          if (Math.hypot(e.x - bh.x, e.y - bh.y) < 76) {
            this.damageEnemy(e, bh.dmg * 2.4, state, world, player,bh.ownerKind);
          }
        }
      }
    }
    this.blackHoles = this.blackHoles.filter(bh => bh.timer > 0);

    this.clones=updateEchoes(dt,this.clones,'hero',state,world,this);
    if(this.queuedSkill){const queued=this.queuedSkill;queued.ttl-=dt;
      if(queued.ttl<=0||state.hp<=0||queued.provinceId!==world.province.id||queued.actionToken!==player.actionToken)this.queuedSkill=null;
      else if(player.animTimer<=0){this.queuedSkill=null;this.castSkill(queued.skillId,player,state,world);}
    }
  }

  collectDrop(drop, state, world) {
    if(!world.drops.includes(drop))return;
    const pet=getActivePet(state);if(grantPetXP(pet,drop.type==="gold"?60:100))recalcVitality(state,false);
    world.drops = world.drops.filter(d => d !== drop);
    if(drop.type==="pet"){const found=receivePetDrop(state,drop.value);if(found){recalcVitality(state,false);addLog(state,`Nhặt được pet ${found.name} [${found.tier}]!`);}} else if (drop.type === "gold") {
      state.gold += Math.floor(drop.value*(1+petBonuses(pet).gold));
    } else if(drop.type==='gear'){state.gearBag??=[];state.gearSerial=(state.gearSerial||0)+1;state.gearBag.push({...drop.value,uid:"gear_"+Date.now()+"_"+state.gearSerial});addLog(state,"Nhặt được "+drop.value.name);
    } else if(drop.type==='xpScroll'){state.inventory.xpScrolls=(state.inventory.xpScrolls||0)+drop.value;
    } else if (drop.type === "stone") {
      if((drop.stoneTier||1)===1)state.inventory.stones+=drop.value;else{state.inventory.stoneTiers??={};state.inventory.stoneTiers[drop.stoneTier]=(state.inventory.stoneTiers[drop.stoneTier]||0)+drop.value;}
    } else if (drop.type === "diamond") {
      state.diamonds += drop.value;
    } else if (drop.type === "jewel") {
      state.inventory.jewels[drop.value] = true;
      addLog(state, ` Nhặt được ${DRAGON_JEWELS[drop.value]}!`);
    }
    saveRewards91(state);
  }
}
