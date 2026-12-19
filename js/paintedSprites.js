import{farmDrawBox103}from'./farmGeometry103.js';
import run95 from'../assets/painted/run95-geometry.js';
import{uprightCombatPose87}from'./uprightCombat87.js';
import {HERO_TRANSITION83_FILES,drawHeroTransition83} from './heroTransition83.js';
import {COMPANION_ACTION72_FILES,drawCompanionAction72} from './companionAction72.js';
import {COMPANION_ACTION_FILES,drawCompanionAction71} from './companionAction71.js';
import {adultCompanionScale70} from './visualScale70.js';
import {rankIdentity} from './rankVisual69.js';
import {RACE_FLIGHT_FILES,drawRaceFlight69,raceFlightOrigin69} from './raceFlight69.js';
import {CHILD_ART_FILES,drawChildCompanion} from './childCompanionArt.js';
import racialArtGeometry from '../assets/painted/racial-skill-art-geometry.js';
import vexFrameGeometry from '../assets/painted/vex-frame-geometry.js';
import {loadPaintedImage} from './paintedAssetLoader.js';
import {DRAGON_FLIGHT_FILES,drawDragonFlightFrame,dragonFlightActive,dragonFlightOrigin} from './dragonFlightArt.js';
import {COMPANION_ART_FILES,drawCompanionFrame} from './companionAnimation.js';
import raceGeometry from '../assets/painted/hero-races-geometry.js';
import vfxGeometry from '../assets/painted/vfx-geometry.js';
import vexGeometry from '../assets/painted/vex-geometry.js';
import {paintedCastFrame} from './paintedCastTiming.js';
import transformGeometry from '../assets/painted/transform-geometry.js';
import mountMarkers from '../assets/painted/mount-geometry.js';
import {getMountRig} from './mountRig.js';
import {locomotionFrame,locomotionPhase} from './locomotionClock.js';
import manifest from '../assets/painted/geometry.js';
import {spriteFrame} from './spriteFrames.js';
import {getEvolution} from './evolution.js';
const heroFrameCache=new Map();
function drawOpaqueHeroFrame(c,sheet,frame,columns,cell,pivot,worldScale=4.5){
 const density=Math.max(1,Math.abs(c.getTransform?.().a||1)),pixels=Math.ceil(cell/worldScale*density),key=sheet.src+'|'+frame+'|'+cell+'|'+pixels;let im=heroFrameCache.get(key);
 if(!im){im=document.createElement('canvas');im.width=im.height=pixels;const b=im.getContext('2d');b.imageSmoothingEnabled=true;b.imageSmoothingQuality='high';b.drawImage(sheet,frame%columns*cell,Math.floor(frame/columns)*cell,cell,cell,0,0,pixels,pixels);heroFrameCache.set(key,im);if(heroFrameCache.size>160)heroFrameCache.delete(heroFrameCache.keys().next().value);}
 c.drawImage(im,-pivot[0]/worldScale,-pivot[1]/worldScale,cell/worldScale,cell/worldScale);
}
const auraFrames=[];
function warmSprites(){const im=assets['world-effects-atlas.png'];if(im)for(let i=0;i<4;i++){const cv=document.createElement('canvas');cv.width=cv.height=192;const c=cv.getContext('2d');c.filter='brightness(1.8) drop-shadow(0px 0px 2px #8ceeff)';c.drawImage(im,i%4*384,Math.floor(i/4)*384,384,384,0,0,192,192);auraFrames.push(cv);}return Promise.resolve();}

