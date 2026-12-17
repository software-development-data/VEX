"""Extract separately authored control/frame and equipment assets for V32."""
from PIL import Image
from pathlib import Path
import numpy as np
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted'
im=Image.open('/workspace/generated_images/exec-c4f1243c-b9f4-4346-a90d-7a3328d5e0e2.png').convert('RGBA')
for i,name in enumerate(['movement-ring','movement-knob','equipment-frame','disciple-shop-frame','disciple-manager-frame']):
 f=im.crop((round(i%2*im.width/2),round(i//2*im.height/3),round((i%2+1)*im.width/2),round((i//2+1)*im.height/3)));a=np.array(f);lab,n=ndimage.label(a[:,:,3]>160);counts=np.bincount(lab.ravel());counts[0]=0;mask=ndimage.binary_dilation(lab==counts.argmax(),iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);f=Image.fromarray(a);f.crop(f.getchannel('A').getbbox()).save(out/(name+'.png'),optimize=True)
im=Image.open('/workspace/generated_images/exec-821baae4-3f60-4928-b014-cd3b088fd75a.png').convert('RGBA')
for i,name in enumerate(['staff','robe','hat','ring']):
 f=im.crop((round(i*im.width/4),0,round((i+1)*im.width/4),im.height));f=f.crop(f.getchannel('A').getbbox());f.thumbnail((192,192),Image.Resampling.LANCZOS);cv=Image.new('RGBA',(208,208));cv.alpha_composite(f,((208-f.width)//2,(208-f.height)//2));cv.save(out/('equip-'+name+'.png'),optimize=True)
