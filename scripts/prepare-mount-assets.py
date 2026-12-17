from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
OUT=Path(__file__).resolve().parents[1]/'assets/painted'
im=Image.open('/workspace/generated_images/exec-14c86895-3411-40b3-8032-3dd500662dc6.png').convert('RGBA');W,H=im.size
names=['su_tu','dai_bang','ca_map','ca_voi','rong_xanh','cat'];seats=[(225,181),(323,186),(297,184),(235,203),(308,195)]
markers={}
for i,name in enumerate(names):
 crop=im.crop((round(i%3*W/3),round(i//3*H/2),round((i%3+1)*W/3),round((i//3+1)*H/2)));a=np.array(crop);labels,n=ndimage.label(a[:,:,3]>=200);sizes=np.bincount(labels.ravel());keep=sizes>=60;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=248,255,a[:,:,3]);crop=Image.fromarray(a)
 if name!='cat':
  crop.save(OUT/f'mount-{name}.png',optimize=True);markers[name]={'seat':seats[i],'floor':crop.getchannel('A').getbbox()[3]}
 else:
  box=crop.getchannel('A').getbbox();crop=crop.crop(box);h=100;w=round(crop.width*h/crop.height);crop=crop.resize((w,h),Image.Resampling.LANCZOS);cv=Image.new('RGBA',(384,384));cv.alpha_composite(crop,(192-w//2,360-h));cv.save(OUT/'cat.png',optimize=True)
(OUT/'mount-geometry.js').write_text('export default '+json.dumps(markers)+';\n');(OUT/'mount-geometry.json').write_text(json.dumps(markers,indent=2));print('Prepared five painted mounts and black cat.')
# Eight ground-mount gait poses, registered by the saddle instead of the paws.
run=Image.open('/workspace/generated_images/exec-128038f5-9273-40c1-afb7-647814639170.png').convert('RGBA');rw,rh=run.size;sheet=Image.new('RGBA',(2560,1280))
for i in range(8):
 frame=run.crop((round(i%4*rw/4),round(i//4*rh/2),round((i%4+1)*rw/4),round((i//4+1)*rh/2))).resize((512,512),Image.Resampling.LANCZOS)
 a=np.array(frame);labels,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(labels.ravel());keep=counts>=60;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=248,255,a[:,:,3]);frame=Image.fromarray(a)
 r,g,b=[a[:,:,j].astype(int) for j in range(3)];yy,xx=np.indices(r.shape);purple=(a[:,:,3]>200)&(r-g>18)&(b-g>6)&(xx>100)&(xx<340)&(yy<290)
 ys,xs=np.where(purple)
 if len(ys)>40:
  upper=ys<=np.quantile(ys,.25);sx=float(np.mean(xs[upper]));sy=float(np.mean(ys[upper]))+7
  aligned=Image.new('RGBA',(640,640));aligned.alpha_composite(frame,(round(289-sx),round(245-sy)));frame=aligned
 frame.save(OUT/f'lion-run-{i+1:02}.png',optimize=True);sheet.alpha_composite(frame,(i%4*640,i//4*640))
sheet.save(OUT/'lion-run-atlas.png',optimize=True);print('Prepared eight saddle-registered lion trot frames.')