const assets={};let ready=false,pending;
export function paintedAssetsReady(){return ready;}
export function paintedRaceReady95(race='dragon'){return !!assets[race==='dragon'?'hero-atlas.png':'hero-'+race+'-atlas.png'];}
export function loadPaintedAssets(){
 if(pending)return pending;if(typeof Image==='undefined')return Promise.resolve(false);
 const script=[...document.scripts].find(s=>s.src.includes('/js/bundle.js'));
 const root=script?new URL('../assets/painted/',script.src):new URL('../assets/painted/',document.baseURI);
 const files=[...HERO_TRANSITION83_FILES,...COMPANION_ACTION72_FILES,...COMPANION_ACTION_FILES,...RACE_FLIGHT_FILES,...['level','disciple','gold'].flatMap(k=>[1,2,3].map(r=>'rank69-'+k+'-'+r+'.png')),...CHILD_ART_FILES,'vfx-impact.png','rank-gold.png','attendance-gold.png',...Object.keys(racialArtGeometry).map(key=>'vfx-'+key+'.png'),...DRAGON_FLIGHT_FILES,...['slime','demon'].flatMap(r=>['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken'].map(k=>'vfx-'+r+'-'+k+'.png')),...COMPANION_ART_FILES,...['slime','demon'].flatMap(r=>['hero-'+r+'-atlas.png','hero-'+r+'-riding-atlas.png','hero-'+r+'-form-atlas.png','hero-'+r+'-portrait.png','hero-'+r+'-awaken-icon.png']),...Array.from({length:12},(_,i)=>'vex-'+String(i+1).padStart(2,'0')+'.png'),...Array.from({length:8},(_,i)=>'super-vex-move-'+String(i+1).padStart(2,'0')+'.png'),...Array.from({length:4},(_,i)=>'super-vex-attack-'+String(i+1).padStart(2,'0')+'.png'),'equip-staff.png','equip-robe.png','equip-hat.png','equip-ring.png','farm-atlas.png','npcs-atlas.png','waterfall-atlas.png','monsters-v29-atlas.png','world-effects-atlas.png','pets-atlas.png','mount-flight-atlas.png','recruit-boss-atlas.png','hero-atlas.png','run-atlas.png','riding-atlas.png','creatures-atlas.png','portrait.png','cat.png','mount-su_tu.png','mount-dai_bang.png','mount-ca_map.png','mount-ca_voi.png','mount-rong_xanh.png','lion-run-atlas.png','dragon-atlas.png','disciple-female-atlas.png','disciple-rage-atlas.png','cast-atlas.png','zegion-atlas.png','ifrit-dragon-atlas.png','zegion-beetle-atlas.png',...['gold','diamond','hp','mp','xp'].map(n=>'loot-'+n+'.png'),...['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken'].map(n=>'vfx-'+n+'.png')];
 const priority=file=>['hero-atlas.png','riding-atlas.png','portrait.png'].includes(file)?0:['run-atlas.png','cast-atlas.png'].includes(file)||file.startsWith('hero-slime')||file.startsWith('hero-demon')?1:file.startsWith('vfx-')||file.startsWith('dragon-flight/')||file.startsWith('flight71-')||file.startsWith('companion71-')||file.startsWith('companion72-')?2:4;
 files.sort((a,b)=>priority(a)-priority(b));
 const report=()=>{ready=!!assets['hero-atlas.png']&&!!assets['riding-atlas.png'];document.documentElement.dataset.paintedAssets=ready?'ready':'loading';document.documentElement.dataset.paintedMissing=files.filter(file=>!assets[file]).join(',');};
 pending=Promise.all(files.map(file=>loadPaintedImage(new URL(file+'?v=community-balance-55',root).href,im=>{assets[file]=im;report();if(priority(file)<2)window.dispatchEvent(new Event('painted-character-update95'));},{priority:priority(file)<2?'high':'low'}))).then(async()=>{report();if(!ready)document.documentElement.dataset.paintedAssets='fallback';await warmSprites();return ready;});return pending;
}
export function drawPaintedPortrait(c,race='dragon'){if(race!=='dragon'&&assets['hero-'+race+'-portrait.png']){c.drawImage(assets['hero-'+race+'-portrait.png'],0,0,c.canvas.width,c.canvas.height);return true;}if(race!=='dragon'){c.clearRect(0,0,c.canvas.width,c.canvas.height);return true;}if(!assets['portrait.png'])return false;c.drawImage(assets['portrait.png'],0,0,c.canvas.width,c.canvas.height);return true;}
export function drawPaintedFighter(c,x,y,o={}){
 o=uprightCombatPose87(o);
 if(o.naturalColor)o={...o,hitFlash:0,formFlash:0};
 // Keep start/strike/recovery on one character sheet; hero83 illustrations have incompatible silhouettes.
 if(o.skin&&drawCompanionAction72(c,assets,x,y,o.skin,o))return true;
 if(o.skin&&drawCompanionAction71(c,assets,x,y,o.skin,o))return true;
 if(o.disciple&&drawChildCompanion(c,assets,x,y,o.skin||'disciple-female',o))return true;
 if(drawDragonFlightFrame(c,assets,x,y,o)||drawRaceFlight69(c,assets,x,y,o))return true;
 if(o.race&&o.race!=='dragon'&&!o.disciple){if(drawRaceFighter(c,x,y,o))return true;c.save();c.fillStyle='#eadca7';c.font='6px sans-serif';c.textAlign='center';c.fillText('Đang tải nhân vật…',x,y-28);c.restore();return true;}
 if(o.skin&&(drawCatalogSprite(c,x,y,o.skin,o)||drawTransformedSprite(c,x,y,o.skin,o)))return true;
 if(['dragon','ifrit-dragon','zegion-beetle'].includes(o.form)||o.disciple){const key=['dragon','ifrit-dragon','zegion-beetle'].includes(o.form)?o.form:o.discipleForm==='rage'?'disciple-rage':'disciple-female';if(drawTransformedSprite(c,x,y,key,o))return true;}
 if(!assets['hero-atlas.png'])return false;let frame=spriteFrame(o),cell=480,columns=6,pivot=[224,392],sheet=assets['hero-atlas.png'],phase=null,worldScale=4.5;
 if((!o.animState||o.animState==='idle')&&!o.mounted)frame=0;
 if(o.animState==='walk'&&!o.mounted&&assets['run-atlas.png']){sheet=assets['run-atlas.png'];phase=locomotionPhase(o.actor,o.actor?.x??x,o.animTime||0);frame=Math.floor(phase);pivot=run95.frames[frame].pivot;worldScale=run95.frames[frame].scale;}
 if(o.animState==='cast'&&!o.mounted&&['fireball','icelance','lightning'].includes(o.skillId)&&assets['cast-atlas.png']){sheet=assets['cast-atlas.png'];frame=['fireball','icelance','lightning'].indexOf(o.skillId)*6+paintedCastFrame(o);}
 if(o.mounted){sheet=assets['riding-atlas.png'];cell=512;columns=4;pivot=[256,440];frame=o.animState==='cast'?6+paintedCastFrame(o):o.animState==='attack'?6+Math.max(0,frame-24):frame%6;}
 c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);if(o.disciple)c.scale(.82,.82);c.globalAlpha*=o.alpha??1;
 // Rank remains an in-game property; the first painted costume is shared, ranks add magical insignia.
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';if(o.hitFlash>0)c.filter=`brightness(${1+Math.min(.12,o.hitFlash*.6)})`;
 // Draw one full-opacity native frame: blending different silhouettes made limbs translucent.
 drawOpaqueHeroFrame(c,sheet,frame,columns,cell,pivot,worldScale);c.restore();return true;
}

