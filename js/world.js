import {recoverEnemy} from './recovery.js';
import {mapBossProfile,mapMonsterProfile} from './bossBalance.js';
import terrainGeometry from '../assets/painted/terrain-geometry.js';
import {HUB_MAPS} from './villageNPCs.js';
import {updateRecruitBoss} from './recruitment.js';
// Thế Giới 2D Side-Scrolling Platformer (Phong Cách Ngọc Rồng Online)
// Bản đồ ngang 1920x270 có Trọng lực, Bệ đá tầng cao, Quái bay & Quái mặt đất, Cổng Trái/Phải & Cột Đá Linh Mạch

import { getProvince, getRegion } from "./data/provinces.js";

export const WORLD_W = 1920;
export const WORLD_H = 270;
export const GROUND_Y = 232;
export const GRAVITY = 560; // px/s^2
export const MONOLITH_X = 960;
export const MONOLITH_Y = GROUND_Y; // Neo đá dịch chuyển trên mặt đất
export const LEFT_PORTAL_X = 52;
export const LEFT_PORTAL_Y = GROUND_Y;
export const PORTAL_X = 1860;
export const PORTAL_Y = GROUND_Y;

// Every platform has a painted foundation at GROUND_Y and a matching landing surface.
export const PLATFORMS=[];
export function provincePlatforms(id){
 if(id==='trangtrai')return [];
 const groups={cave:['ninhbinh','tuyenquang','langson','thanhhoa'],wood:['bacninh','hungyen','thainguyen','laocai','dienbien','lamdong'],karst:['quangninh','phutho','caobang','sonla','laichau','tayninh','angiang'],citadel:['hue'],volcano:['gialai','daklak','quangngai'],roof:['dongnai'],dock:['dongthap','vinhlong','cantho','camau'],coast:['haiphong','nghean','hatinh','khanhhoa']};
 const style=HUB_MAPS.includes(id)?'stone':Object.keys(groups).find(k=>groups[k].includes(id))||'stone',g=terrainGeometry[style];
 const positions=HUB_MAPS.includes(id)?[[1120,160],[1500,140]]:[[600,125],[1120,150],[1510,130]];
 const layout=positions.map(([x,w])=>({x,w,style,y:GROUND_Y-w*g.height/g.width*(1-g.surface),baseY:GROUND_Y}));
 if(id==='danang'){const b=terrainGeometry.bridge,h=b.worldWidth*b.height/b.width,road={x:b.worldX,y:GROUND_Y-h*(1-b.surface),w:b.worldWidth,style:'bridge',visual:true,baseY:GROUND_Y};return [road,...b.profile.map((y,i)=>({x:b.worldX+i*b.worldWidth/b.profile.length,w:b.worldWidth/b.profile.length,y:GROUND_Y-h+y*b.worldWidth/b.width,style:'bridge',visual:false,baseY:GROUND_Y}))].sort((a,b)=>a.y-b.y);}
 return layout;
}

// 6 Ô Vườn Linh Thảo xếp thành luống ngang phía sau/cạnh Nhà Phù Thủy (x = 240..405)
export const FARM_PLOT_POSITIONS = [
  { id: 0, x: 245, y: GROUND_Y },
  { id: 1, x: 277, y: GROUND_Y },
  { id: 2, x: 309, y: GROUND_Y },
  { id: 3, x: 341, y: GROUND_Y },
  { id: 4, x: 373, y: GROUND_Y },
  { id: 5, x: 405, y: GROUND_Y }
];

const FLYING_TYPES = new Set(["flying-skull", "bat", "wisp", "ghost", "butterfly", "jellyfish"]);

export class WorldManager {
  constructor() {
    this.province = getProvince("hanoi");
    this.region = getRegion(1);
    this.enemies = [];
    this.drops = [];
    this.bossSpawnTimer = 6;
    this.nextUid = 1;
  }

  loadProvince(provinceId) {
    this.province = getProvince(provinceId);
    PLATFORMS.splice(0,PLATFORMS.length,...provincePlatforms(this.province.id));
    this.region = getRegion(this.province.regionId);
    this.enemies = [];
    this.drops = [];
    this.bossSpawnTimer = 7;

    if(this.province.isFarm||HUB_MAPS.includes(this.province.id))return;
    // 7 quái rải đều khu vực săn quái (x = 500..1620), có cả quái bay trên trời & quái trên bệ đá
    for (let i = 0; i < 7; i++) {
      this.spawnMonster(500 + i * 165 + (Math.random() * 30 - 15));
    }
  }

