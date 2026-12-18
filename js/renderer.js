import{alignSpriteOrigin100}from'./spritePresentation100.js';
import{drawGroundAuras97}from'./scenery2d.js';
import{gameOption90}from'./gameSettings90.js';
import{teleportStoneX88}from'./teleport88.js';
import {companionHeight70} from './visualScale70.js';
import {displayTitle69,rankIdentity} from './rankVisual69.js';
import {drawFarmChest,drawDevilTree} from './paintedEnvironment.js';
import {MOUNTS_LOCKED} from './mountAvailability.js';
import {dragonFlightActive} from './dragonFlightArt.js';
import {heroSkillArt} from './raceSkills.js';
import {heroRace} from './heroRaces.js';
import {edgeDestination} from './mapTraversal.js';
import {drawFarmAsset} from './paintedSprites.js';
import {HUB_MAPS,villagersFor} from './villageNPCs.js';
import {drawVillager} from './paintedSprites.js';
import {drawWorldEffect} from './paintedSprites.js';
import {companionVisual} from './companionCatalog.js';
import {drawCatalogSprite} from './paintedSprites.js';
import {drawPaintedPet,drawTitleBadge} from './paintedSprites.js';
import {RenderBudget} from './renderBudget.js';
import {hasPaintedSkillVFX,drawPaintedSkillVFX,drawTransformedSprite,drawPaintedLoot} from './paintedSprites.js';
import {heroForm,discipleForm} from './transformations.js';
import {getMountRig} from './mountRig.js';
import {getEvolution} from './evolution.js';
import { drawHDCreature, petSpecies } from "./hdCreatures.js";
import { drawLushBackdrop, drawLushGround, drawFloatingIsland, drawForegroundGrove, drawPlatformWater } from "./lushLandscape.js";
import { provinceVisual } from "./data/provinceVisuals.js";
import { MonsterRenderer, monsterLabelHeight } from "./monsterRenderer.js";
import { drawVillage, drawSmoothMagic } from "./scenery2d.js";
// Full-HD 2D art; world-space physics stay at 640×360 logical units.


import { drawPixelFighter, drawPixelMount } from "./pixelCharacter.js";
import { FARM_PLOT_POSITIONS, PLATFORMS, MONOLITH_X, MONOLITH_Y, LEFT_PORTAL_X, LEFT_PORTAL_Y, PORTAL_X, PORTAL_Y, WORLD_W, GROUND_Y } from "./world.js";
import { HERBS,MOUNTS } from "./data/items.js";
import { getActivePet, getWaypointStatus } from "./state.js";

export const VIEW_W = 640;
export const VIEW_H = 360;
const VIEW_OY = -76;


export class PixelRenderer {
  constructor(canvas, textCanvas) {
    this.canvas = canvas;
    this.viewport={width:canvas.clientWidth||1280,height:canvas.clientHeight||720};
    if(typeof ResizeObserver!=='undefined'){this.resizeObserver=new ResizeObserver(entries=>{const r=entries[0]?.contentRect;if(r?.width>0&&r?.height>0)this.viewport={width:r.width,height:r.height};});this.resizeObserver.observe(canvas);}
    this.renderBudget=new RenderBudget();
    this.canvas.width = 1920;
    this.canvas.height = 1080;
    this.ctx = canvas.getContext("2d", {alpha:false});
    this.ctx.imageSmoothingEnabled = true;
    // Keep native full-HD samples: do not destroy fine detail with a low-res pass.
    this.ctx.imageSmoothingQuality = 'high';
    canvas.dataset.renderer = 'pixel-art-2d';

    this.textCanvas = textCanvas;
    if (this.textCanvas) {
      this.textCanvas.width = 1280;
      this.textCanvas.height = 720;
      this.tctx = this.textCanvas.getContext("2d");
    }

    this.camX = 0;
    this.monsterRenderer = new MonsterRenderer();

    this.petVisual = null;
    this.petKey = "";
    this.sceneCache = null;
    this.backdropCache = null;
    this.backdropAt = -1;
  }

