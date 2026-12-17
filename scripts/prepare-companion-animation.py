"""Register separate AI-drawn frames; no painted inbetweens or runtime pixel work."""
from pathlib import Path
from PIL import Image
import numpy as np,json
from scipy import ndimage
root=Path(__file__).resolve().parents[1]/'assets/painted/companions'
heights={'idle':216,'run-contact':196,'run-pass':204,'run-opposite':196,'punch':196,'cast-prepare':216,'palm-cast':210,'cast-recover':216,'jump':180,'fly':144,'hurt':204,'land':136}
geometry={}
for name in ['lumier','azur']:
 geometry[name]={};dest=root/name/'runtime';dest.mkdir(exist_ok=True)
 for pose in [*heights,'form-idle','form-move','form-cast-prepare','form-cast-release']:
  im=Image.open(root/name/(pose+'.png')).convert('RGBA');a=np.array(im)
  lab,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(lab.ravel());keep=counts>=18;keep[0]=False
  mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);im=Image.fromarray(a)
  b=im.getchannel('A').getbbox();im=im.crop(b);a=np.array(im);ys,xs=np.where(a[:,:,3]>=180)
  low=xs[ys>=im.height*.70];foot=float((low.min()+low.max())/2);scale=(128 if name=='lumier' else 96)/im.height if pose.startswith('form-') else heights[pose]/im.height
  scale=min(scale,154/max(foot,im.width-foot));size=(max(1,round(im.width*scale)),max(1,round(im.height*scale)))
  out=Image.new('RGBA',(384,384));offset=(round(192-foot*scale),352-size[1]);out.alpha_composite(im.resize(size,Image.Resampling.LANCZOS),offset)
  box=out.getchannel('A').getbbox();assert box and min(box[0],box[1],384-box[2],384-box[3])>=30,(name,pose,box)
  out.save(dest/(pose+'.png'),optimize=True)
  if pose=='palm-cast':
   a=np.array(out);skin=(a[:,:,3]>128)&(a[:,:,0]>150)&(a[:,:,0]>a[:,:,1]*.98)&(a[:,:,0]>a[:,:,2]*1.2)&(a[:,:,1]>a[:,:,2]*1.05)&(a[:,:,1]>75);yy,xx=np.where(skin)
   if len(xx):sel=xx>=np.percentile(xx,97);hand=[float(np.median(xx[sel])),float(np.median(yy[sel]))]
   else:hand=[box[2]-3,box[1]+(box[3]-box[1])*.22]
   geometry[name]={'cell':384,'pivot':[192,352],'worldScale':4,'releaseHand':hand}
out=root.parent/'companion-animation-geometry.js';out.write_text('export default '+json.dumps(geometry)+';\n')
print('PASS32 separate registered companion frames, >=30px alpha gutters and common foot pivot')
