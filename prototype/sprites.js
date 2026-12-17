import {spritePose,spriteFrame} from '../js/spriteFrames.js';
import {drawIllustratedFighter,fighterHeadSurface} from '../js/illustratedFighter.js';
const GRID=128,SCALE=1.8,sheets=new Map();
const pal={hoa:{light:'#eddcae',base:'#ac4f51',dark:'#47364e',cape:'#6c3549'},thuy:{light:'#d6e9e3',base:'#46899f',dark:'#283f61',cape:'#345578'}};
function poly(c,points,fill,stroke='#273549'){c.beginPath();points.forEach((p,i)=>!i?c.moveTo(...p):p.length===4?c.quadraticCurveTo(...p):c.lineTo(...p));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.5;c.stroke();}}
function line(c,points,color,width){c.beginPath();points.forEach((p,i)=>!i?c.moveTo(...p):c.lineTo(...p));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
function oval(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();}
function gradient(c,colors){const g=c.createLinearGradient(-9,-32,10,0);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;}
// Five independent paperdoll passes, all registered to the same foot pivot.
function Body(c,p,up){for(const [side,F,K]of [[-1,p.farFoot,p.farKnee],[1,p.nearFoot,p.nearKnee]]){const x=side*4,y=F[1]*.6;line(c,[[x,-14],[x+K[0]*.2,-8+y*.3],[x+F[0]*.13,y-1]],'#27384c',5.5);line(c,[[x-1,-13],[x+K[0]*.2-1,-8+y*.3],[x+F[0]*.13-1,y-1]],'#738093',1);poly(c,[[x-2.6,y-3],[x+2.5,y-3],[x+3,y+1],[x-3,y+1]],gradient(c,['#aab0b6','#556073','#2d3e53']));}for(const side of [-1,1]){const H=side<0?p.farHand:p.nearHand,xx=side*9,yy=-18+(H[0]*side-10)*.25;line(c,[[side*6,-28],[side*10,-23],[xx,yy]],'#a97c70',4.3);line(c,[[side*6-.6,-28],[side*10-.6,-23],[xx-.6,yy]],'#efc7a4',2.3);oval(c,xx,yy,2.1,2.6,'#dbaf91');}}
function Outfit(c,p,P,up){
 poly(c,[[-5,-31],[-8,-29],[-9,-22],[-6,-11],[6,-11],[9,-22],[8,-29],[5,-31]],gradient(c,[P.light,P.base,P.dark]));
 if(up){poly(c,[[-7,-30],[-11,-24],[-12+p.scarf*.3,-5],[-5,-8],[0,-6],[11+p.scarf*.3,-4],[9,-25],[6,-30]],gradient(c,['#bc9180',P.cape,'#342d49']));for(let i=-2;i<=2;i++)line(c,[[i*2,-26],[i*3,-10]],i%2?'#e5b48a66':'#261f3c77',.55);poly(c,[[-5,-29],[0,-26],[5,-29],[4,-24],[0,-22],[-4,-24]],'#675b63');}
 else{
 poly(c,[[-5.2,-27],[-2,-29,2,-28],[5.5,-26],[4.8,-19],[0,-16.5],[-4.7,-19]],gradient(c,['#b0bcc3','#687f93','#304860']));
 poly(c,[[-4,-26],[-1,-27],[0,-21],[-3,-19]],'#d4d6bb55',null);poly(c,[[1,-27],[4.6,-25],[4,-20],[0,-17.5]],'#20334d55',null);
 line(c,[[-5,-26],[-2,-28],[2,-27],[5,-25]],'#ead2a2',.7);line(c,[[-4,-19],[0,-17.2],[4,-19]],'#bbc4ad',.5);
 poly(c,[[0,-25],[1.5,-23],[0,-21],[-1.5,-23]],'#88d6dc');line(c,[[-6,-29],[-3,-23],[0,-17]],'#c3a57c',1.0);
 }
 for(const side of [-1,1]){poly(c,[[side*4,-29],[side*7,-31],[side*10,-28],[side*10,-25],[side*6,-25]],gradient(c,['#ead6a4','#aaa58f','#647284']));line(c,[[side*5,-29],[side*7,-30],[side*9,-28]],'#fff0c4',.4);poly(c,[[side*3,-13],[side*7,-13],[side*9,-5],[side*5,-6],[side*2,-10]],gradient(c,[P.light,P.base,P.dark]));line(c,[[side*5,-12],[side*7,-6]],'#d4b781',.35);}
 line(c,[[-7,-13],[7,-13]],'#33384d',3);line(c,[[-7,-13.4],[7,-13.4]],'#bcaa7b',1.0);if(!up){oval(c,0,-13,1.8,1.7,'#dfca92');oval(c,0,-13,1,1,'#596470');}
}

function Face(c,p,up,academy){if(up)return;const head=fighterHeadSurface('novice',academy,'none',p.blink,false,'face');c.drawImage(head,-13,-54+(p.headBob||0),26,27);}
function HairHat(c,p,up,academy){if(!up){const head=fighterHeadSurface('novice',academy,'witch',p.blink,false,'hair');c.drawImage(head,-13,-54+(p.headBob||0),26,27);return;}c.save();c.translate(0,p.headBob||0);poly(c,[[-9,-35],[-12,-45],[-9,-51],[-5,-54],[-2,-58],[1,-55],[6,-56],[9,-52],[12,-48],[10,-37],[5,-33],[-5,-33]],gradient(c,['#8995ae','#4b587b','#202f4c']));for(let i=-3;i<=3;i++)line(c,[[i*2,-52],[i*2.7,-41],[i*2,-35]],i%2?'#9ba9be66':'#1b2a4355',.4);line(c,[[-10,-38],[10,-38]],'#7795aa',1.6);c.restore();}
function Weapon(c,p,P,up){const x=-11,y=-18+(p.farHand[0]*-1-10)*.25;line(c,[[x,y+16],[x,y-24]],'#3a3445',1.9);line(c,[[x-.4,y+15],[x-.4,y-24]],'#e2c491',.8);poly(c,[[x,y-32],[x+3,y-27],[x,y-23],[x-3,y-27]],gradient(c,['#f4f6cf','#88dce3','#5a7cad']));}
function framePose(index){if(index<36)return spritePose(index);const p=spritePose(0);p.blink=true;if(index<39){p.lean=-2-(index-36);p.nearHand=[5,-25];p.nearElbow=[8,-26];}return p;}
function paint(c,index,direction,academy){const p=framePose(index);c.save();if(index>=39){const f=(index-39)/5;c.rotate(-f*1.15);c.scale(1-f*.4,1-f*.4);}if(index>=36&&index<39)c.translate(-3+(index-36),0);
 if(direction==='right')drawIllustratedFighter(c,0,0,{level:1,academy,hat:'witch',pose:p,animState:index>=30&&index<36?'cast':index>=24&&index<30?'attack':index>=6&&index<18?'walk':'idle'});
 else{const up=direction==='up',P=pal[academy]||pal.hoa;c.lineJoin='round';if(!up)poly(c,[[-6,-30],[-12,-23],[-12,-6],[0,-9],[11,-5],[9,-27]],P.cape);Body(c,p,up);Outfit(c,p,P,up);Face(c,p,up,academy);HairHat(c,p,up,academy);Weapon(c,p,P,up);}
 c.restore();}
export function atlas(direction='down',academy='hoa'){const dir=direction==='left'?'right':direction,key=dir+academy;if(sheets.has(key))return sheets.get(key);const cv=document.createElement('canvas');cv.width=GRID*9;cv.height=GRID*5;const c=cv.getContext('2d');for(let i=0;i<45;i++){c.save();c.beginPath();c.rect(i%9*GRID,Math.floor(i/9)*GRID,GRID,GRID);c.clip();c.translate(i%9*GRID+64,Math.floor(i/9)*GRID+128);c.scale(SCALE,SCALE);paint(c,i,dir,academy);c.restore();}sheets.set(key,cv);return cv;}
export function frameIndex(a){if(a.state==='hurt')return 36+Math.min(2,Math.floor(a.time/.08));if(a.state==='die')return 39+Math.min(5,Math.floor(a.time/.65*6));return spriteFrame({animState:a.state==='skill'?'cast':a.state,animTime:a.time,actionTime:a.time,actionDuration:a.state==='skill'?.46:.32,skillId:'fireball'});}
export function drawActor(c,a,scale=1){const i=frameIndex(a),sheet=atlas(a.direction,a.academy||'thuy');c.save();c.translate(Math.round(a.x),Math.round(a.y));if(a.direction==='left')c.scale(-1,1);c.scale(scale,scale);c.imageSmoothingEnabled=false;if(a.flash>0)c.filter='brightness(1.6)';c.drawImage(sheet,i%9*128,Math.floor(i/9)*128,128,128,-64/SCALE,-128/SCALE,128/SCALE,128/SCALE);c.restore();}
export function warmSprites(){for(const dir of ['down','up','right'])for(const academy of ['hoa','thuy'])atlas(dir,academy);}
