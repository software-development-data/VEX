from PIL import Image
import numpy as np
from scipy import ndimage
from pathlib import Path
OUT=Path(__file__).resolve().parents[1]/'assets/painted'
objects=Image.open('/workspace/generated_images/exec-08e344fa-cb88-4c01-9c69-3a2230999112.png').convert('RGBA')
w,h=objects.size
for i,name in enumerate(['tree-green','tree-pink','village-house','rock-platform']):
 im=objects.crop((round(i%2*w/2),round(i//2*h/2),round((i%2+1)*w/2),round((i//2+1)*h/2)));a=np.array(im);labels,n=ndimage.label(a[:,:,3]>=200);sizes=np.bincount(labels.ravel());keep=sizes>=75;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=248,255,a[:,:,3]);im=Image.fromarray(a);box=im.getchannel('A').getbbox();im=im.crop(box);im.save(OUT/(name+'.png'),optimize=True)
Image.open('/workspace/generated_images/exec-49ae4f77-5679-433a-9b5d-63c0ff84b6eb.png').convert('RGB').save(OUT/'village-background.jpg',quality=91,optimize=True)
icons=Image.open('/workspace/generated_images/exec-0dc1bac1-0e5d-405a-9bb5-66aee9263306.png').convert('RGB');icons.save(OUT/'skill-icons.jpg',quality=94,optimize=True);w,h=icons.size
for i,name in enumerate(['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']):
 im=icons.crop((round(i%3*w/3),round(i//3*h/3),round((i%3+1)*w/3),round((i//3+1)*h/3)));im.resize((256,256),Image.Resampling.LANCZOS).save(OUT/('skill-'+name+'.png'),optimize=True)
print('Prepared background, four environment objects and nine skill icons.')