export function drawPaintedCreature(c,x,y,type,t,o={}){
 if(!(type==='cat'?assets['cat.png']:assets['creatures-atlas.png'])||!['wolf','hound','frog','cat'].includes(type))return false;const frog=type==='frog',frame=frog?4+Math.floor((t+(o.seed||0)*.1)*5)%4:[0,1,2,1][Math.floor(t*7)%4],scale=o.scale??(o.isBoss?1.45:({wolf:.8,hound:.8,frog:.4,cat:.45}[type]||.7)),cell=384;
 c.save();c.translate(x,y);c.scale(o.flip?-scale:scale,scale);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';if(o.hitFlash>0)c.filter='brightness(1.5)';if(type==='cat')c.drawImage(assets['cat.png'],-192/4.5,-360/4.5,cell/4.5,cell/4.5);else c.drawImage(assets['creatures-atlas.png'],frame%4*cell,Math.floor(frame/4)*cell,cell,cell,-192/4.5,-360/4.5,cell/4.5,cell/4.5);c.restore();return true;
}

function raceActionPhase95(o){const t=Math.max(0,o.actionTime||0)*.32/Math.max(.001,o.actionDuration||.32);return o.animState==='attack'?(t<.07?0:t<.14?1:t<.25?2:3):[0,0,1,2,2,3][paintedCastFrame(o)];}
export function paintedSkillOrigin(player,rig){
 player=uprightCombatPose87(player);
 if(!rig.mounted&&(player.race||'dragon')==='dragon'&&(!player.raceForm||player.raceForm==='human')&&dragonFlightActive(player)&&player.animState!=='attack')return dragonFlightOrigin(player);
 if(!rig.mounted&&['slime','demon'].includes(player.race)&&(!player.raceForm||player.raceForm==='human')&&dragonFlightActive(player)&&player.animState!=='attack')return raceFlightOrigin69(player);
 if(raceGeometry[player.race]){const kind=player.raceForm&&player.raceForm!=='human'?'form':rig.mounted?'riding':'human',g=raceGeometry[player.race][kind],hand=g.releaseHand||[g.pivot[0]+55,g.pivot[1]-85],stable=kind==='human'&&['attack','cast'].includes(player.animState)?run95.actions[player.race]?.[(player.animState==='attack'?12:16)+raceActionPhase95(player)]:null,pivot=stable?.pivot||g.pivot,scale=stable?.scale||g.worldScale,dir=player.flip?-1:1;return{x:player.x+rig.rider.x+dir*(hand[0]-pivot[0])/scale,y:player.y+rig.rider.y+(hand[1]-pivot[1])/scale};}

 const specific=!rig.mounted&&manifest.cast?.releaseHands[player.skillId];const frame=rig.mounted?manifest.riding:specific?{pivot:manifest.cast.pivot,releaseHand:specific}:manifest.hero,dir=player.flip?-1:1;
 return{x:player.x+rig.rider.x+dir*(frame.releaseHand[0]-frame.pivot[0])/manifest.worldScale,y:player.y+rig.rider.y+(frame.releaseHand[1]-frame.pivot[1])/manifest.worldScale};
}

