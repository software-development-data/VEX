from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted';src=Path('/workspace/generated_images');meta=json.loads((out/'transform-geometry.json').read_text())
def crop(im,i,c,r):
 w,h=im.size;return im.crop((round(i%c*w/c),round(i//c*h/r),round((i%c+1)*w/c),round((i//c+1)*h/r)))
def clean(im):
 a=np.array(im.convert('RGBA'));lab,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(lab.ravel());keep=counts>=40;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=245,255,a[:,:,3]);return Image.fromarray(a)
for name,file in [('ifrit-dragon','exec-31dc5a2d-c5e3-466e-ac1a-ba8076ca86ff.png'),('zegion-beetle','exec-f1f25e56-8297-43d5-b5a5-beff1251d763.png')]:
 raw=Image.open(src/file).convert('RGBA');frames=[clean(crop(raw,i,4,3)) for i in range(12)];scale=1.25 if name=='ifrit-dragon' else 1.1;cell=640;pivot=[320,590];atlas=Image.new('RGBA',(2560,1920))
 for i,f in enumerate(frames):
  a=np.array(f)[:,:,3];yy,xx=np.where(a>=200);floor=yy.max()+1;feet=np.where((a>=200)&(np.indices(a.shape)[0]>=floor-12))[1].mean();offset=(round(pivot[0]-feet*scale),round(pivot[1]-floor*scale));cv=Image.new('RGBA',(cell,cell));cv.alpha_composite(f.resize((round(f.width*scale),round(f.height*scale)),Image.Resampling.LANCZOS),offset);cv.save(out/f'{name}-{i+1:02}.png',optimize=True);atlas.alpha_composite(cv,(i%4*cell,i//4*cell))
 atlas.save(out/f'{name}-atlas.png',optimize=True);meta[name]={'cell':cell,'columns':4,'count':12,'pivot':pivot,'worldScale':4.5,'source':file}
(out/'transform-geometry.json').write_text(json.dumps(meta,indent=2));(out/'transform-geometry.js').write_text('export default '+json.dumps(meta)+';\n')
raw=Image.open(src/'exec-ddc8c388-ad39-4896-bdb3-dea994a49f33.png').convert('RGB');names=['gold','diamond','basic','ifrit-transform','zegion-transform','fireball','lightning','mist','zegion-clones','icelance','meteor','blackhole','dash','potion','companion-xp','slot']
for i,name in enumerate(names):crop(raw,i,4,4).resize((192,192),Image.Resampling.LANCZOS).save(out/f'party-{name}.jpg',quality=94)
# Shared UI art maps to the same illustration palette for all three skill sets.
for name in ['basic','fireball','lightning','icelance','meteor','blackhole','dash']:
 Image.open(out/f'party-{name}.jpg').save(out/f'skill-{name}.png',optimize=True)
print('Prepared24 transformation drawings and16 unified party UI assets')
canvas=Image.new('RGB',(768,768))
for i,name in enumerate(['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']):
 canvas.paste(Image.open(out/f'skill-{name}.png').convert('RGB').resize((256,256)),(i%3*256,i//3*256))
canvas.save(out/'skill-icons.jpg',quality=94)
raw=Image.open(src/'exec-1acffd90-45b7-4cfc-806a-bcde225761da.png').convert('RGBA')
for i,name in enumerate(['coin','gold','diamond','hp','mp','xp']):
 clean(crop(raw,i,3,2)).resize((160,160),Image.Resampling.LANCZOS).save(out/f'loot-{name}.png',optimize=True)
