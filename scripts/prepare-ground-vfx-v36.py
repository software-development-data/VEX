"""Pack authored VFX with generous gutters; share exact terrain bounds with collision."""
from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted';src=Path('/workspace/generated_images')
def clean(im,threshold=80):
 a=np.array(im.convert('RGBA'));mask=a[:,:,3]>=threshold;labels,n=ndimage.label(mask);counts=np.bincount(labels.ravel());keep=counts>=8;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);return Image.fromarray(a)
# Preserve the previously approved VFX byte-for-byte within a larger transparent canvas.
# Geometry offsets compensate at render time, keeping origins and visible size unchanged.
import subprocess,io
vfxGeometry={}
for name in ['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']:
 data=subprocess.check_output(['git','show','55b3592:assets/painted/vfx-'+name+'.png'],cwd=out.parents[1]);f=Image.open(io.BytesIO(data)).convert('RGBA');cv=Image.new('RGBA',(f.width+128,f.height+128));cv.paste(f,(64,64));cv.save(out/f'vfx-{name}.png',optimize=True);vfxGeometry[name]=[64,64,64+f.width,64+f.height]
(out/'vfx-geometry.js').write_text('export default '+json.dumps(vfxGeometry)+';\n')
meta={}
def terrain(name,im,fraction):
 f=clean(im,180);f=f.crop(f.getchannel('A').getbbox());cv=Image.new('RGBA',(f.width+32,f.height+32));cv.alpha_composite(f,(16,16));cv.save(out/f'platform-{name}.png',optimize=True);meta[name]={'width':f.width,'height':f.height,'padding':16,'surface':fraction}
im=Image.open(src/'exec-a25639de-1a2d-491d-ab13-53eddcd0bfef.png')
for i,(name,frac) in enumerate([('cave',.65),('wood',.385),('karst',.58),('citadel',.46),('volcano',.34),('roof',.55),('dock',.51),('coast',.54)]):terrain(name,im.crop((round(i%4*im.width/4),round(i//4*im.height/2),round((i%4+1)*im.width/4),round((i//4+1)*im.height/2))),frac)
terrain('stone',Image.open(src/'exec-84543316-4c81-4034-a65b-a7481ff1e549.png'),.12)
f=clean(Image.open(src/'exec-8d1854e4-fe28-4377-be38-46b913f3d5b1.png'),180);f=f.crop(f.getchannel('A').getbbox());a=np.array(f);cv=Image.new('RGBA',(f.width+32,f.height+32));cv.alpha_composite(f,(16,16));cv.save(out/'landmark-dragon-bridge.png',optimize=True)
profile=[]
for i in range(180):
 x0=round(i*f.width/180);x1=round((i+1)*f.width/180);b=a[:,x0:x1];gold=(b[:,:,3]>200)&(b[:,:,0]>100)&(b[:,:,1]>60)&(b[:,:,2]<180);tops=[]
 for col in range(gold.shape[1]):
  ys=np.where(gold[:,col])[0]
  if len(ys):tops.append(int(ys.min()))
 profile.append(float(np.median(tops)) if tops else f.height*.62)
meta['bridge']={'width':f.width,'height':f.height,'padding':16,'surface':.62,'profile':profile,'worldX':1080,'worldWidth':720}
(out/'terrain-geometry.js').write_text('export default '+json.dumps(meta)+';\n');(out/'terrain-geometry.json').write_text(json.dumps(meta,indent=2))
print('Packed 9 complete VFX, 9 grounded terrain assets and 180 Dragon Bridge landing segments')
