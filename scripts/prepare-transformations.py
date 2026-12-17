"""Alpha cleanup and registration of dragon and two companion forms."""
from PIL import Image
from pathlib import Path
import numpy as np,json,hashlib
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted';src=Path('/workspace/generated_images')
sources={'dragon':'exec-0a328d65-b84d-41a1-86f0-b7989f5c7e3d.png','disciple-female':'exec-3cdf1a53-0545-4c78-b0a9-d1edb483c784.png','disciple-rage':'exec-1930279a-309d-4d46-b1ed-e7fbb0ac27fe.png'};meta={}
def clean(im):
 a=np.array(im);labels,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(labels.ravel());keep=counts>=45;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=245,255,a[:,:,3]);return Image.fromarray(a)
def bounds(im):
 yy,xx=np.where(np.array(im)[:,:,3]>=200);return xx.min(),yy.min(),xx.max()+1,yy.max()+1
for name,file in sources.items():
 im=Image.open(src/file).convert('RGBA');w,h=im.size;frames=[clean(im.crop((round(i%4*w/4),round(i//4*h/3),round((i%4+1)*w/4),round((i//4+1)*h/3)))) for i in range(12)]
 dragon=name=='dragon';cell=768 if dragon else 480;pivot=[384,700] if dragon else [224,392];scale=(520/np.median([bounds(f)[2]-bounds(f)[0] for f in frames[:4]])) if dragon else (288/np.median([bounds(f)[3]-bounds(f)[1] for f in frames[:4]]));atlas=Image.new('RGBA',(cell*4,cell*3));mouth=None
 for i,f in enumerate(frames):
  box=bounds(f);a=np.array(f)[:,:,3];yy,xx=np.where((a>=200)&(np.indices(a.shape)[0]>=box[3]-12));root=float(np.mean(xx));offset=(round(pivot[0]-root*scale),round(pivot[1]-box[3]*scale));cv=Image.new('RGBA',(cell,cell));cv.alpha_composite(f.resize((round(f.width*scale),round(f.height*scale)),Image.Resampling.LANCZOS),offset);cv.save(out/f'{name}-{i+1:02}.png',optimize=True);atlas.alpha_composite(cv,(i%4*cell,i//4*cell))
  if dragon and i==10:mouth=[round(offset[0]+335*scale),round(offset[1]+109*scale)]
 atlas.save(out/f'{name}-atlas.png',optimize=True);meta[name]={'cell':cell,'columns':4,'count':12,'pivot':pivot,'worldScale':4.5,'source':file,'sha256':hashlib.sha256((src/file).read_bytes()).hexdigest()}
 if mouth:meta[name]['mouth']=mouth
(out/'transform-geometry.json').write_text(json.dumps(meta,indent=2));(out/'transform-geometry.js').write_text('export default '+json.dumps(meta)+';\n');print('Prepared dragon, feminine disciple and male Ifrit rage, 12 authored frames each')
