import {drawPaintedMount} from './paintedSprites.js';
import {getMountRig,MOUNT_RIGS,MOUNT_SCALE} from './mountRig.js';
const TAU=Math.PI*2;
function oval(c,x,y,rx,ry,fill,stroke='#2b3e50'){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.55;c.stroke();}}
function path(c,p,col,stroke='#2b3e50',w=.6){c.beginPath();p.forEach((v,i)=>!i?c.moveTo(...v):v.length===4?c.quadraticCurveTo(...v):v.length===6?c.bezierCurveTo(...v):c.lineTo(...v));c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}}
function line(c,p,col,w=.5){c.beginPath();p.forEach((v,i)=>!i?c.moveTo(...v):v.length===4?c.quadraticCurveTo(...v):c.lineTo(...v));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();}
function material(c,x,y,r,cols){const g=c.createRadialGradient(x-r*.35,y-r*.4,.2,x,y,r);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g;}
function eye(c,x,y){oval(c,x,y,2,1.4,'#ecce85');oval(c,x+.4,y,.6,1.2,'#253c4c',null);oval(c,x-.6,y-.5,.4,.3,'#fff5d5',null);}
export function drawRiggedMount(c,x,y,flip,id,t,o={}){
 if(drawPaintedMount(c,x,y,flip,id,t,o))return;
 const rig=getMountRig(id,t,flip,o.animState);if(!rig.mounted)return;c.save();c.translate(x,y+rig.bob);c.scale((flip?-1:1)*MOUNT_SCALE,MOUNT_SCALE);c.lineJoin='round';const running=o.animState==='walk',stride=running?Math.sin(t*12)*3:0;
 const gold=material(c,-3,-16,35,['#efd39d','#bd9666','#77614f']),blue=material(c,-8,-22,40,['#bae4dc','#5b9cad','#344f73']);
 if(id==='su_tu'||id==='rong_xanh'){
  const dragon=id==='rong_xanh',body=dragon?blue:gold;
  if(dragon){for(const side of [-1,1])path(c,[[-2,-20],[-15,-42-side*2,-35,-46],[-25,-34,-30,-21],[-14,-28,-6,-12]],material(c,-17,-33,27,['#96c5ce','#507d99','#304b70']));for(let k=0;k<4;k++)line(c,[[-3,-21],[-16-k*4,-37-k]],'#bfdcd277',.4);}
  line(c,[[-23,-17],[-47,-21,-40,-40+stride]],dragon?'#487e96':'#b3976d',dragon?3.6:2.8);if(!dragon)oval(c,-40,-40+stride,3,5,'#885d49');
  for(const [xx,far]of [[-18,true],[13,true],[-16,false],[17,false]]){const step=far?-stride:stride,base=far?'#5b676b':body;path(c,[[xx-3,-17],[xx+3,-17],[xx+step+2,-7],[xx+step+4,-2],[xx+step+5,0],[xx+step-4,0],[xx+step-4,-7]],base);line(c,[[xx+step-2,-2],[xx+step+3,-2]],'#d1cab1',.4);}
  oval(c,-1,dragon?-18:-16,26,dragon?10:9,body);
  if(dragon){path(c,[[21,-19],[17,-30],[25,-36],[34,-32],[39,-24],[30,-21]],body);path(c,[[24,-34],[22,-43],[28,-36]],'#d9c89b');path(c,[[30,-34],[32,-42],[34,-34]],'#d9c89b');oval(c,33,-25,8,4,body);eye(c,29,-30);line(c,[[32,-23],[39,-24]],'#30475d',.5);for(let k=0;k<18;k++){const xx=-21+k%9*5,yy=-20+Math.floor(k/9)*5;line(c,[[xx,yy],[xx+2,yy+1.8],[xx+4,yy]],'#c6e1cb55',.35);}}
  else{for(let i=0;i<11;i++){const a=i*TAU/11;path(c,[[23,-23],[23+Math.cos(a)*15,-23+Math.sin(a)*16],[23+Math.cos(a+.3)*11,-23+Math.sin(a+.3)*12]],i%2?'#9e6c4f':'#ba8357');}oval(c,26,-24,9,10,gold);oval(c,32,-20,6,4,'#d9bf94');eye(c,28,-27);oval(c,36,-21,1.8,1.2,'#5a4c48');line(c,[[31,-17],[35,-17]],'#6c5851',.4);}
 }else if(id==='dai_bang'){
  const flap=Math.sin(t*5)*6;for(const far of [true,false]){const sign=far?-1:1;path(c,[[-3,-18],[-18,-27-flap*sign,-39,-24-flap*sign],[-28,-12,-7,-7]],blue);for(let i=0;i<7;i++)line(c,[[-7,-18],[-20-i*3,-15-flap*sign-i*.8]],'#aecfd2',.55);}
  path(c,[[-17,-14],[-33,-5],[-25,-3],[-12,-6]],'#52758d');oval(c,-2,-15,20,10,blue);oval(c,18,-24,9,8,material(c,16,-27,15,['#f4e8ca','#b6c6bc','#667e8b']));path(c,[[24,-25],[34,-21],[23,-19]],'#d7b577');eye(c,20,-27);for(const xx of [-3,9]){line(c,[[xx,-7],[xx+1,0]],'#ba9c70',1.7);line(c,[[xx-3,1],[xx+4,1]],'#d3b57e',1);}
 }else{
  const whale=id==='ca_voi',ry=whale?16:13;path(c,[[-29,-15],[-48,-30],[-42,-14],[-47,0],[-27,-7]],blue);oval(c,0,-14,34,ry,blue);path(c,[[-25,-9],[-4,-4,28,-10],[21,1,-6,0],[-25,-9]],'#c8ded3',null);path(c,[[0,-20],[-4,-39],[12,-24]],'#4c7899');path(c,[[7,-7],[18,7],[21,-8]],'#4b7590');eye(c,25,-19);line(c,[[28,-9],[35,-12]],'#304f67',.5);if(whale){line(c,[[19,-29],[16,-40,25,-43]],'#a5e2df',1);line(c,[[19,-29],[21,-43,30,-40]],'#c0efdf',.7);}
 }
 // Saddle geometry is the same contract that positions the rider's pelvis.
 const r=MOUNT_RIGS[id];path(c,[[r.seatX-9,r.seatY+1],[r.seatX+8,r.seatY+1],[r.seatX+10,r.seatY+9],[r.seatX-10,r.seatY+9]],'#613e4b','#ddc495',.45);oval(c,r.seatX,r.seatY,9,2.4,'#b49874','#e2cf9b');line(c,[[r.seatX-6,r.seatY+3],[r.seatX-5,r.seatY+14]],'#bca37a',.7);path(c,[[r.seatX-8,r.seatY+13],[r.seatX-2,r.seatY+13],[r.seatX-2,r.seatY+17],[r.seatX-8,r.seatY+17]],'#6b6259','#c3b78e',.4);
 c.restore();
}