export function drawPaintedMount(c,x,y,flip,id,time,o={}){
 if(!assets['mount-'+id+'.png']||!mountMarkers[id])return false;let marker=mountMarkers[id];const rig=getMountRig(id,time,flip,o.animState);let im=assets['mount-'+id+'.png'],sx=0,sy=0,sw=im.width,sh=im.height;
 if(o.flying&&assets['mount-flight-atlas.png']){const row=['su_tu','dai_bang','ca_map','ca_voi','rong_xanh'].indexOf(id),frame=Math.floor(time*6)%4;im=assets['mount-flight-atlas.png'];sx=frame*640;sy=row*640;sw=sh=640;marker={seat:[320,250],floor:440};}
 else if(id==='su_tu'&&o.animState==='walk'&&assets['lion-run-atlas.png']){const frame=Math.floor(locomotionFrame(o.actor,o.actor?.x??x,time)/3)%8;im=assets['lion-run-atlas.png'];sx=frame%4*640;sy=Math.floor(frame/4)*640;sw=sh=640;marker={seat:[289,245],floor:marker.floor+64};}
 const scale=-(rig.saddle.y-rig.bob)/(marker.floor-marker.seat[1]);
 c.save();c.translate(x,y+rig.bob);c.scale(flip?-1:1,1);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const seatX=flip?-rig.saddle.x:rig.saddle.x;c.drawImage(im,sx,sy,sw,sh,seatX-marker.seat[0]*scale,rig.saddle.y-rig.bob-marker.seat[1]*scale,sw*scale,sh*scale);c.restore();return true;
}

