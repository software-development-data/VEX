const roundStat=n=>Math.round(n*100)/100;
import {racialBase,migrateHeroPotential} from './heroProgression.js';
import {ensureFarmSystems} from './farmSystems.js';
import {gearBonuses} from './lootEconomy.js';
import {heroRace} from './heroRaces.js';
import {activeMountBonuses} from './mountProgression.js';
import {heroGrowth} from './levelGrowth.js';
import {petBonuses} from './petProgression.js';
import {heroXpCurve} from './balance.js';
import {ensureCompanionProgression,grantCompanionXP} from './companionProgression.js';
import {ensureZegion} from './zegion.js';
import {ensureTransformations} from './transformations.js';
import { getEvolution } from "./evolution.js";
// Trạng thái Game Toàn Cục - Làng Phù Thủy (Stat Cap 99, EXP n^2.5, Anti-Cheat Farm Signature, Waypoints 34 Tỉnh)

import { ACADEMIES, HERBS, PETS_CATALOG, MARKET_ITEMS_BASE, MARKET_TAX } from "./data/items.js";
import { getProvince } from "./data/provinces.js";

export const STAT_CAP = 99;
const SAVE_KEY = "lang_phu_thuy_pixelfx_v1";
const SECRET_SALT = "LPT_34_LINH_TINH_ANTI_F12_SALT_2026";

export function expForNextLevel(level) {
  return heroXpCurve(level);
}