  render(dt, timeSec, state, world, player, disciple, combat,zegion=null) {
    const renderStarted=performance.now(),warm=!!this.sceneCache&&!!this.backdropCache;
    this.renderBudget.setViewport(this.viewport.width,this.viewport.height);
    const desiredHeight=Math.min(this.renderBudget.cap,Math.max(720,Math.round(this.viewport.height*(globalThis.devicePixelRatio||1)/18)*18));
    const desiredWidth=Math.round(desiredHeight*16/9);
    if(this.canvas.height!==desiredHeight){this.canvas.width=desiredWidth;this.canvas.height=desiredHeight;this.ctx.imageSmoothingEnabled=true;this.ctx.imageSmoothingQuality='high';this.sceneCache=null;this.backdropCache=null;}
    this.rasterScale=this.canvas.width/VIEW_W;
    const portrait = this.viewport.width / this.viewport.height < 1;
    const targetCam = portrait ? player.x - VIEW_W / 2 : Math.max(0, Math.min(WORLD_W - VIEW_W, player.x - VIEW_W / 2));
    if(this.wasPortrait!==portrait||this.cameraProvince91!==world.province.id){this.camX=targetCam;this.wasPortrait=portrait;this.cameraProvince91=world.province.id;}
    this.camX += (targetCam - this.camX) * (1-Math.exp(-dt*8));
    const ox = this.camX;
    const visibleWidth=portrait?VIEW_H*this.viewport.width/this.viewport.height:VIEW_W;
    const viewLeft=ox+(VIEW_W-visibleWidth)/2,viewRight=viewLeft+visibleWidth;

    const ctx = this.ctx;
    ctx.save();
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.scale(this.rasterScale,this.rasterScale); // Match physical display density, capped at Full HD.

    const reg = { ...world.region, ...provinceVisual(world.province.id) };
    const skyCols = reg.sky;
    const gndCols = reg.ground;
    const skyEndY = GROUND_Y - VIEW_OY;

    if(!this.backdropCache || this.backdropProvince!==world.province.id){
      if(!this.backdropCache){this.backdropCache=document.createElement('canvas');this.backdropCache.width=3840;this.backdropCache.height=1080;}
      const b=this.backdropCache.getContext('2d');b.setTransform(3,0,0,3,0,0);b.clearRect(0,0,1280,360);
      drawLushBackdrop(b,0,0,reg);
      b.save();b.setTransform(-1,0,0,1,3840,0);b.drawImage(this.backdropCache,0,0,1920,1080,0,0,1920,1080);b.restore();
      this.backdropProvince=world.province.id;this.backdropAt=timeSec;
      const source=this.backdropCache,province=world.province.id;this.backdropBitmap?.close();this.backdropBitmap=null;if(typeof createImageBitmap==='function')createImageBitmap(source,{resizeWidth:Math.round(source.width*this.rasterScale/3),resizeHeight:Math.round(source.height*this.rasterScale/3),resizeQuality:'high'}).then(im=>{if(this.backdropCache===source&&this.backdropProvince===province)this.backdropBitmap=im;else im.close();}).catch(()=>{});
    }
    const backdropRatio=this.backdropBitmap?this.backdropBitmap.width/this.backdropCache.width:1;
    ctx.drawImage(this.backdropBitmap||this.backdropCache,Math.max(0,ox*.2)*3*backdropRatio,0,1920*backdropRatio,1080*backdropRatio,0,0,640,360);
    ctx.save();ctx.translate(-ox,-VIEW_OY);
    // Terrain, foliage and architecture are static per province. Rasterize once at
    // native resolution; moving actors and water retain their normal frame rate.
    if(!this.sceneCache || this.sceneProvince!==world.province.id){
      this.sceneCache=document.createElement('canvas');this.sceneCache.width=(WORLD_W+160)*3;this.sceneCache.height=1080;
      const s=this.sceneCache.getContext('2d');s.scale(3,3);s.translate(80,-VIEW_OY);
      drawForegroundGrove(s,-130,GROUND_Y,reg,0);
      for(const camera of [0,640,1280]){drawForegroundGrove(s,camera,GROUND_Y,reg,0);drawLushGround(s,camera,GROUND_Y,reg,0);}
      for(const plat of PLATFORMS)drawFloatingIsland(s,plat,reg,null,GROUND_Y);
      if(HUB_MAPS.includes(world.province.id)||world.province.isFarm)drawVillage(s,GROUND_Y,0,world.province.id);this.sceneProvince=world.province.id;
      const source=this.sceneCache,province=world.province.id;this.sceneBitmap?.close();this.sceneBitmap=null;if(typeof createImageBitmap==='function')createImageBitmap(source,{resizeWidth:Math.round(source.width*this.rasterScale/3),resizeHeight:Math.round(source.height*this.rasterScale/3),resizeQuality:'high'}).then(im=>{if(this.sceneCache===source&&this.sceneProvince===province)this.sceneBitmap=im;else im.close();}).catch(()=>{});
    }
    const sceneRatio=this.sceneBitmap?this.sceneBitmap.height/this.sceneCache.height:1;
    ctx.drawImage(this.sceneBitmap||this.sceneCache,(ox+80)*3*sceneRatio,0,VIEW_W*3*sceneRatio,1080*sceneRatio,ox,VIEW_OY,VIEW_W,360);
    drawPlatformWater(ctx,PLATFORMS,timeSec,GROUND_Y,ox);
    if(world.province.isFarm){this.drawFarmPlots2D(ctx,state,timeSec);drawFarmChest(ctx,530,GROUND_Y);drawDevilTree(ctx,1000,GROUND_Y,state.farm.devilTree);for(const [i,pet]of (state.farm.pasturePetUids||[]).map(uid=>state.pets.find(p=>p.uid===uid)).filter(Boolean).entries()){const x=650+i*70;if(x>ox-60&&x<ox+VIEW_W+60)drawPaintedPet(ctx,x,GROUND_Y,pet,timeSec,false);}for(const [i,id]of (MOUNTS_LOCKED?[]:state.ownedMounts).filter(id=>id!=='none'&&id!==state.activeMount).entries()){const x=1220+i*110;if(x>ox-100&&x<ox+VIEW_W+100)drawPixelMount(ctx,x,GROUND_Y,false,id,timeSec,{animState:'idle'});}}

    // 5. Cột Đá Linh Mạch
    this.drawMonolith2D(ctx, state, world.province, timeSec);

    // 6. Vật phẩm rơi
    for (const d of world.drops) {
      const bob = Math.sin(timeSec * 5 + d.x) * 2;
      if(d.type==='pet'){drawPaintedPet(ctx,d.x,d.y-5+bob,d.value,timeSec,false);continue;}
      if(drawPaintedLoot(ctx,d.type,d.x,d.y-5+bob,d.value))continue;
      const col = d.type === "gold" ? "#fde047" : d.type === "stone" ? "#38bdf8" : d.type === "jewel" ? "#f43f5e" : "#e879f9";
      ctx.fillStyle = col;
      ctx.strokeStyle = "#141122";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(d.x, d.y - 5 + bob, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    drawGroundAuras97(ctx,combat,{compact:gameOption90(state,'compactEffects'),viewLeft,viewRight});

    // 7. Quái vật 2D Anime / Fantasy sắc nét
    for (const e of world.enemies) {
      if (e.x < viewLeft - 110 || e.x > viewRight + 110) continue;
      if (e.y < GROUND_Y - 2) {
        ctx.fillStyle = "rgba(0,0,0,0.3)";
        ctx.beginPath(); ctx.ellipse(e.x, GROUND_Y + 1, 9, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      }
      this.drawMonster2D(ctx,e.fearTimer>0?{...e,x:e.x+Math.sin(timeSec*45)*1.4}:e,timeSec);if(e.uid===state.lastAttacker)drawPaintedSkillVFX(ctx,'awaken',e.x,e.y-3,{w:30,h:9,alpha:.5});if(e.fearTimer>0)drawPaintedSkillVFX(ctx,'racial-dragon-lightning',e.x,e.y-38,{w:18,h:12,alpha:.7});
    }

    // 8. Đệ Tử AI (Anime 2D)
    for(const npc of villagersFor(world))if(npc.x>viewLeft-60&&npc.x<viewRight+60)drawVillager(ctx,npc,timeSec);
    if (disciple&&state.disciple.unlocked&&!(state.disciple.deadUntil>Date.now())) {
      for(const echo of disciple.clones||[])drawPixelFighter(ctx,echo.x,echo.y,{...echo,actor:echo,skin:companionVisual(state,'ifrit',echo),disciple:true,discipleForm:discipleForm(state),form:echo.formTimer>0?companionVisual(state,'ifrit',echo):'human',alpha:.42});
      if (disciple.y < GROUND_Y - 2) {
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.beginPath(); ctx.ellipse(disciple.x, GROUND_Y + 1, 8, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      }
      drawPixelFighter(ctx, disciple.x, disciple.y, {
        skin:companionVisual(state,'ifrit',disciple),
        level: state.disciple.level, academy: state.academy, disciple: true,
        form:disciple.formTimer>0?companionVisual(state,'ifrit',disciple):'human',attackVfx:disciple.attackVfx,skillId:disciple.skillId,actionDuration:disciple.actionDuration,
        discipleForm:discipleForm(state),formFlash:Math.max(state.disciple.formFlash||0,disciple.formFlash||0),
        hat: "nonla",
        actor: disciple,
        animState: disciple.animState,
        animTime: disciple.animTime,
        actionTime: disciple.actionTime,
        flip: disciple.flip,
        isDisciple: true,
        alpha: state.disciple.fusionTimer > 0 ? 0.45 : 1
      });
    }

    if(zegion&&state.secondDisciple?.unlocked&&!(state.secondDisciple.deadUntil>Date.now())){
      for(const clone of zegion.clones){{const key=companionVisual(state,'zegion',clone);if(!drawCatalogSprite(ctx,clone.x,clone.y,key,{...clone,alpha:.36}))drawTransformedSprite(ctx,clone.x,clone.y,key,{...clone,alpha:.36});}if(clone.mistTimer>0)this.drawZegionMist(ctx,clone,timeSec);}
      {const skin=companionVisual(state,'zegion',zegion);if(!drawCatalogSprite(ctx,zegion.x,zegion.y,skin,{...zegion,actor:zegion,level:state.secondDisciple.level}))drawTransformedSprite(ctx,zegion.x,zegion.y,skin,{...zegion,actor:zegion,level:state.secondDisciple.level});}
      if(zegion.mistTimer>0)this.drawZegionMist(ctx,zegion,timeSec);
    }

    // 9. Phân Thân Bùa Giấy (Anime 2D)
    for (const c of combat.clones) {
      drawPixelFighter(ctx, c.x, c.y, {
        level: state.level, academy: state.academy,
        hat: state.hat,
        form:c.formTimer>0?heroRace(state).form:'human',race:heroRace(state).id,actor:c,
        animState: c.animState||"walk",actionTime:c.actionTime,actionDuration:c.actionDuration,skillId:c.skillId,
        animTime: c.animT,
        flip: c.flip,
        alpha: 0.65
      });
    }

    // 10. Nhân Vật Chính + Thú Cưỡi Đại Diện (Rồng / Sư Tử / Đại Bàng / Cá Mập / Cá Voi)
    if (player.y < GROUND_Y - 2) {
      ctx.fillStyle = "rgba(0,0,0,0.32)";
      ctx.beginPath(); ctx.ellipse(player.x, GROUND_Y + 1, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
    }
    for (const g of player.ghosts) {
      drawPaintedSkillVFX(ctx,heroSkillArt('dash',state.heroRace),g.x,g.y-26,{w:50,h:30,rotation:g.flip?Math.PI:0,alpha:g.alpha*.6});
      drawPixelFighter(ctx, g.x, g.y, {
        race:heroRace(state).id,level: state.level, academy: state.academy, hat: state.hat, animState: "dash", animTime: 0, flip: g.flip, alpha: g.alpha * 0.55
      });
    }

    const mountRig=getMountRig(state.awakenedTimer>0?'none':state.activeMount,player.animTime,player.flip,player.animState);
    const mountOffsetY=mountRig.rider.y;
    if (state.activeMount !== "none"&&state.awakenedTimer<=0) {
      drawPixelMount(ctx, player.x, player.y, player.flip, state.activeMount, player.animTime, {animState:player.animState,actor:player,flying:player.isFlying||!player.isGrounded});
    } else if (player.isFlying) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.beginPath();
      ctx.ellipse(player.x, player.y + 1, 11, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();alignSpriteOrigin100(ctx,player.x+mountRig.rider.x,player.y+mountOffsetY);
    drawPixelFighter(ctx, player.x+mountRig.rider.x, player.y + mountOffsetY, {
      race:heroRace(state).id,form:heroForm(state),formFlash:state.heroTransformFlash,
      mounted:mountRig.mounted,
      level: state.level, academy: state.academy,
      hat: state.hat,
      actor: player,
      animState: player.animState,
      animTime: player.animTime,
      actionTime: player.actionTime,
      skillId: player.skillId,
      inAir: player.isFlying||!player.isGrounded,
      actionDuration: player.actionDuration,
      hitFlash: player.hitFlash,
      naturalColor:true,
      vy: player.vy,
      landingTimer: player.landingTimer,
      flip: player.flip,
      upgradeLv: state.derived.maxEquipLv,
      awakened: state.awakenedTimer > 0,
      combo: combat.combo
    });
    ctx.restore();

    const displayTitle=displayTitle69(state);if(displayTitle)drawTitleBadge(ctx,player.x-28,player.y-(state.awakenedTimer>0?108:82),displayTitle);
    const rankTitle=displayTitle69(state);if(rankTitle?.aura){const info=rankIdentity(rankTitle),r=info.rank===1?35:info.rank===2?29:info.rank===3?25:20;ctx.save();ctx.globalAlpha=info.rank<=3?.4:.2;ctx.strokeStyle=info.color;ctx.lineWidth=info.rank===1?2:1;ctx.shadowColor=info.color;ctx.shadowBlur=8;ctx.beginPath();ctx.ellipse(player.x,player.y-1,r,r*.25,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
    ctx.restore(); // End world transform on main ctx
    ctx.restore(); // End scale(2,2)

    // 11. Lớp Hạt PixelFX Mịn (Cổng Portal, Pet, Đạn Lửa, Băng Tiễn, Sét, Hố Đen, Thiên Thạch, Sát Thương)
    const activePet = getActivePet(state);
    if (activePet) {
      const key = activePet.uid + "_" + activePet.fx;
      if (this.petKey !== key) {
        this.petKey = key;
        this.petVisual = { x: player.x - 30, y: player.y - 23 };
      }
      const targetX = player.x + (player.flip ? 32 : -32), targetY = player.y - 25;
      const blend = 1 - Math.exp(-dt * 7);
      const snap = Math.hypot(this.petVisual.x - targetX, this.petVisual.y - targetY) > 180;
      this.petVisual.x += (targetX - this.petVisual.x) * (snap ? 1 : blend);
      this.petVisual.y += (targetY - this.petVisual.y) * (snap ? 1 : blend);
      this.petVisual.flip = player.flip;



    }

    ctx.save();
    ctx.scale(this.rasterScale,this.rasterScale);
    ctx.translate(-ox, -VIEW_OY);
    drawSmoothMagic(ctx, combat, timeSec,{compact:gameOption90(state,'compactEffects'),viewLeft,viewRight});
    for(const fx of combat.fxList){const extent=Math.max(80,(fx.size||0)/2);if(fx.x<viewLeft-extent||fx.x>viewRight+extent)continue;const age=fx.age||0;if(fx.text){if(!gameOption90(state,'damageNumbers'))continue;ctx.save();ctx.globalAlpha=Math.max(0,1-age/1.2);ctx.font=fx.crit?'bold 8px sans-serif':'bold 7px sans-serif';ctx.textAlign='center';ctx.strokeStyle='#18202c';ctx.lineWidth=2;ctx.strokeText(fx.text,fx.x,fx.y-age*22);ctx.fillStyle=fx.crit?'#ffe27a':'#fff3df';ctx.fillText(fx.text,fx.x,fx.y-age*22);ctx.restore();}else if(fx.art==='impact'){if(age<.14)drawPaintedSkillVFX(ctx,'impact',fx.x,fx.y,{w:14,h:14,alpha:1-age/.14});}else if(age<.45)drawPaintedSkillVFX(ctx,fx.art||'basic',fx.x,fx.y,{w:fx.size||28+age*35,h:fx.size||28+age*35,alpha:Math.max(0,1-age/.45)});}

    if(state.heroTransformFlash>0&&heroRace(state).id==='dragon')drawPaintedSkillVFX(ctx,'awaken',player.x,player.y-30,{w:85,h:85,rotation:timeSec*.4,alpha:Math.min(1,state.heroTransformFlash*1.5)});
    if(activePet && this.petVisual) {if(!drawPaintedPet(ctx,this.petVisual.x,this.petVisual.y,activePet,timeSec,player.flip))drawHDCreature(ctx,this.petVisual.x,this.petVisual.y,petSpecies(activePet),timeSec,{flip:player.flip,scale:.85});}
    ctx.restore();

    this.canvas.dataset.auraFrame=String(Math.floor(timeSec*8)%8);
    this.canvas.dataset.worldArt='painted-v29';
    this.canvas.dataset.playerX=player.x.toFixed(1);
    this.canvas.dataset.playerY=player.y.toFixed(1);
    this.canvas.dataset.mount=state.activeMount;
    this.canvas.dataset.flying=String(player.isFlying);this.canvas.dataset.action=player.animState;this.canvas.dataset.flightExhausted=String(!!player.flightExhausted);this.canvas.dataset.grounded=String(!!player.isGrounded);
    this.canvas.dataset.effects=String(combat.fxList.length+combat.projectiles.length+combat.blackHoles.length);
    this.canvas.dataset.province=world.province.id;
    this.canvas.dataset.form=getEvolution(state.level).id;
    this.canvas.dataset.race=heroRace(state).id;this.canvas.dataset.species=heroForm(state);
    this.canvas.dataset.heroForm=heroForm(state);this.canvas.dataset.discipleForm=discipleForm(state);
    this.canvas.dataset.flightArt=String(dragonFlightActive(player));this.canvas.dataset.ifritSkin=companionVisual(state,'ifrit',disciple);this.canvas.dataset.zegionSkin=companionVisual(state,'zegion',zegion);this.canvas.dataset.ifritY=disciple?.y.toFixed(2)||'0';this.canvas.dataset.zegionY=zegion?.y.toFixed(2)||'0';this.canvas.dataset.discipleCount=String(Number(!!state.disciple?.unlocked)+Number(!!state.secondDisciple?.unlocked));this.canvas.dataset.zegionState=zegion?.animState||'none';this.canvas.dataset.ifritForm=disciple?.formTimer>0?'dragon':discipleForm(state);this.canvas.dataset.zegionForm=zegion?.formTimer>0?'beetle':'humanoid';this.canvas.dataset.ifritClones=String(disciple?.clones?.length||0);this.canvas.dataset.zegionMist=String(zegion?.mistTimer>0);this.canvas.dataset.zegionClones=String(zegion?.clones.length||0);
    this.canvas.dataset.skill=player.animState==='cast'?(player.skillId||'none'):'none';

    // 12. Lớp chữ HD sắc nét tuyệt đối
    this.drawCrispLabels(ox, state, world, player, disciple,zegion);
    if(warm)this.renderBudget.sample(performance.now()-renderStarted,dt*1000);
    if(this.renderBudget.samples%30===0){this.canvas.dataset.renderMs=this.renderBudget.average.toFixed(1);this.canvas.dataset.rasterCap=String(this.renderBudget.cap);}
  }

  drawZegionMist(ctx,actor,t){drawPaintedSkillVFX(ctx,'slime-blackhole',actor.x,actor.y-12,{w:150,h:40,alpha:Math.min(.2,actor.mistTimer),rotation:Math.sin(t)*.05});}

  drawPlatform2D(ctx, plat, gndCols, accentCol) {
    const { x, y, w } = plat;
    ctx.save();
    // Khối đá tảng có khe nứt & đổ bóng 2D (giống Ảnh 5 & Ảnh 6)
    ctx.fillStyle = "#3b364a";
    ctx.strokeStyle = "#141122";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x, y, w, 14, 4);
    ctx.fill();
    ctx.stroke();

    // Mặt đá sáng & rêu cỏ phủ trên
    ctx.fillStyle = "#524c66";
    ctx.fillRect(x + 3, y + 4, w - 6, 4);
    ctx.fillStyle = gndCols[2];
    ctx.beginPath();
    ctx.roundRect(x - 1, y - 1, w + 2, 5, 2.5);
    ctx.fill();
    ctx.stroke();

    // Tinh thể nhỏ phát sáng trên bệ đá
    ctx.fillStyle = accentCol;
    ctx.beginPath();
    ctx.moveTo(x + 12, y);
    ctx.lineTo(x + 15, y - 6);
    ctx.lineTo(x + 18, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawWitchHouse2D(ctx, timeSec) {
    const hy = GROUND_Y;
    ctx.save();
    ctx.strokeStyle = "#161224";
    ctx.lineWidth = 1.4;

    // Tường nhà gỗ cổ ấm áp
    ctx.fillStyle = "#5c3d2e";
    ctx.fillRect(126, hy - 48, 72, 48);
    ctx.strokeRect(126, hy - 48, 72, 48);

    // Mái ngói đỏ cong 2 tầng
    ctx.fillStyle = "#992b30";
    ctx.beginPath();
    ctx.moveTo(114, hy - 46);
    ctx.quadraticCurveTo(162, hy - 74, 210, hy - 46);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cửa sổ phát sáng vàng ấm & cửa gỗ
    ctx.fillStyle = "#fde047";
    ctx.fillRect(138, hy - 34, 15, 15);
    ctx.strokeRect(138, hy - 34, 15, 15);
    ctx.fillStyle = "#331e15";
    ctx.fillRect(166, hy - 32, 18, 32);
    ctx.strokeRect(166, hy - 32, 18, 32);

    // Đèn lồng đung đưa
    const sw = Math.sin(timeSec * 3) * 1.5;
    ctx.fillStyle = "#ff5e5e";
    ctx.beginPath();
    ctx.arc(120 + sw, hy - 40, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawFarmPlots2D(ctx,state,timeSec){for(const pos of FARM_PLOT_POSITIONS)drawFarmAsset(ctx,pos.x,pos.y,state.farm.plots[pos.id],timeSec);}

  drawMonolith2D(ctx, state, province, timeSec) {
    const stoneX=teleportStoneX88(province);
    const status = getWaypointStatus(state, province);
    if(drawWorldEffect(ctx,'stone',teleportStoneX88(province),MONOLITH_Y,timeSec,status))return;
    const col = status === "green" ? "#4ade80" : status === "yellow" ? "#facc15" : "#64748b";
    ctx.save();
    ctx.strokeStyle = "#161224";
    ctx.lineWidth = 1.4;
    ctx.fillStyle = "#475569";
    ctx.beginPath();
    ctx.moveTo(stoneX - 8, MONOLITH_Y);
    ctx.lineTo(stoneX - 5, MONOLITH_Y - 34);
    ctx.lineTo(stoneX, MONOLITH_Y - 40);
    ctx.lineTo(stoneX + 5, MONOLITH_Y - 34);
    ctx.lineTo(stoneX + 8, MONOLITH_Y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = status !== "gray" ? 8 + Math.sin(timeSec * 4) * 3 : 0;
    ctx.fillRect(stoneX - 2.2, MONOLITH_Y - 26, 4.4, 14);
    ctx.restore();
  }

  drawMonster2D(ctx, enemy, timeSec) {
    this.monsterRenderer.draw(ctx, enemy, timeSec);
  }

  drawCrispLabels(ox, state, world, player, disciple,zegion=null) {
    if (!this.tctx) return;
    const ctx = this.tctx;
    const scaleX = 2; // 1280 / 640
    const scaleY = 2; // 720 / 360

    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0, 0, this.textCanvas.width, this.textCanvas.height);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";

    const drawLbl = (wx, wy, text, color, size = 13) => {
      const sx = (wx - ox) * scaleX;
      const sy = (wy - VIEW_OY) * scaleY;
      if (sx < -120 || sx > 1400) return;
      ctx.font = `700 ${size}px "Segoe UI", system-ui, sans-serif`;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "rgba(8, 10, 22, 0.92)";
      ctx.strokeText(text, sx, sy);
      ctx.fillStyle = color;
      ctx.fillText(text, sx, sy);
    };

    for(const direction of [-1,1]){
      const destination=edgeDestination(world.province.id,direction);if(!destination)continue;
      const x=direction<0?112:WORLD_W-112,allowed=state.level>=destination.minLevel;
      drawLbl(x,GROUND_Y-24,`${direction<0?'← ':''}${destination.name}${direction>0?' →':''}`,allowed?'#ffe1a3':'#f0aaa0',10);
      drawLbl(x,GROUND_Y-12,allowed?'Đi sát mép để sang map':`Cần Lv.${destination.minLevel}`,allowed?'#fff3db':'#f0aaa0',9);
    }
    const st = getWaypointStatus(state, world.province);
    drawLbl(teleportStoneX88(world.province),MONOLITH_Y-56,'Đá dịch chuyển · Bấm / E','#ffe1a3',10);
    if(world.province.isFarm){drawLbl(325,GROUND_Y+20,'Vườn Linh Thảo [E]','#86efac',12);drawLbl(530,GROUND_Y-25,'Rương đồ [E]','#d7d69e',12);drawLbl(1000,GROUND_Y-(62+(state.farm.devilTree?.level||1)*10)-12,'Cây Quỷ Lv.'+(state.farm.devilTree?.level||1)+' [E]','#d7d69e',12);drawLbl(700,GROUND_Y-30,'Pet giữ vườn [E]','#d7d69e',12);drawLbl(1300,GROUND_Y-58,'Chuồng thú cưỡi [E]','#d7d69e',12);}

    this.canvas.dataset.targetArrow='';
    for (const e of world.enemies) {
      const sx = (e.x - ox) * scaleX;
      const sy = (e.y - VIEW_OY) * scaleY;
      if (sx < -90 || sx > 1370) continue;
      const bw = e.isBoss ? 76 : 44;
      const labelHeight = monsterLabelHeight(e);
      const barY = sy - labelHeight * scaleY;
      if(e.uid===state.lastAttacker&&e.hp>0){
        this.canvas.dataset.targetArrow=e.uid;
        ctx.save();ctx.translate(sx,barY-47+Math.sin(performance.now()/180)*3);
        const gold=ctx.createLinearGradient(-10,-20,10,8);gold.addColorStop(0,'#fff6bb');gold.addColorStop(.45,'#ffd04b');gold.addColorStop(1,'#d98212');
        ctx.fillStyle=gold;ctx.strokeStyle='#65340b';ctx.lineWidth=2;ctx.shadowColor='#ffc43d';ctx.shadowBlur=9;
        ctx.beginPath();ctx.moveTo(-8,-24);ctx.lineTo(8,-24);ctx.lineTo(8,-9);ctx.lineTo(17,-9);ctx.lineTo(0,11);ctx.lineTo(-17,-9);ctx.lineTo(-8,-9);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
      }
      const pct = Math.max(0, e.hp / e.maxHp);
      ctx.fillStyle = "rgba(0,0,0,0.8)";
      ctx.fillRect(sx - bw / 2 - 1, barY - 1, bw + 2, 6);
      ctx.fillStyle = e.isBoss ? "#facc15" : "#ef4444";
      ctx.fillRect(sx - bw / 2, barY, Math.round(bw * pct), 4);
      drawLbl(e.x, e.y - labelHeight - 5, e.name+' · Lv.'+(e.level||world.province.minLevel||1), e.isBoss ? "#fde047" : "#f8fafc", e.isBoss ? 14 : 12);
    }

    if(zegion&&state.secondDisciple?.unlocked&&!(state.secondDisciple.deadUntil>Date.now()))drawLbl(zegion.x,zegion.y-companionHeight70(state.secondDisciple.level)-10,`${state.secondDisciple.name} · Lv.${state.secondDisciple.level}`,'#b8d6d8',12);
    if (disciple&&state.disciple.unlocked&&!(state.disciple.deadUntil>Date.now())) {
      drawLbl(disciple.x, disciple.y - companionHeight70(state.disciple.level) - 10, state.disciple.name+' · Lv.'+state.disciple.level+(discipleForm(state)==='rage'?' · Cuồng nộ':''), discipleForm(state)==='rage'?"#ffb668":"#6ee7b7", 12);
    }
    const mountRig=getMountRig(state.awakenedTimer>0?'none':state.activeMount,player.animTime,player.flip,player.animState);
    const mountOffsetY=mountRig.rider.y;
    const title=displayTitle69(state);if(title)drawLbl(player.x,player.y+mountOffsetY-(state.awakenedTimer>0?108:82),title.name,title.aura?rankIdentity(title).color:'#f4d476',10);
    drawLbl(player.x, player.y + mountOffsetY - (state.awakenedTimer>0?(heroRace(state).id==='slime'?48:90):65), `${state.playerName} (Lv.${state.level})`, state.awakenedTimer > 0 ? "#fde047" : "#ffffff", 13);

    ctx.restore();
  }
}