export function drawTransformedSprite(c,x,y,key,o={}){
 const g=transformGeometry[key],sheet=assets[key+'-atlas.png'];if(!g||!sheet)return false;
 const action=['attack','cast'].includes(o.animState),walking=['walk','fly','jump','dash'].includes(o.animState);let frame;
 if(action&&key==='zegion'){const t=o.actionTime||0;frame=o.animState==='cast'?12+Math.min(3,Math.floor(t/.45*4)):8+(t<.07?0:t<.14?1:t<.25?2:3);}
 else if(action){const keyFrame=spriteFrame(o)-(o.animState==='cast'?30:24);frame=8+[0,1,2,2,3,3][Math.max(0,Math.min(5,keyFrame))];}
 else if(walking)frame=4+Math.floor(locomotionPhase(o.actor,o.actor?.x??x,o.animTime||0)/6)%4;
 else frame=Math.floor((o.animTime||0)*5)%4;
 const scale=key==='dragon'?1:['disciple-female','disciple-rage','zegion'].includes(key)?adultCompanionScale70(key):.82,cell=g.cell;
 c.save();c.translate(x,y);c.scale(o.flip?-scale:scale,scale);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 if(o.formFlash>0){c.save();c.globalAlpha*=Math.min(1,o.formFlash*1.4);c.strokeStyle=key==='dragon'?'#a3dcff':'#ffb75e';c.lineWidth=1.4;c.beginPath();c.ellipse(0,-30,28+o.formFlash*15,39+o.formFlash*8,0,0,Math.PI*2);c.stroke();for(let i=0;i<10;i++){const a=i*Math.PI/5+(o.animTime||0)*2;c.fillStyle=c.strokeStyle;c.fillRect(Math.cos(a)*26,-30+Math.sin(a)*38,1.8,1.8);}c.restore();}
 if(o.hitFlash>0)c.filter=`brightness(${1+Math.min(.12,o.hitFlash*.6)})`;c.drawImage(sheet,frame%4*cell,Math.floor(frame/4)*cell,cell,cell,-g.pivot[0]/g.worldScale,-g.pivot[1]/g.worldScale,cell/g.worldScale,cell/g.worldScale);c.restore();return true;
}

export function hasPaintedSkillVFX(key){return !!assets['vfx-'+key+'.png'];}
export function drawPaintedSkillVFX(c,key,x,y,o={}){
 const im=assets['vfx-'+key+'.png'];if(!im)return false;const w=o.w||48,h=o.h||w;
 c.save();c.translate(x,y);c.rotate(o.rotation||0);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;if(key==='blackhole')c.globalCompositeOperation='source-over';const bounds=racialArtGeometry[key]||vfxGeometry[key]||[0,0,im.width,im.height],sx=w/(bounds[2]-bounds[0]),sy=h/(bounds[3]-bounds[1]);c.drawImage(im,-w*(o.anchorX??.5)-bounds[0]*sx,-h/2-bounds[1]*sy,im.width*sx,im.height*sy);c.restore();return true;
}

export function drawPaintedLoot(c,type,x,y,data){if(type==='gear'){const im=assets['equip-'+data?.slot+'.png'];if(!im)return false;c.drawImage(im,x-8,y-8,16,16);return true;}const key=type==='gold'?'gold':type==='diamond'?'diamond':['jewel','stone','xpScroll'].includes(type)?'xp':null,im=assets['loot-'+key+'.png'];if(!im)return false;const size=type==='gold'?13:12;c.drawImage(im,x-size/2,y-size/2,size,size);return true;}

export function drawPaintedPet(c,x,y,pet,time,flip){const im=assets['pets-atlas.png'];if(!im)return false;const ids=['meo_den','coc_vang','doi_tinh','linh_cau','tieu_long','ho_ly_tinh','phuong_hoang','co_long'];const index=Math.max(0,ids.indexOf(pet.id)),frame=index*2+Math.floor(time*3)%2;c.save();c.translate(x,y);c.scale(flip?-1:1,1);c.drawImage(im,frame%4*256,Math.floor(frame/4)*256,256,256,-16,-26,32,32);c.restore();return true;}
export function drawLevelAura(c,x,y,level,time){const im=assets['world-effects-atlas.png'];if(!im)return;const tier=[1,5,10,20,30,40,60,90].filter(n=>level>=n).length-1,phase=time*8,frame=Math.floor(phase)%4,mix=phase-Math.floor(phase),size=72+tier*1.2,alpha=.85+tier*.015;c.save();c.globalCompositeOperation='screen';for(const[f,weight]of[[frame,1-mix],[(frame+1)%4,mix]]){c.globalAlpha=alpha*weight;if(auraFrames[f])c.drawImage(auraFrames[f],x-size/2,y-size+4,size,size);else c.drawImage(im,f%4*384,Math.floor(f/4)*384,384,384,x-size/2,y-size+4,size,size);}c.restore();}

