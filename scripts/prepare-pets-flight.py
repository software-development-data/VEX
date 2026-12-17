from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted'
def clean(im):
 a=np.array(im.convert('RGBA'));lab,n=ndimage.label(a[:,:,3]>180);cnt=np.bincount(lab.ravel());keep=cnt>40;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);return Image.fromarray(a)
im=Image.open('/workspace/generated_images/exec-d0f088de-f762-4524-b08f-107292587294.png');sheet=Image.new('RGBA',(1024,1024))
for i in range(16):
 f=clean(im.crop((round(i%4*im.width/4),round(i//4*im.height/4),round((i%4+1)*im.width/4),round((i//4+1)*im.height/4))));f=f.crop(f.getchannel('A').getbbox());f.thumbnail((224,224),Image.Resampling.LANCZOS);sheet.alpha_composite(f,(i%4*256+128-f.width//2,i//4*256+240-f.height))
sheet.save(out/'pets-atlas.png',optimize=True)
im=Image.open('/workspace/generated_images/exec-6ea2897e-18cd-4a0f-a2b2-c7b6e025b988.png');sheet=Image.new('RGBA',(2560,3200));meta={}
for row,name in enumerate(['su_tu','dai_bang','ca_map','ca_voi','rong_xanh']):
 for col in range(4):
  f=clean(im.crop((round(col*im.width/4),round(row*im.height/5),round((col+1)*im.width/4),round((row+1)*im.height/5))));f=f.resize((512,360),Image.Resampling.LANCZOS);a=np.array(f);r,g,b=[a[:,:,j].astype(int) for j in range(3)];yy,xx=np.indices(r.shape);mask=(a[:,:,3]>200)&(r-g>20)&(b-g>4)&(xx>80)&(xx<390)&(yy<260);ys,xs=np.where(mask)
  sx,sy=(np.median(xs),np.quantile(ys,.15)) if len(xs)>15 else (256,140)
  cv=Image.new('RGBA',(640,640));cv.alpha_composite(f,(round(320-sx),round(250-sy)));sheet.alpha_composite(cv,(col*640,row*640))
sheet.save(out/'mount-flight-atlas.png',optimize=True)
print('Prepared pets and saddle-registered flying mounts')