// Hash kiểm tra toàn vẹn dữ liệu chống sửa localStorage / đồng hồ F12
export function signValue(payloadStr) {
  let h = 2166136261;
  const full = payloadStr + "|" + SECRET_SALT;
  for (let i = 0; i < full.length; i++) {
    h ^= full.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

export function createInitialState(config = {}) {
  const academyId = config.academy || "hoa";
  const acad = ACADEMIES[academyId] || ACADEMIES.hoa;
  const nowSec = Math.floor(Date.now() / 1000);

  const stats = {STR:0,AGI:0,VIT:0,INT:0,SPI:0};

  const plots = Array.from({ length: 6 }, (_, idx) => ({
    id: idx,
    step: 0, // 0..7 (8 bước)
    herbId: null,
    plantedAt: 0,
    lastActionAt: nowSec,
    watered: false,
    fertilized: false,
    bugged: false,
    trapType: idx === 0 ? "bua_cam" : null, // Mặc định ô 0 có Bẫy Bùa Cạm mẫu
    sig: ""
  }));
  plots.forEach(p => { p.sig = computePlotSig(p); });

  const state = {
    server: config.server || "Vũ Trụ 1: Thăng Long",
    playerName: config.name || "Tiểu Phù Thủy",
    academy: academyId,
    heroRace:heroRace(config.heroRace).id,
    hat: config.hat || "witch",
    level: 1,
    exp: 0,
    potentialVersion:55,
    statPoints: 0,
    stats,
    gold: 8500,
    diamonds: 35,
    provinceId: "hanoi",
    visitedProvinces: ["hanoi"], // Chạm Cột Đá Linh Mạch để mở khóa Xanh
    hp: 320,
    mp: 180,
    awakenedTimer: 0,

    // Hành trang & nguyên liệu
    inventory: {
      stones: 12,
      herbs: { huyet_nguyet: 1, nam_tim: 0, hoa_bang: 0 },
      seeds: { huyet_nguyet: 3, nam_tim: 2, hoa_bang: 1 },
      traps: { bua_cam: 2, linh_cau_bua: 1 },
      jewels: [false, false, false, false, false, false, false],
      potionsHp: 8,
      potionsMp: 8
    },

    // Trang bị & Cường hóa (+0 .. +9)
    equip: {
      staff: 0,
      robe: 0,
      hat: 0,
      ring: 0
    },

    // Thú cưỡi (Mặt Đất / Trên Không / Đại Dương / Thần Thoại)
    ownedMounts: ["none"],
    activeMount: "none",

    // Pet & Trùng Ôn
    pets: [],
    activePetUid: null,
    luck: 0,
    questClaims: [],

    // Đệ tử AI 4 chế độ + Hợp thể
    disciple: {
      name: "Ifrit",
      unlocked: false,
      characterId:"ifrit",
      level: 1,
      mode: "attack", // attack | defend | follow | rest
      autoLoot: true,
      autoHealHpPct: 45,
      autoHealMpPct: 35,
      intimacy: 40,
      fusionTimer: 0,
      fusionCooldown: 0,
      rageTimer:0,rageCooldown:0,formFlash:0
    },

    secondDisciple:{name:'Zegion',characterId:'zegion',unlocked:false,level:1,mode:'attack'},

    // Vườn Linh Thảo 8 Bước & Anti-Cheat Clock
    farm: {
      plots,
      lastServerTick: nowSec,
      thiefCatches: 0,
      finesCollected: 0,
      guardPetEnabled: true
    },

    // Chợ Phù Thủy (Sạp Hàng Tự Do)
    market: {
      listings: generateNpcMarketListings(),
      myListings: [],
      totalTaxPaidGold: 0,
      totalTaxPaidDiamond: 0
    },

    // Thống kê chiến đấu & nhật ký
    kills: 0,
    bossKills: 0,
    revivedUsedInMap: false,
    antiCheatWarnings: 0,
    logs: [
      "Chào mừng đến với Làng Phù Thủy — Huyền Tích 34 Linh Tỉnh!",
      "Mẹo: Chạy tới Cột Đá Linh Mạch ở mỗi tỉnh để chuyển Waypoint từ Vàng sang Xanh."
    ]
  };

  ensureFarmSystems(state);
  recalcVitality(state, true);
  return state;
}

export function computePlotSig(plot) {
  return signValue(`${plot.id}:${plot.step}:${plot.herbId || ""}:${plot.plantedAt}:${plot.lastActionAt}:${plot.watered ? 1 : 0}:${plot.bugged ? 1 : 0}`);
}

export function verifyPlotSig(plot) {
  return plot.sig === computePlotSig(plot);
}

export function generateNpcMarketListings() {
  return MARKET_ITEMS_BASE.filter(item=>item.type!=='petEgg').map((item, idx) => ({
    uid: "mkt_npc_" + idx,
    seller: idx % 2 === 0 ? "Lão Pháp Sư Chợ Bưởi" : "Thương Nhân Cố Đô",
    isPlayer: false,
    ...item,
    price: item.basePrice,
    taxRate: MARKET_TAX[item.currency]
  }));
}

export function getActivePet(state) {
  return state.pets.find(p => p.uid === state.activePetUid) || null;
}

export function computeDerivedStats(state) {
  migrateHeroPotential(state);
  const s = state.stats;for(const k of ['STR','AGI','VIT','INT','SPI'])s[k]=Math.max(0,Math.min(99,Math.floor(s[k]||0)));
  const bonuses=petBonuses(getActivePet(state));
  const pet = getActivePet(state);
  const allMul = 1 + (pet?.allStatsPct || 0) + (state.disciple.fusionTimer > 0 ? 0.35 : 0);
  const gear=gearBonuses(state);
  const maxEquipLv=Math.min(9,Math.max(...Object.values(state.equip),...Object.values(state.wornGear||{}).filter(Boolean).map(g=>g.enhance||0)));

  const training=Math.min(.18,Object.values(state.skillMastery||{}).reduce((n,r)=>n+Math.max(0,(r.level||1)-1)*.0025,0));
  const growth=0,base=racialBase(state);
  const str = Math.floor((s.STR+growth));
  const agi = Math.floor((s.AGI+growth));
  const vit = Math.floor((s.VIT+growth));
  const intel = Math.floor((s.INT+growth));
  const spi = Math.floor((s.SPI+growth));

  const maxHp = roundStat(((base.hp+gear.hp)*(1+vit*.01))*(1+bonuses.hp)*allMul);
  const maxMp = roundStat(((base.mp+gear.mp)*(1+(intel+spi)*.01))*(1+bonuses.mp)*allMul);

  const physAtk = roundStat((base.attack+gear.attack)*(1+str*.01));
  const spellAtk = roundStat((base.attack+gear.spell)*(1+(intel+spi*.25)*.01));
  const dragonAwakened=state.awakenedTimer>0&&heroRace(state).id==='dragon';
  const def = roundStat(((base.def+gear.def)*(1+vit*.01))*(1+(pet?.defBonus||0))*allMul)*(dragonAwakened?2:1);

  const critRate = Math.min(0.09, base.crit+agi*.0005 + (pet?.critBonus || 0) + bonuses.crit+gear.crit);
  const dodgeRate = Math.min(0.09, 0.03 + agi * 0.0005);
  const moveSpeed = 76 + agi * 0.28 + (state.awakenedTimer > 0 ? 22 : 0);
  const castSpeedMul = 1 + agi * 0.0025 + (state.awakenedTimer > 0 ? 0.3 : 0);

  const awakenMul = state.awakenedTimer > 0 && !dragonAwakened ? 1.65 : 1;
  const petAtkMul = 1 + (pet?.atkBonus || 0) + (pet?.spellBonus || 0);
  const finalSpellAtk = roundStat(spellAtk * (1+training)*awakenMul * petAtkMul*(1+bonuses.damage)*allMul)*(dragonAwakened?2:1);
  const finalPhysAtk = roundStat(physAtk * (1+training)*awakenMul * (1 + (pet?.atkBonus || 0))*(1+bonuses.damage)*allMul)*(dragonAwakened?2:1);

  return {
    str, agi, vit, intel, spi,
    maxHp:Math.min(999999,maxHp), maxMp:Math.min(999999,maxMp), physAtk:Math.min(999,finalPhysAtk), spellAtk:Math.min(999,finalSpellAtk), def:Math.min(99,def),
    critRate, dodgeRate, moveSpeed:Math.min(76*1.99,moveSpeed), castSpeedMul:Math.min(1.99,castSpeedMul), maxEquipLv
  };
}

export function recalcVitality(state, fillFull = false) {
  const d = computeDerivedStats(state);
  state.derived = d;
  if (fillFull) {
    state.hp = d.maxHp;
    state.mp = d.maxMp;
  } else {
    state.hp = Math.min(Math.max(0,Number.isFinite(state.hp)?state.hp:d.maxHp),d.maxHp);
    state.mp = Math.min(Math.max(0,Number.isFinite(state.mp)?state.mp:d.maxMp),d.maxMp);
  }
  return d;
}

export function allocateStat(state, key, amount = 1) {
  if (!Number.isSafeInteger(amount)||amount<=0)return {ok:false,msg:"Số điểm không hợp lệ."};
  if (!(key in state.stats)) return { ok: false, msg: "Chỉ số không hợp lệ." };
  if (state.statPoints < amount) return { ok: false, msg: "Không đủ điểm tiềm năng." };
  if (state.stats[key] >= STAT_CAP) return { ok: false, msg: `${key} đã đạt trần ${STAT_CAP} điểm!` };
  const addAmt = Math.min(amount, state.statPoints, STAT_CAP - state.stats[key]);
  state.stats[key] += addAmt;
  state.statPoints -= addAmt;
  recalcVitality(state, false);
  return { ok: true, msg: `Đã tăng +${addAmt} ${key} (${state.stats[key]}/${STAT_CAP}).` };
}

export function grantExp(state, amount) {
  const before102={level:state.level,...(state.derived||computeDerivedStats(state))};
  const oldForm = getEvolution(state.level);
  const expBonus=Math.min(.99,Math.max(0,petBonuses(getActivePet(state)).exp+activeMountBonuses(state).exp+gearBonuses(state).xp+((state.xpBoostUntil||0)>Date.now()?.25:0)));
  state.exp += Math.max(0,Math.floor(amount*(1+expBonus)));
  let leveled = 0;
  while (state.level < 120) {
    const need = expForNextLevel(state.level);
    if (state.exp >= need) {
      state.exp -= need;
      state.level += 1;
      state.statPoints += 3;
      // Companion levels use their own experience, never copy the hero level.
      leveled++;
    } else {
      break;
    }
  }
  if (leveled > 0) {
    const after102=recalcVitality(state, true);
    state.lastLevelGrowth102={from:before102.level,to:state.level,hp:roundStat(after102.maxHp-before102.maxHp),mp:roundStat(after102.maxMp-before102.maxMp),attack:roundStat(after102.physAtk-before102.physAtk),spell:roundStat(after102.spellAtk-before102.spellAtk)};
    addLog(state,`Tự tăng chỉ số: HP +${state.lastLevelGrowth102.hp} · MP +${state.lastLevelGrowth102.mp} · Công +${state.lastLevelGrowth102.attack} · Phép +${state.lastLevelGrowth102.spell}`);
    addLog(state, `Thăng cấp Lv.${state.level}! Nhận +${leveled * 3} điểm Tiềm Năng; chỉ số tăng theo tỉ lệ riêng của tộc.`);
  }
  const newForm = getEvolution(state.level);
  if (newForm.id !== oldForm.id) addLog(state, ` TIẾN HÓA: ${oldForm.name}  thành  ${newForm.name}!`);
  return leveled;
}

export function getWaypointStatus(state, province) {
  const prov = typeof province === "string" ? getProvince(province) : province;
  const levelOk = state.level >= prov.minLevel;
  const visited = state.visitedProvinces.includes(prov.id);
  if (levelOk && visited) return "green";   // Xanh: Đã lưu tọa độ & đủ cấp -> dịch chuyển ngay
  if (levelOk && !visited) return "yellow"; // Vàng: Đủ cấp nhưng chưa chạm Cột Đá Linh Mạch
  return "gray";                            // Xám: Chưa đủ cấp
}

export function addLog(state, text) {
  state.logs.unshift(`[${new Date().toLocaleTimeString("vi-VN", { hour12: false })}] ${text}`);
  if (state.logs.length > 40) state.logs.length = 40;
}

export function saveState(state) {
  try {
    const payload = JSON.stringify(state);
    const envelope = { payload, sig: signValue(payload), savedAt: Math.floor(Date.now() / 1000) };
    localStorage.setItem(SAVE_KEY, JSON.stringify(envelope));
    globalThis.vexAccountSync?.(state);
  } catch {
    // ignore storage quota errors
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const env = JSON.parse(raw);
    if (!env || !env.payload || signValue(env.payload) !== env.sig) {
      return { tampered: true };
    }
    const parsed = JSON.parse(env.payload);
    ensureFarmSystems(parsed);
    ensureTransformations(parsed);
    ensureZegion(parsed);
    ensureCompanionProgression(parsed);
    recalcVitality(parsed, false);
    return { state: parsed, tampered: false };
  } catch {
    return null;
  }
}

export function clearSavedState() {
  localStorage.removeItem(SAVE_KEY);
}
