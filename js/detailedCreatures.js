// Original high-resolution Canvas creatures. No external sprite images.
const TAU=Math.PI*2;
const supported=new Set(['ghost','frog','bat','wisp','spirit-flame']);
function path(c,pts,fill,outline='#33445c',w=.4){c.beginPath();pts.forEach((p,i)=>!i?c.moveTo(...p):p.length===6?c.bezierCurveTo(...p):p.length===4?c.quadraticCurveTo(...p):c.lineTo(...p));c.closePath();c.fillStyle=fill;c.fill();if(outline){c.strokeStyle=outline;c.lineWidth=w;c.stroke();}}
function oval(c,x,y,rx,ry,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();}
function grad(c,x,y,r,colors){const g=c.createRadialGradient(x-r*.3,y-r*.3,.1,x,y,r);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;}
function line(c,pts,col,w){c.beginPath();pts.forEach((p,i)=>!i?c.moveTo(...p):p.length===4?c.quadraticCurveTo(...p):c.lineTo(...p));c.strokeStyle=col;c.lineWidth=w;c.stroke();}
export function drawDetailedCreature(c,x,y,type,t,o={}){
 if(!supported.has(type))return false;
 const s=o.scale??(o.isBoss?1.8:1.05),phase=t*3+(o.seed||0)*.618;
 c.save();c.translate(x,y);c.scale(o.flip?-s:s,s);c.globalAlpha*=o.alpha??1;c.lineCap='round';c.lineJoin='round';if(o.hitFlash>0)c.filter='brightness(1.6)';
 if(type==='ghost'){
  const drift=Math.sin(phase)*1.5;c.translate(0,drift);const fabric=grad(c,-3,-22,26,['#ecf6ef','#a1ccdc','#587caa','#334563']);
  for(const side of [-1,1])path(c,[[side*8,-22],[side*15,-21,side*15,-13],[side*24,-8,side*26,-12],[side*23,-3,side*13,-8],[side*8,-14]],fabric,'#7e9db8',.35);
  path(c,[[-12,-4],[-17,-17,-12,-35,0,-38],[13,-38,16,-20,11,-9],[10,-3,16,2],[6,-2,6,4],[0,1,-3,5],[-7,1,-12,4],[-9,-2,-12,-4]],fabric,'#6d91ad',.4);
  // Draped folds, broken hems, thin rim light, and a shadowed face beneath a hood.
  for(let i=0;i<7;i++){const xx=-9+i*3;line(c,[[xx,-19],[xx-3,-9,xx+Math.sin(phase+i)*2,1]],i%2?'#d8e9ee77':'#52779d77',.4);}
  path(c,[[-9,-24],[-8,-34,1,-35],[9,-33,10,-23],[5,-16,-3,-18],[-9,-24]],grad(c,0,-26,13,['#638bac','#365375','#26334f']),'#a8d5de',.3);
  for(const xx of [-4,4]){oval(c,xx,-26,1.7,2.1,'#b9f3e9');oval(c,xx+.3,-26,.5,1.6,'#42758f');oval(c,xx-.45,-27,.4,.5,'#fbfff2');}line(c,[[-1,-21],[1,-20,3,-22]],'#9ac1d3',.3);
  line(c,[[-10,-26],[-8,-35,0,-36],[9,-34,11,-23]],'#e3f3e899',.55);
  for(let i=0;i<8;i++){const a=phase*.7+i*2.4,r=15+i%3*3;oval(c,Math.cos(a)*r,-17+Math.sin(a)*14,.23+i%2*.14,.35,'#ceffff99');}
 }else if(type==='frog'){
  const breathe=Math.sin(phase)*.35,skin=grad(c,-5,-17,25,['#c9d88e','#7c9b52','#465e39','#283e37']);c.translate(0,breathe);
  // Folded rear thighs, sloping back, throat pouch, elbows, wrists and spread toes.
  oval(c,-9,-6,10,7,skin);oval(c,6,-10,12,9,skin);
  path(c,[[-15,-4],[-12,-11,-4,-7],[-4,-3,-11,0],[-18,0]],skin);
  path(c,[[-14,-10],[-13,-24,1,-26],[15,-27,17,-15],[14,-5,4,-3],[-8,-3,-14,-10]],skin);
  oval(c,7,-12,8,8,grad(c,4,-15,13,['#f0dfad','#c4bd83','#828957']));
  path(c,[[10,-15],[15,-13,13,-7],[12,-3,18,-2],[21,0,13,0],[8,-3,9,-10]],skin);
  for(const [xx,yy]of [[-13,0],[14,0]])for(let j=0;j<3;j++)line(c,[[xx,yy-1],[xx+3+j*2,yy+1+j*.4]],'#acbd7b',.7);
  path(c,[[-4,-20],[-5,-30,7,-30],[17,-29,20,-22],[18,-16,5,-17],[-4,-20]],skin);
  for(const xx of [2,12]){oval(c,xx,-29,4.1,4.2,skin);oval(c,xx+.6,-29.2,2.9,2.8,grad(c,xx,-30,4,['#fce0a1','#c5a258','#7b7042']));oval(c,xx+1,-29,2.4,.65,'#2e322b');oval(c,xx,-30.4,.7,.45,'#fff4d4');}
  line(c,[[0,-20],[10,-18,18,-21]],'#314b38',.5);
  for(let i=0;i<65;i++){const xx=-11+(i*7.13%24),yy=-23+(i*3.73%15);if(((xx+1)/12)**2+((yy+16)/9)**2>1)continue;oval(c,xx,yy,.25+i%3*.18,.2+i%2*.15,i%3?'#344f3680':'#c8d38e99');}
 }else if(type==='bat'){
  const flap=Math.sin(phase*4)*7;
  for(const side of [-1,1]){const membrane=grad(c,side*12,-18,30,['#bda1ba','#786683','#443e5e','#292f49']);path(c,[[0,-18],[side*10,-34-flap,side*29,-30-flap],[side*23,-22,side*26,-12],[side*15,-20,side*16,-5],[side*8,-12,side*3,-3]],membrane,'#32344b',.5);
   for(let j=0;j<4;j++){const xx=side*(8+j*5);line(c,[[0,-17],[side*(5+j*3),-23-flap*.4,xx,-10-j*4-flap*.4]],'#d4b9c077',.3);}
  }
  oval(c,0,-13,5.5,9,grad(c,-2,-17,13,['#d5c5ba','#7c7785','#373b56']));for(const side of [-1,1])path(c,[[side*2,-21],[side*5,-32],[side*8,-22]],'#686276');oval(c,0,-22,6,5.5,grad(c,-2,-24,9,['#bcb6b1','#747484','#3b4058']));
  for(const xx of [-2.7,2.7]){oval(c,xx,-22.5,1.4,.9,'#e8c07d');oval(c,xx,-22.5,.35,.8,'#3a3544');}path(c,[[-2,-19],[0,-17],[2,-19]],'#c1aaa9');
  for(let i=0;i<25;i++){const xx=Math.sin(i*2.4)*4,yy=-18+(i%9);line(c,[[xx,yy],[xx+.6,yy+1.7]],i%2?'#ccc1b855':'#303c5555',.22);}
 }else{
  const flame=type==='spirit-flame',colors=flame?['#fff9d3','#f6c08b','#c5769d','#564e89']:['#f2fff2','#a3e9d9','#509bb3','#3b507a'];
  for(let layer=0;layer<4;layer++){const k=1-layer*.17;c.save();c.scale(k,k);path(c,[[-9,0],[-17,-16,-3,-24,2,-38-Math.sin(phase)*3],[5,-25,17,-19,10,-7],[8,1,0,4],[-9,0]],grad(c,-2,-17,24,colors),null);c.restore();}
  for(let i=0;i<12;i++){const age=(t*.5+i*.083)%1;oval(c,Math.sin(i*2.3+age*5)*(4+age*10),-7-age*37,.2+(1-age)*.6,.3+(1-age)*.8,colors[1]+'99');}
 }
 c.restore();return true;
}
