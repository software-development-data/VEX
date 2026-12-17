"""Technical sprite extraction: alpha-edge cleanup, crop, registration, atlas packing.
Original generated artwork is left intact in /workspace/generated_images.
No anatomy, colors or painted material is altered by this build step.
"""
from PIL import Image
import numpy as np
from scipy import ndimage
from pathlib import Path
import json, hashlib
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'assets/painted';OUT.mkdir(parents=True,exist_ok=True)
SOURCES={
 'a':'exec-b791e77e-e294-4887-ab04-c4be5a2fb677.png',
 'b':'exec-aae23de9-1b66-48a8-8631-39e1d19942e1.png',
 'c':'exec-638aed1f-bcb9-4c6a-873f-369f8d2b6fff.png',
 'mounted':'exec-dce18588-aff4-4163-98a1-4dbe3af8adeb.png',
 'animals':'exec-0a82c416-dd9b-4736-8f10-fbe5bc781e2e.png',
 'portrait':'exec-2bbb838e-4e56-4385-ac8c-53f0d671dcc5.png'}
raw={k:Image.open('/workspace/generated_images/'+v).convert('RGBA') for k,v in SOURCES.items()}
def clean(im):
 a=np.array(im);labels,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(labels.ravel());keep=counts>=60;keep[0]=False
 mask=ndimage.binary_dilation(keep[labels],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=248,255,a[:,:,3]);return Image.fromarray(a)
def cell(im,index,cols=4,rows=3):
 w,h=im.size;return clean(im.crop((round(index%cols*w/cols),round(index//cols*h/rows),round((index%cols+1)*w/cols),round((index//cols+1)*h/rows))))
def subject(im):
 alpha=np.array(im.getchannel('A'));mask=alpha>=200;ys,xs=np.where(mask);return (int(xs.min()),int(ys.min()),int(xs.max()+1),int(ys.max()+1))
def normalized(im,factor,grid=480,pivot=(224,392),hip=None):
 bbox=subject(im);arr=np.array(im.getchannel('A'));ys,xs=np.where((arr>=200)&(np.indices(arr.shape)[0]>=bbox[3]-max(6,int((bbox[3]-bbox[1])*.07))))
 feet=float(np.mean(xs)) if len(xs) else (bbox[0]+bbox[2])/2;floor=bbox[3]
 left=pivot[0]-feet*factor;top=pivot[1]-floor*factor
 if hip:
  left=pivot[0]-hip[0]*factor;top=pivot[1]-21*4.5-hip[1]*factor
 resized=im.resize((round(im.width*factor),round(im.height*factor)),Image.Resampling.LANCZOS);canvas=Image.new('RGBA',(grid,grid));canvas.alpha_composite(resized,(round(left),round(top)));return canvas
base=[cell(raw['a'],i) for i in range(12)]+[cell(raw['b'],i) for i in range(12)]+[cell(raw['c'],i) for i in range(12)]
median=np.median([subject(im)[3]-subject(im)[1] for im in base[:6]]);factor=288/median
hero=Image.new('RGBA',(480*6,480*6));frames=[]
for i,im in enumerate(base):
 frame=normalized(im,factor);file=f'hero-{i+1:02}.png';frame.save(OUT/file,optimize=True);hero.alpha_composite(frame,(i%6*480,i//6*480));frames.append(file)
hero.save(OUT/'hero-atlas.png',optimize=True)
mounted=Image.new('RGBA',(512*4,512*3))
for i in range(12):
 im=cell(raw['mounted'],i);# The generated saddle contact is at the center of the pelvis in each cell.
 frame=normalized(im,factor,512,(256,440),hip=(186,179));frame.save(OUT/f'riding-{i+1:02}.png',optimize=True);mounted.alpha_composite(frame,(i%4*512,i//4*512))
mounted.save(OUT/'riding-atlas.png',optimize=True)
# The airborne frog extends outside its nominal cell; use its full authored bounds.
boxes=[(2,20,422,414),(439,78,878,416),(886,78,1324,416),(1325,135,1774,417),(35,546,412,850),(461,586,829,850),(812,478,1342,850),(1375,609,1774,850)]
animals=Image.new('RGBA',(384*4,384*2))
for i,box in enumerate(boxes):
 im=clean(raw['animals'].crop(box));frame=normalized(im,.40 if i<4 else .36,384,(192,360));file=('wolf' if i<4 else 'frog')+f'-{i%4+1:02}.png';frame.save(OUT/file,optimize=True);animals.alpha_composite(frame,(i%4*384,i//4*384))
animals.save(OUT/'creatures-atlas.png',optimize=True)
clean(raw['portrait']).save(OUT/'mage-reference.png',optimize=True)
clean(raw['portrait'].crop((350,0,750,400))).resize((256,256),Image.Resampling.LANCZOS).save(OUT/'portrait.png',optimize=True)
manifest={'version':1,'style':'original hand-painted semi-realistic fantasy','worldScale':4.5,'hero':{'cell':480,'columns':6,'count':36,'pivot':[224,392],'releaseHand':[306,164],'frames':frames},'riding':{'cell':512,'columns':4,'count':12,'pivot':[256,440],'hipWorld':[0,-21],'releaseHand':[319,271]},'creatures':{'cell':384,'columns':4,'count':8,'pivot':[192,360]},'sources':{k:{'file':v,'sha256':hashlib.sha256(Path('/workspace/generated_images/'+v).read_bytes()).hexdigest()} for k,v in SOURCES.items()}}
(OUT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print('Prepared 36 hero frames, 12 riding frames, 4 wolf and 4 frog frames, 3 atlases and portrait.')

geometry={"worldScale":4.5,"hero":{"cell":480,"pivot":[224,392],"releaseHand":[306,164]},"riding":{"pivot":[256,440],"releaseHand":[319,271]}}
(OUT/"geometry.js").write_text("export default "+json.dumps(geometry)+";\n")

# Denser independent 24-frame running cycle, registered to the same foot grid.
runSource=Image.open('/workspace/generated_images/exec-f8ab67d6-e964-4b19-8b14-a453d515cc23.png').convert('RGBA')
runCells=[cell(runSource,i,6,4) for i in range(24)]
runFactor=288/np.median([subject(im)[3]-subject(im)[1] for im in runCells])
runAtlas=Image.new('RGBA',(480*6,480*4))
for i,im in enumerate(runCells):
 frame=normalized(im,runFactor);frame.save(OUT/f'run-{i+1:02}.png',optimize=True);runAtlas.alpha_composite(frame,(i%6*480,i//6*480))
runAtlas.save(OUT/'run-atlas.png',optimize=True)
manifest['run']={'count':24,'cell':480,'columns':6,'pivot':[224,392],'strideWorld':48,'source':'exec-f8ab67d6-e964-4b19-8b14-a453d515cc23.png'}
(OUT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print('Prepared denser 24-frame run cycle.')
