import treeLevels from '../assets/painted/devil-tree-levels.js';
import {loadPaintedImage} from './paintedAssetLoader.js';
import {installSkillArtwork} from './skillArtwork.js';
import terrainGeometry from '../assets/painted/terrain-geometry.js';
const art={};let ready=false,pending;
export function loadPaintedEnvironment(){
 if(pending)return pending;const script=[...document.scripts].find(s=>s.src.includes('/js/bundle.js')),root=script?new URL('../assets/painted/',script.src):new URL('../assets/painted/',document.baseURI);
 const files=['devil-tree.png','devil-fruit.png',...Array.from({length:9},(_,i)=>'devil-tree-lv'+(i+1)+'.png'),...Array.from({length:9},(_,i)=>'devil-tree-ripe-lv'+(i+1)+'.png'),...['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken'].map(n=>'vfx-'+n+'.png'),'landmark-dragon-bridge.png',...['stone','cave','wood','karst','citadel','volcano','roof','dock','coast'].map(n=>'platform-'+n+'.png'),'rock-platform.png',...['hanoi','bacbo','karst','hue','mekong','highlands','northwest','coast','southcity'].map(n=>'vietnam-'+n+'.jpg'),...['townhouse','rural-house','bang-tree','bamboo','market-stall','courtyard','lotus-wall','treasure'].map(n=>'vn-'+n+'.png')];
 files.sort((a,b)=>Number(!a.startsWith('vietnam-'))-Number(!b.startsWith('vietnam-')));
 const report=()=>{document.documentElement.dataset.paintedEnvironment=files.every(file=>art[file])?'ready':'partial';};
 pending=Promise.all(files.map(file=>loadPaintedImage(new URL(file+'?v=dragon-style-41',root).href,im=>{art[file]=im;report();if(typeof window!=='undefined')window.dispatchEvent(new Event('painted-environment-update'));},{priority:file.startsWith('vietnam-')?'high':'low'}))).then(()=>{ready=true;report();return true;});return pending;
}
// Only use a region painting where its geography matches; other destinations keep their landmarks.
export const VIETNAM_SCENES=Object.freeze({trangtrai:'bacbo',haiphong:'coast',phutho:'northwest',thainguyen:'northwest',tuyenquang:'northwest',langson:'northwest',caobang:'northwest',laocai:'northwest',sonla:'northwest',dienbien:'northwest',laichau:'northwest',thanhhoa:'bacbo',hatinh:'coast',quangtri:'coast',danang:'coast',quangngai:'coast',khanhhoa:'coast',lamdong:'highlands',dongnai:'southcity',tayninh:'southcity',hochiminh:'southcity',hcm:'southcity',angiang:'mekong',camau:'mekong',hanoi:'hanoi',bacninh:'bacbo',hungyen:'bacbo',nghean:'bacbo',ninhbinh:'karst',quangninh:'karst',hue:'hue',dongthap:'mekong',vinhlong:'mekong',cantho:'mekong',daklak:'highlands',gialai:'highlands'});
export function drawPaintedBackdrop(c,reg){const key=VIETNAM_SCENES[reg.provinceId],im=art['vietnam-'+key+'.jpg'];if(!im)return false;c.drawImage(im,0,0,640,360);return true;}
export function drawPaintedTree(c,x,y,size,theme){if(!['green','pink'].includes(theme))return false;const im=art[theme==='pink'?'vn-bamboo.png':'vn-bang-tree.png'];if(!im)return false;const w=140*size,h=w*im.height/im.width;c.drawImage(im,x-w/2,y-h,w,h);return true;}
export function drawPaintedHouse(c,y,provinceId='hanoi'){const im=art[provinceId==='hanoi'?'vn-townhouse.png':'vn-rural-house.png'];if(!im)return false;const w=provinceId==='hanoi'?112:150,h=w*im.height/im.width;c.drawImage(im,153-w/2,y-h,w,h);for(const[file,x,width]of [['vn-market-stall.png',470,65],['vn-lotus-wall.png',90,38]]){const prop=art[file];if(prop)c.drawImage(prop,x,y-width*prop.height/prop.width,width,width*prop.height/prop.width);}return true;}
export function drawPaintedPlatform(c,p){if(!art['rock-platform.png'])return false;const im=art['rock-platform.png'],w=p.w+8,h=w*im.height/im.width;c.drawImage(im,p.x-4,p.y-h*.095,w,h);return true;}
export function drawPaintedGround(c,x,y,w,h){if(!art['rock-platform.png'])return false;const im=art['rock-platform.png'],iw=im.width-32,ih=im.height-32;c.drawImage(im,16+iw*.30,16+ih*.32,iw*.40,ih*.37,x,y,w,h);c.drawImage(im,16,16,iw,ih*.25,x,y-3,w,18);return true;}
export function installPaintedUI(){
 installSkillArtwork();
 const base=document.getElementById('joystick-base');if(base){base.style.backgroundImage="url('assets/painted/control-movement-ring.png?v=55')";base.style.backgroundSize='100% 100%';}
}

export function drawThemedPlatform(c,p){
 const g=terrainGeometry[p.style];if(!g)return false;
 const im=art[p.style==='bridge'?'landmark-dragon-bridge.png':'platform-'+p.style+'.png'];if(!im)return false;
 if(p.style==='bridge'&&!p.visual)return true;
 const w=p.style==='bridge'?g.worldWidth:p.w,x=p.style==='bridge'?g.worldX:p.x,scale=w/g.width,h=g.height*scale,pad=g.padding*scale,base=p.baseY??232;
 c.drawImage(im,x-pad,base-h-pad,im.width*scale,im.height*scale);return true;
}

export function drawFarmChest(c,x,y){const im=art['vn-treasure.png'];if(!im)return false;const w=32,h=w*im.height/im.width;c.drawImage(im,x-w/2,y-h,w,h);return true;}

// Full padded image; root anchor measured once from authored alpha, never per frame.
export function drawDevilTree(c,x,y,tree,now=Date.now()){
 const level=Math.max(1,Math.min(9,tree?.level||1)),g=treeLevels[level],ripe=now>=(tree?.readyAt??Infinity),im=art['devil-tree-'+(ripe?'ripe-':'')+'lv'+level+'.png'];if(!im)return false;
 const bounds=ripe?g.ripe:g,h=g.height/(bounds.floor-bounds.top),w=h*im.width/im.height;c.drawImage(im,x-w/2,y-h*bounds.floor,w,h);return true;
}
