"""Register new original race art without changing anatomy or painting inbetweens."""
from pathlib import Path
from PIL import Image
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted';src=Path('/workspace/generated_images')
SOURCES={'slime':('872753d6-6f64-4200-ba8a-337cab50e49d','723b12fe-3d68-4e54-984e-fc3daff6d0a6'),'demon':('2f0e52ad-0b5f-4b78-925f-4eaf5bb88b98','f1d062f2-eec6-4f82-a312-6b6df2671743')}
def cell(im,i,rows):
 f=im.crop((round(i%4*im.width/4),round(i//4*im.height/rows),round((i%4+1)*im.width/4),round((i//4+1)*im.height/rows))).convert('RGBA');a=np.array(f);lab,n=ndimage.label(a[:,:,3]>=210);counts=np.bincount(lab.ravel());keep=counts>=18;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);return Image.fromarray(a)
def bounds(im):
 a=np.array(im)[:,:,3]>=210;y,x=np.where(a);return np.array([x.min(),y.min(),x.max()+1,y.max()+1],float)
def feet(im):
 a=np.array(im)[:,:,3]>=210;y,x=np.where(a);b=y.max();return float(np.median(x[y>=b-5])),float(b+1)
def pack(frames,name,target,worldScale=None,mounted=False):
 bs=[bounds(f)for f in frames];baseH=float(np.median([b[3]-b[1]for b in bs[:4]]));scale=target/baseH;roots=[]
 for f,b in zip(frames,bs):
  root=(f.width*.52,f.height*.55)if mounted else feet(f);roots.append(root)
 scale=min(scale,min(160/max(root[0]-b[0],b[2]-root[0])for root,b in zip(roots,bs)))
 worldScale=worldScale or scale*baseH/64;sheet=Image.new('RGBA',(1536,((len(frames)+3)//4)*384));hand=None
 for i,(f,b,root)in enumerate(zip(frames,bs,roots)):
  destY=352-21*worldScale if mounted else 352;offset=(round(192-root[0]*scale),round(destY-root[1]*scale));cv=Image.new('RGBA',(384,384));cv.alpha_composite(f.resize((round(f.width*scale),round(f.height*scale)),Image.Resampling.LANCZOS),offset);sheet.alpha_composite(cv,(i%4*384,i//4*384))
  if i==(6 if mounted or len(frames)==8 else 18):hand=[round(offset[0]+(b[2]-2)*scale),round(offset[1]+(b[1]+(b[3]-b[1])*.24)*scale)]
 sheet.save(out/(name+'-atlas.png'),optimize=True);return{'cell':384,'columns':4,'count':len(frames),'pivot':[192,352],'worldScale':worldScale,'releaseHand':hand},sheet
meta={}
for race,(normal,extra)in SOURCES.items():
 im=Image.open(src/('exec-'+normal+'.png'));frames=[cell(im,i,6)for i in range(24)];g,sheet=pack(frames,'hero-'+race,240);meta[race]={'human':g}
 im=Image.open(src/('exec-'+extra+'.png'));riders=[cell(im,i,4)for i in range(8)];rg,_=pack(riders,'hero-'+race+'-riding',160,g['worldScale'],True);meta[race]['riding']=rg
 forms=[cell(im,i+8,4)for i in range(8)];fg,formSheet=pack(forms,'hero-'+race+'-form',150 if race=='slime'else 280,g['worldScale']);meta[race]['form']=fg;icon=formSheet.crop((0,0,384,384));icon=icon.crop(icon.getchannel('A').getbbox());icon.thumbnail((160,160),Image.Resampling.LANCZOS);tile=Image.new('RGBA',(192,192));tile.alpha_composite(icon,((192-icon.width)//2,(192-icon.height)//2));tile.save(out/('hero-'+race+'-awaken-icon.png'),optimize=True)
 # Face portrait uses the same authored idle, not a different identity.
 f=frames[0];b=bounds(f).astype(int);face=f.crop((round(f.width*.41),b[1],round(f.width*.73),b[1]+round((b[3]-b[1])*.34)));face=face.crop(face.getchannel('A').getbbox());face.thumbnail((144,144),Image.Resampling.LANCZOS);cv=Image.new('RGBA',(160,160));cv.alpha_composite(face,((160-face.width)//2,(160-face.height)//2));cv.save(out/('hero-'+race+'-portrait.png'),optimize=True)
(out/'hero-races-geometry.js').write_text('export default '+json.dumps(meta)+';\n');(out/'hero-races-geometry.json').write_text(json.dumps(meta,indent=2))
print('Prepared2 races:48 human frames,16 astride rider frames,16 awakening frames; forms use separate files')
