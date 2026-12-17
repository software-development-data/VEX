// Original procedural matte painting. Generated from code and cached by the renderer.
const TAU=Math.PI*2;
const hash=(x,y,s)=>{let n=Math.imul(x+Math.imul(y,374761393)+s,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295;};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=a=>`rgb(${a.map(v=>Math.round(v)).join(',')})`;
function noise(x,y,s){const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy,xx=u*u*(3-2*u),yy=v*v*(3-2*v);return(hash(ix,iy,s)*(1-xx)+hash(ix+1,iy,s)*xx)*(1-yy)+(hash(ix,iy+1,s)*(1-xx)+hash(ix+1,iy+1,s)*xx)*yy;}
export function drawPaintedLandscape(c,reg){
 const night=reg.night,ice=reg.biome==='ice',desert=reg.biome==='desert',seed=(reg.id||1)*71;
 const sky=c.createLinearGradient(0,0,0,360);sky.addColorStop(0,night?'#112c49':'#398dc4');sky.addColorStop(.6,night?'#3f697d':'#a8dcdf');sky.addColorStop(1,night?'#8b9d97':'#f6e9bd');c.fillStyle=sky;c.fillRect(0,0,640,360);
 const sx=night?450:112,sy=night?58:73,g=c.createRadialGradient(sx,sy,3,sx,sy,110);g.addColorStop(0,night?'#b5eaff88':'#fff1bca0');g.addColorStop(1,'#fff5d000');c.fillStyle=g;c.fillRect(sx-110,sy-110,220,220);c.fillStyle=night?'#e1f6e9':'#fff4c9';c.beginPath();c.arc(sx,sy,night?16:10,0,TAU);c.fill();
 if(night)for(let i=0;i<95;i++){c.fillStyle=`rgba(219,240,248,${.2+hash(i,2,seed)*.5})`;c.fillRect(hash(i,3,seed)*640,hash(i,4,seed)*145,.25+hash(i,5,seed)*.5,.5);}
 // Wispy clouds: hundreds of small overlapping strokes with lit tops and blue bases.
 for(let cloud=0;cloud<7;cloud++){
  const cx=hash(cloud,8,seed)*730-45,cy=24+hash(cloud,9,seed)*85,w=32+hash(cloud,10,seed)*66;
  for(let i=0;i<170;i++){const x=(hash(i,cloud,seed+1)-.5)*w*2,y=(hash(i,cloud,seed+2)-.5)*17;if((x/w)**2+(y/11)**2>1)continue;const size=2+hash(i,cloud,seed+3)*8;c.fillStyle=night?`rgba(146,176,193,${.035})`:`rgba(${y<0?'255,250,226':'204,229,230'},.13)`;c.beginPath();c.ellipse(cx+x,cy+y,size*2,size*.38,0,0,TAU);c.fill();}
 }
 const W=1280,H=720,cv=document.createElement('canvas');cv.width=W;cv.height=H;const cc=cv.getContext('2d'),img=cc.createImageData(W,H),d=img.data;
 const layers=[{base:245,amp:140,f:.004,col:[128,190,195]},{base:335,amp:180,f:.006,col:[81,156,160]},{base:435,amp:150,f:.008,col:[51,126,112]},{base:555,amp:135,f:.011,col:[37,100,82]}];
 for(let layer=0;layer<4;layer++){
  const L=layers[layer],heights=new Float32Array(W);for(let x=0;x<W;x++){
   let crest=0;
   for(let peak=0;peak<9;peak++){const px=peak*185-80+hash(peak,layer,seed)*130,span=55+hash(peak,layer,seed+7)*95,high=L.amp*(.45+hash(peak,layer,seed+3)*.7);crest=Math.max(crest,high*Math.exp(-Math.pow(Math.abs(x-px)/span,1.5)));}
   heights[x]=L.base-crest+noise(x*.025,0,seed+layer+19)*10;
  }
  let base=ice?mix(L.col,[148,184,203],.5):desert?mix(L.col,[198,149,106],.65):L.col;if(night)base=base.map((v,i)=>v*[.47,.60,.77][i]);
  for(let x=0;x<W;x++)for(let y=Math.max(0,Math.floor(heights[x]));y<H;y++){
   const slope=(heights[Math.min(W-1,x+3)]-heights[Math.max(0,x-3)])/6,depth=(y-heights[x])/250;
   const folds=noise(x*.016,y*.008,seed+layer*9),detail=noise(x*.11,y*.09,seed+layer+44),light=.92+Math.max(-.08,Math.min(.12,-slope*.12))*Math.exp(-depth*4)+(folds-.5)*.18+(detail-.5)*.035;
   let col=base.map(v=>v*light);if(layer>1&&!ice&&!desert){const vegetation=noise(x*.08,y*.13,seed+8),canopy=Math.max(0,vegetation-.35)*12;col[1]+=canopy;col[0]+=canopy*.3;col[2]-=canopy*.35;}
   if(ice&&layer<3&&y-heights[x]<12+noise(x*.025,y*.03,seed)*14)col=mix(col,[213,231,226],.65);
   const fog=Math.min(.44,Math.max(0,depth*.35)),fogCol=night?[81,116,133]:[180,211,200];col=mix(col,fogCol,fog);const p=(y*W+x)*4;d[p]=col[0];d[p+1]=col[1];d[p+2]=col[2];d[p+3]=255;
  }
 }
 cc.putImageData(img,0,0);c.drawImage(cv,0,0,640,360);
 // Forest canopy follows the hills instead of repeating identical triangular mountains.
 if(!desert&&!ice)for(let band=0;band<2;band++)for(let i=0;i<260;i++){
  const x=hash(i,band,seed+90)*660-10,y=215+band*48+noise(x*.013,band,seed)*29,h=4+hash(i,band,seed+91)*(9+band*6),w=h*.56;
  const col=night?[26,64,76]:band?[41,96,86]:[65,125,115];c.strokeStyle=rgb(col.map(v=>v*.75));c.lineWidth=.5;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.stroke();
  for(let k=0;k<7;k++){const yy=y-h+k*h*.13,ww=w*(.3+k*.11);c.fillStyle=rgb(col.map(v=>v*(.9+hash(i,k,seed)*.20)));c.beginPath();c.ellipse(x+(hash(i,k,seed+1)-.5)*ww,yy,ww,.9+k*.20,0,0,TAU);c.fill();}
 }
 const haze=c.createLinearGradient(0,240,0,360);haze.addColorStop(0,'#c8e1d000');haze.addColorStop(1,night?'#89b4ba33':'#e4edca66');c.fillStyle=haze;c.fillRect(0,240,640,120);
}