export function drawWorldEffect(c,key,x,y,time,status='green'){
 const im=assets['world-effects-atlas.png'];if(!im)return false;const stone=key==='stone',phase=time*6,frame=12+Math.floor(phase)%4,mix=phase-Math.floor(phase),w=stone?42:40,h=stone?52:58;
 c.save();if(status==='gray')c.filter='grayscale(1) brightness(.65)';else if(status==='yellow')c.filter='hue-rotate(150deg)';
 if(stone){c.globalAlpha*=.94+.06*Math.sin(time*3);c.drawImage(im,0,768,384,384,x-w/2,y-h*372/384,w,h);}
 else{const alpha=c.globalAlpha;for(const[f,weight]of[[frame,1-mix],[12+(frame-12+1)%4,mix]]){c.globalAlpha=alpha*weight;c.drawImage(im,f%4*384,Math.floor(f/4)*384,384,384,x-w/2,y-h*372/384,w,h);}}
 c.restore();return true;
}

export function drawCatalogSprite(c,x,y,key,o={}){o=uprightCombatPose87(o);if(drawCompanionAction72(c,assets,x,y,key,o)||drawCompanionAction71(c,assets,x,y,key,o))return true;if(drawChildCompanion(c,assets,x,y,key,o))return true;if(drawCompanionFrame(c,assets,x,y,key,o))return true;if(transformGeometry[key])return drawTransformedSprite(c,x,y,key,o);const im=assets[key+'-atlas.png'];if(!im)return false;const row=o.animState==='walk'?1:o.animState==='attack'?2:o.animState==='cast'?3:0,frame=row*4+Math.floor((o.animTime||0)*7)%4;c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;c.drawImage(im,frame%4*480,Math.floor(frame/4)*480,480,480,-40,-73.33,80,80);c.restore();return true;}

export function drawPaintedMonster(c,x,y,type,time,o={}){const types=['slime','flying-skull','ghost','wisp','bat','eyeball','jellyfish','snake','butterfly','spirit-flame','arcane-orb','iron-buffalo'],index=types.indexOf(type),im=assets['monsters-v29-atlas.png'];if(index<0||!im)return false;const frame=index*2+Math.floor(time*5)%2,size=o.isBoss?85:({'slime':30,'bat':24,'butterfly':18,'wisp':22,'eyeball':26,'snake':32,'iron-buffalo':70,'spirit-flame':26}[type]||40);c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);if(o.hitFlash>0)c.filter='brightness(1.5)';c.drawImage(im,frame%4*384,Math.floor(frame/4)*384,384,384,-size/2,-size*.9375,size,size);c.restore();return true;}

const villagerTiles=new Map();
export function drawVillager(c,npc,time){const im=assets['npcs-atlas.png'];if(!im)return;const f=npc.index*2+Math.floor(time*1.5)%2;const cacheKey=f+':'+npc.name+':'+npc.role;let tile=villagerTiles.get(cacheKey);if(!tile){tile=document.createElement('canvas');tile.width=320;tile.height=288;const b=tile.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(im,f%4*384,Math.floor(f/4)*384,384,384,64,64,192,192);b.font='bold 16px sans-serif';b.textAlign='center';b.strokeStyle='#10232a';b.lineWidth=5;b.strokeText(npc.name+' · '+npc.role+' [E]',160,50);b.fillStyle='#f6df9a';b.fillText(npc.name+' · '+npc.role+' [E]',160,50);villagerTiles.set(cacheKey,tile);}c.drawImage(tile,npc.x-50,npc.y-76.25,100,90);}

export function drawWaterfallAsset(c,x,y,h,time){const im=assets['waterfall-atlas.png'];if(!im)return false;const f=Math.floor(time*9)%8;c.save();c.globalAlpha=.85;c.drawImage(im,f%4*256,Math.floor(f/4)*256,256,256,x-9,y,18,h);c.restore();return true;}

