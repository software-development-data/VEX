"""Extract original Vietnamese regional scenery and prop artwork."""
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted'
im=Image.open('/workspace/generated_images/exec-61e02984-8191-4acd-8006-5390e69cb099.png').convert('RGB');w,h=im.size
for i,name in enumerate(['hanoi','bacbo','karst','hue','mekong','highlands']):
 im.crop((round(i%3*w/3),round(i//3*h/2),round((i%3+1)*w/3),round((i//3+1)*h/2))).save(out/f'vietnam-{name}.jpg',quality=94)
im=Image.open('/workspace/generated_images/exec-de293161-e92a-4bd5-9e87-3c3a3d4506e3.png').convert('RGBA');w,h=im.size
for i,name in enumerate(['townhouse','rural-house','bang-tree','bamboo','market-stall','courtyard','lotus-wall','treasure']):
 crop=im.crop((round(i%4*w/4),round(i//4*h/2),round((i%4+1)*w/4),round((i//4+1)*h/2)));a=np.array(crop);labels,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(labels.ravel());keep=counts>=60;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=248,255,a[:,:,3]);crop=Image.fromarray(a);box=crop.getchannel('A').getbbox();crop.crop(box).save(out/f'vn-{name}.png',optimize=True)
print('Prepared six Vietnamese panoramas and eight props')
im=Image.open('/workspace/generated_images/exec-9654329f-d40a-4188-9f27-b5e501614963.png').convert('RGB');w,h=im.size
for i,name in enumerate(['inventory','map','quest','disciple','mount','farm','forge','jewels','market','potion','gold','settings','interact','jump','sound','return']):
 im.crop((round(i%4*w/4),round(i//4*h/4),round((i%4+1)*w/4),round((i//4+1)*h/4))).resize((160,160),Image.Resampling.LANCZOS).save(out/f'ui-{name}.jpg',quality=92)
