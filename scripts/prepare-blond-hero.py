"""Replace the live protagonist with the user's blond anime character design.
Only alpha cleanup, registration, atlas packing and portrait crop; no generated inbetweens.
"""
from pathlib import Path
from PIL import Image
import numpy as np,json,hashlib
from scipy import ndimage
OUT=Path(__file__).resolve().parents[1]/'assets/painted';SRC=Path('/workspace/generated_images')
files={'idle':'exec-b9a8d065-ac93-4e73-a3d7-34c31fc9c006.png','run':'exec-e4c37c62-ff34-46e7-b8f5-05bcc9e97b18.png','actions':'exec-7dbcbb07-80c3-4eba-b441-4945edf7010c.png','mounted':'exec-d97788e2-4ae5-4a42-8d99-e75b65c3523b.png'}
def clean(im):
 a=np.array(im.convert('RGBA'));labels,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(labels.ravel());keep=counts>=45;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=245,255,a[:,:,3]);return Image.fromarray(a)
def crop(key,i,cols,rows):
 im=Image.open(SRC/files[key]).convert('RGBA');w,h=im.size
 return clean(im.crop((round(i%cols*w/cols),round(i//cols*h/rows),round((i%cols+1)*w/cols),round((i//cols+1)*h/rows))))
def box(im):
 yy,xx=np.where(np.array(im)[:,:,3]>=200);return xx.min(),yy.min(),xx.max()+1,yy.max()+1
def register(im,scale,grid=480,pivot=(224,392),anchor=None,hip=None):
 x0,y0,x1,y1=box(im);a=np.array(im)[:,:,3];yy,xx=np.where((a>=200)&(np.indices(a.shape)[0]>=y1-12));root=(float(np.mean(xx)),y1) if anchor is None else anchor
 dest=pivot if hip is None else (pivot[0],pivot[1]-21*4.5)
 if hip is not None:root=hip
 offset=(round(dest[0]-root[0]*scale),round(dest[1]-root[1]*scale));cv=Image.new('RGBA',(grid,grid));cv.alpha_composite(im.resize((round(im.width*scale),round(im.height*scale)),Image.Resampling.LANCZOS),offset);return cv,offset
idle=[crop('idle',i,4,3) for i in range(6)];actions=[crop('actions',i,6,3) for i in range(18)];runs=[crop('run',i,6,4) for i in range(24)]
idleScale=288/np.median([box(im)[3]-box(im)[1] for im in idle]);actionScale=288/np.median([box(im)[3]-box(im)[1] for im in actions[6:12]]);runScale=288/np.median([box(im)[3]-box(im)[1] for im in runs])
hero=Image.new('RGBA',(2880,2880));hand=None
for i in range(36):
 if i<6:im,scale=idle[i],idleScale
 elif i<18:im,scale=runs[i-6],runScale
 else:im,scale=actions[i-18],actionScale
 frame,offset=register(im,scale,anchor=(164,246) if 6<=i<18 else None);frame.save(OUT/f'hero-{i+1:02}.png',optimize=True);hero.alpha_composite(frame,(i%6*480,i//6*480))
 if i==33:hand=[round(offset[0]+246*scale),round(offset[1]+69*scale)]
hero.save(OUT/'hero-atlas.png',optimize=True)
run=Image.new('RGBA',(2880,1920))
for i,im in enumerate(runs):
 frame,_=register(im,runScale,anchor=(164,246));frame.save(OUT/f'run-{i+1:02}.png',optimize=True);run.alpha_composite(frame,(i%6*480,i//6*480))
run.save(OUT/'run-atlas.png',optimize=True)
mounted=Image.new('RGBA',(2048,1536));mountedHand=None
# The source has eight idle drawings and four cast keys. Six cast timeline slots use guard + four action keys + return.
indices=list(range(6))+[7,8,9,10,11,7]
for i,source in enumerate(indices):
 im=crop('mounted',source,4,3);frame,offset=register(im,idleScale,512,(256,440),hip=(181,190));frame.save(OUT/f'riding-{i+1:02}.png',optimize=True);mounted.alpha_composite(frame,(i%4*512,i//4*512))
 if i==9:mountedHand=[round(offset[0]+277*idleScale),round(offset[1]+108*idleScale)]
mounted.save(OUT/'riding-atlas.png',optimize=True)
# New face and reference replace the old hero artwork at all existing URLs.
ref=idle[0];ref.save(OUT/'mage-reference.png',optimize=True);ref.crop((129,3,234,108)).resize((256,256),Image.Resampling.LANCZOS).save(OUT/'portrait.png',optimize=True)
m=json.loads((OUT/'manifest.json').read_text());m['version']=3;m['character']='blond-anime-hero';m['style']='user-referenced anime cel shading';m['hero']['releaseHand']=hand;m['riding']['releaseHand']=mountedHand;m['sources']={k:{'file':v,'sha256':hashlib.sha256((SRC/v).read_bytes()).hexdigest()} for k,v in files.items()};m['run']['source']=files['run'];m['riding']['authoredCastKeys']=4;m['riding']['timelineSourceIndices']=indices
(OUT/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2));geometry={'worldScale':4.5,'hero':{'cell':480,'pivot':[224,392],'releaseHand':hand},'riding':{'pivot':[256,440],'releaseHand':mountedHand}};(OUT/'geometry.js').write_text('export default '+json.dumps(geometry)+';\n');print('New hero: 48 live base drawings + 12 riding timeline slots; hand markers',hand,mountedHand)