export function drawFarmAsset(c,x,y,plot,time){const im=assets['farm-atlas.png'];if(!im)return false;const f=Math.max(0,Math.min(7,plot.step||0));c.save();if(plot.herbId==='huyet_nguyet')c.filter='hue-rotate(125deg)';else if(plot.herbId==='nam_tim')c.filter='hue-rotate(60deg)';const box=farmDrawBox103(x,y);c.drawImage(im,f%4*384,Math.floor(f/4)*384,384,384,box.x,box.y,box.w,box.h);c.restore();if(plot.trapType)drawPaintedSkillVFX(c,'basic',x+9,y-5,{w:6,h:6,alpha:.65});return true;}

export function drawVexBoss(c,e,time){const action=['cast','attack'].includes(e.animState),superForm=e.vexStage==='super',key=superForm?(action?'super-vex-attack':'super-vex-move'):'vex',g=vexGeometry[key],phase=action?Math.min(3,Math.floor((e.actionTime||0)*(e.animState==='cast'?4:11))):Math.floor(e.animTime*7)%4,frame=superForm?(action?phase:(e.animState==='walk'?4:0)+phase):(action?8:e.animState==='walk'?4:0)+phase,im=assets[key+'-'+String(frame+1).padStart(2,'0')+'.png']||assets[key+'-01.png'];if(!im)return false;c.save();c.translate(e.x,e.y);c.scale(e.flip?-1:1,1);if(e.hitFlash>0)c.filter='brightness(1.6)';const registered=vexFrameGeometry[key+'-'+String(frame+1).padStart(2,'0')]||g;c.drawImage(im,-registered.pivot[0]/registered.worldScale,-registered.pivot[1]/registered.worldScale,im.width/registered.worldScale,im.height/registered.worldScale);c.restore();return true;}


function drawRaceFighter(c,x,y,o){
 const rg=raceGeometry[o.race];if(!rg)return false;const transformed=o.form&&o.form!=='human',kind=transformed?'form':o.mounted?'riding':'human',g=rg[kind],im=assets['hero-'+o.race+(kind==='human'?'':kind==='form'?'-form':'-riding')+'-atlas.png'];if(!im)return false;
 const action=['cast','attack'].includes(o.animState),phase=raceActionPhase95(o),walking=o.animState==='walk';let frame,mix=null;
 if(kind==='riding')frame=action?4+phase:Math.floor((o.animTime||0)*5)%4;
 else if(kind==='form')frame=action?4+phase:walking?4+Math.floor((o.animTime||0)*8)%4:Math.floor((o.animTime||0)*5)%4;
 else if(action)frame=(o.animState==='cast'?16:12)+phase;
 else if(walking){const p=locomotionPhase(o.actor,o.actor?.x??x,o.animTime||0)/3;frame=4+Math.floor(p);mix=Math.floor((p%1)*4);}
 else if(['jump','fly','dash'].includes(o.animState))frame=20+(o.vy<-30?1:o.vy>30?2:3);
 else frame=0; // Stable human rest: do not cycle slightly different facial/costume drawings.
 const stable95=kind==='human'?(walking?run95.races[o.race]?.[frame-4]:action?run95.actions[o.race]?.[frame]:null):null,pivot95=stable95?.pivot||g.pivot,scale95=stable95?.scale||g.worldScale;
 c.save();c.translate(x,y);c.scale(o.flip?-1:1,1);c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;if(o.formFlash>0)c.filter='brightness(1.15)';if(o.hitFlash>0)c.filter=`brightness(${1+Math.min(.12,o.hitFlash*.6)})`;
 c.drawImage(im,frame%4*g.cell,Math.floor(frame/4)*g.cell,g.cell,g.cell,-pivot95[0]/scale95,-pivot95[1]/scale95,g.cell/scale95,g.cell/scale95);c.restore();return true;
}

export function drawTitleBadge(c,x,y,title){const badge=title?.aura?rankIdentity(title).image:'attendance-gold.png',im=assets[badge]||assets['rank-gold.png'];if(!im)return false;const size=title?.aura?22:16;c.drawImage(im,x-size/2,y-size/2,size,size);return true;}
