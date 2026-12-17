import {mapBossProfile} from './bossBalance.js';
import {HUB_MAPS} from './villageNPCs.js';
import {PROVINCES} from './data/provinces.js';
import {COMPANION_CATALOG,ensureCollection,equipCompanion} from './companionCatalog.js';
export const VEX_RULES=Object.freeze({initialCount:3,respawnMs:15*60*1000,normalHp:12000,superHp:36000});
export function vexStats(mapId,stage,level){const lv=Math.min(99,Math.max(30,level||PROVINCES.find(p=>p.id===mapId)?.minLevel||30)),superForm=stage==='super',base=mapBossProfile({minLevel:lv});return{hp:base.hp*(superForm?4:2),atk:Math.ceil(base.atk*(superForm?2.2:1.5)),exp:base.exp*(superForm?8:4),gold:base.gold*(superForm?4:2)};}

const IDS=Object.keys(COMPANION_CATALOG);
const pick=(items,rng)=>items[Math.min(items.length-1,Math.floor(rng()*items.length))];
export function vexName(e){return `${e.stage==='super'?'Super Vex':'Vex'} ${e.serial}`;}
function announce(w,e,now){const map=PROVINCES.find(p=>p.id===e.mapId);w.messages.unshift({id:++w.messageSerial,author:'VEX',at:now,text:`${vexName(e)} hiện đang xuất hiện ở ${map?.name||e.mapId}. Hãy tìm kiếm và đánh bại nó để rước đệ tử nhé!`});w.messages=w.messages.slice(0,100);}
export function spawnVexEncounter(w,now=Date.now(),rng=Math.random){const occupied=new Set(w.encounters.filter(e=>e.stage!=='cooldown').map(e=>e.mapId));const eligible=PROVINCES.filter(p=>!HUB_MAPS.includes(p.id)),free=eligible.filter(p=>!occupied.has(p.id));const map=pick(free.length?free:eligible,rng),serial=w.nextSerial++;const e={id:`vex_${serial}`,serial,mapId:map.id,stage:'normal',companionId:pick(IDS,rng),level:Math.min(99,Math.max(30,map.minLevel||30)),hp:vexStats(map.id,'normal').hp,maxHp:vexStats(map.id,'normal').hp,balanceVersion:5,x:1080+rng()*550,spawnedAt:now,readyAt:0,revision:0};w.encounters.push(e);announce(w,e,now);return e;}
export function createVexWorld(now=Date.now(),rng=Math.random,count=VEX_RULES.initialCount){const w={respawnMs:VEX_RULES.respawnMs,version:2,nextSerial:1,messageSerial:0,messages:[],encounters:[]};for(let i=0;i<count;i++)spawnVexEncounter(w,now,rng);return w;}
export function tickVexWorld(w,now=Date.now(),rng=Math.random){
 if((w.version||1)<2){w.version=2;w.encounters.sort((a,b)=>(b.stage==='super')-(a.stage==='super'));w.encounters=w.encounters.slice(0,VEX_RULES.initialCount);w.messages=[];for(const e of w.encounters)if(e.stage!=='cooldown')announce(w,e,now);}

 for(const e of w.encounters)if(HUB_MAPS.includes(e.mapId)||e.mapId==='trangtrai'){const occupied=new Set(w.encounters.map(r=>r.mapId)),eligible=PROVINCES.filter(p=>!HUB_MAPS.includes(p.id)),free=eligible.filter(p=>!occupied.has(p.id));e.mapId=pick(free.length?free:eligible,rng).id;e.x=1080+rng()*550;if(e.stage!=='cooldown')announce(w,e,now);}
for(const e of w.encounters)if((e.balanceVersion||0)<5&&e.stage!=='cooldown'){const hp=vexStats(e.mapId,e.stage,e.level).hp;e.hp=Math.max(1,Math.ceil(hp*e.hp/e.maxHp));e.maxHp=hp;e.balanceVersion=5;}
for(const e of w.encounters)if(e.stage!=='cooldown'&&now-Math.max(e.spawnedAt??now,e.lastCombatAt||0)>=1800000){e.stage='cooldown';e.hp=0;e.readyAt=now+VEX_RULES.respawnMs;e.revision++;}
for(const e of [...w.encounters])if(e.stage==='cooldown'&&now>=e.readyAt){w.encounters=w.encounters.filter(v=>v!==e);spawnVexEncounter(w,now,rng);}return w;}
export function defeatVexEncounter(w,id,stage,now=Date.now()){const e=w.encounters.find(e=>e.id===id);if(!e||e.stage!==stage||stage==='cooldown')return{ok:false};e.revision++;if(stage==='normal'){e.stage='super';e.spawnedAt=now;e.hp=e.maxHp=vexStats(e.mapId,'super',e.level).hp;announce(w,e,now);return{ok:true,transformed:true,id,companionId:e.companionId};}e.stage='cooldown';e.hp=0;e.readyAt=now+([900000,1800000].includes(w.respawnMs)?w.respawnMs:VEX_RULES.respawnMs);return{ok:true,completed:true,id,companionId:e.companionId};}
export function awardVexCompanion(state,id){ensureCollection(state);const record=state.companionRoster[id];if(!record)return{success:false};if(record.owned){state.companionTickets??={};state.companionTickets.exchange=(state.companionTickets.exchange||0)+1;return{success:true,id,name:COMPANION_CATALOG[id].name,duplicate:true};}record.owned=true;let slot=null;if(!state.disciple.unlocked)slot='ifrit';else if(!state.secondDisciple.unlocked)slot='zegion';if(slot)equipCompanion(state,id,slot);return{success:true,id,name:COMPANION_CATALOG[id].name,slot};}
export function vexEnemy(record){return{uid:`${record.id}_${record.stage}`,encounterId:record.id,vexStage:record.stage,escortId:record.companionId,name:vexName(record),fx:record.stage==='super'?'super-vex':'vex',isBoss:true,isRecruitBoss:true,level:record.level||Math.min(99,Math.max(30,PROVINCES.find(p=>p.id===record.mapId)?.minLevel||30)),isFlying:false,jewel:null,x:record.x,y:232,homeX:record.x,vy:0,hp:record.hp,maxHp:record.maxHp,atk:vexStats(record.mapId,record.stage,record.level).atk,exp:vexStats(record.mapId,record.stage,record.level).exp,gold:vexStats(record.mapId,record.stage,record.level).gold,flip:true,hitFlash:0,slowTimer:0,attackCd:2,seed:record.serial,animTime:0,animState:'idle',telegraph:0,pulseCd:4,escort:{x:record.x+60,y:232,attackCd:2,animTime:0,animState:'idle'}};}
export function syncVexMap(state,world,now=Date.now()){
 state.vexWorld??=createVexWorld(now);if(!state.vexShared)tickVexWorld(state.vexWorld,now);
 const records=state.vexWorld.encounters.filter(e=>!HUB_MAPS.includes(world.province.id)&&!world.province.isFarm&&e.mapId===world.province.id&&e.stage!=='cooldown'&&!state.vexPending?.includes(e.id));
 for(const e of world.enemies.filter(e=>e.encounterId)){const record=records.find(r=>r.id===e.encounterId&&r.stage===e.vexStage);if(record){record.hp=Math.max(1,e.hp);record.x=e.x;}}
 world.enemies=world.enemies.filter(e=>!e.encounterId||records.some(r=>r.id===e.encounterId&&r.stage===e.vexStage));
 for(const record of records)if(!world.enemies.some(e=>e.encounterId===record.id&&e.vexStage===record.stage))world.enemies.push(vexEnemy(record));
}