  spawnMonster(xOverride = null, isBoss = false) {
    const prov = this.province;
    if(prov.isFarm||HUB_MAPS.includes(prov.id))return;
    if (isBoss) {
      const b = {...prov.boss,...mapBossProfile(prov)};
      this.enemies.push({
        uid: "e_" + this.nextUid++,
        name: b.name,
        fx: b.fx,
        isBoss: true,
        level: Math.max(1,prov.minLevel||1),mp:b.mp,maxMp:b.mp,
        isFlying: FLYING_TYPES.has(b.fx),
        jewel: b.jewel !== undefined ? b.jewel : null,
        x: 1680,
        y: FLYING_TYPES.has(b.fx) ? 168 : GROUND_Y,
        vy: 0,
        hp: b.hp,
        maxHp: b.hp,
        atk: b.atk,
        exp: b.exp,
        gold: b.gold,
        flip: true,
        hitFlash: 0,
        slowTimer: 0,
        attackCd: 1.5,
        seed: (this.nextUid * 17) % 97 + 1,
        fxInst: null
      });
      return;
    }

    const list = prov.monsters;
    const source = list[Math.floor(Math.random() * list.length)],level=Math.max(1,(prov.minLevel||1)+Math.floor(Math.random()*Math.min(3,Math.max(1,(prov.maxLevel||Math.min(120,(prov.minLevel||1)+2))-(prov.minLevel||1)+1)))),tmpl={...source,...mapMonsterProfile(prov,source,level)};
    const isFlying = FLYING_TYPES.has(tmpl.fx);
    const x = xOverride ?? (490 + Math.random() * 1160);
    const y = isFlying ? (105 + Math.random() * 75) : GROUND_Y;

    this.enemies.push({
      uid: "e_" + this.nextUid++,
      name: tmpl.name,
      fx: tmpl.fx,
      isBoss: false,
      level:tmpl.level,
      isFlying,
      x,
      y,
      homeX: x,
      homeY: y,
      vy: 0,
      hp: tmpl.hp,
      maxHp: tmpl.hp,
      atk: tmpl.atk,
      exp: tmpl.exp,
      gold: tmpl.gold,
      flip: Math.random() < 0.5,
      hitFlash: 0,
      slowTimer: 0,
      attackCd: 1.2 + Math.random(),
      seed: (this.nextUid * 31) % 97 + 1,
      fxInst: null
    });
  }

  spawnDrop(x, y, type, value = 1, label = "") {
    this.drops.push({
      uid: "d_" + this.nextUid++,
      x: Math.max(40, Math.min(WORLD_W - 40, x + (Math.random() * 20 - 10))),
      y: Math.min(GROUND_Y, y),
      vy: -95,
      type,
      value,
      label,
      age: 0
    });
  }

  update(dt, player, onEnemyAttackPlayer) {
    if(this.province.isFarm||HUB_MAPS.includes(this.province.id))return;
    const normals = this.enemies.filter(e => !e.isBoss);
    if (normals.length < 7) {
      this.spawnMonster();
    }

    const hasBoss = this.enemies.some(e => e.isBoss&&!e.isRecruitBoss);
    if (!hasBoss) {
      this.bossSpawnTimer -= dt;
      if (this.bossSpawnTimer <= 0) {
        this.spawnMonster(1680, true);
        this.bossSpawnTimer = 20;
      }
    }

    for (const e of this.enemies) {
      recoverEnemy(e,dt);
      if(e.fearTimer>0){e.fearTimer=Math.max(0,e.fearTimer-dt);continue;}
      if(e.isRecruitBoss){updateRecruitBoss(e,dt,player,onEnemyAttackPlayer);continue;}
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
      if (e.attackCd > 0) e.attackCd = Math.max(0, e.attackCd - dt);

      const speedMul = e.slowTimer > 0 ? 0.6 : 1;
      const dx = player.x - e.x;
      const dy = player.y - e.y;
      const dist = Math.hypot(dx, dy);

      if (dist < (e.isBoss ? 250 : 175) && player.x > 420) {
        if(Math.abs(dx)>4)e.flip = dx < 0;
        if (dist > 24) {
          const spd = (e.isBoss ? 44 : 34) * speedMul;
          if(Math.abs(dx)>8)e.x += Math.sign(dx) * Math.min(Math.abs(dx)-8,spd*dt);
          if (e.isFlying) {
            if(Math.abs(dy)>8)e.y += Math.sign(dy)*Math.min(Math.abs(dy)-8,spd*.75*dt);
          } else if (player.y < e.y - 24 && e.y >= GROUND_Y - 1) {
            e.vy = -175;
          }
        } else if (e.attackCd <= 0) {
          e.attackCd = e.isBoss ? 1.3 : 1.7;
          onEnemyAttackPlayer(e);
        }
      } else {
        const hdx = (e.homeX || 800) - e.x;
        if (Math.abs(hdx) > 48) {
          e.x += Math.sign(hdx) * 18 * speedMul * dt;
          e.flip = hdx < 0;
        }
        if (e.isFlying && e.homeY) {
          e.y += (e.homeY - e.y) * dt * 1.5;
        }
      }

      if (!e.isFlying) {
        e.vy += GRAVITY * dt;
        e.y += e.vy * dt;
        if (e.y >= GROUND_Y) {
          e.y = GROUND_Y;
          e.vy = 0;
        }
      } else {
        e.y = Math.max(52, Math.min(GROUND_Y - 12, e.y));
      }

      e.x = Math.max(430, Math.min(WORLD_W - 50, e.x));
    }

    for (const d of this.drops) {
      d.age += dt;
      if(d.magnetized)continue;
      if (d.y < GROUND_Y) {
        d.vy += GRAVITY * 0.65 * dt;
        d.y += d.vy * dt;
        for (const p of PLATFORMS) {
          if (d.vy > 0 && d.x >= p.x && d.x <= p.x + p.w && d.y >= p.y && d.y <= p.y + 8) {
            d.y = p.y;
            d.vy = 0;
          }
        }
        if (d.y >= GROUND_Y) {
          d.y = GROUND_Y;
          d.vy = 0;
        }
      }
    }
    this.drops = this.drops.filter(d => d.age < 35);
  }
}
