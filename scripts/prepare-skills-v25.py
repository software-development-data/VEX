"""Technical asset extraction and registration for riding and skill art."""
from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted';src=Path('/workspace/generated_images')
def clean(im,threshold=200):
 a=np.array(im.convert('RGBA'));labels,n=ndimage.label(a[:,:,3]>=threshold);counts=np.bincount(labels.ravel());keep=counts>=35;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=245,255,a[:,:,3]);return Image.fromarray(a)
def cell(im,i,cols,rows):
 w,h=im.size;return im.crop((round(i%cols*w/cols),round(i//cols*h/rows),round((i%cols+1)*w/cols),round((i//cols+1)*h/rows)))
riding=Image.open(src/'exec-995b8239-985e-46e7-9877-01dbbb1ace56.png').convert('RGBA');atlas=Image.new('RGBA',(2048,1536));scale=.857;indices=list(range(6))+[7,8,9,10,11,7];hand=None
for i,j in enumerate(indices):
 im=clean(cell(riding,j,4,3));offset=(round(256-181*scale),round(440-21*4.5-190*scale));cv=Image.new('RGBA',(512,512));cv.alpha_composite(im.resize((round(im.width*scale),round(im.height*scale)),Image.Resampling.LANCZOS),offset);cv.save(out/f'riding-{i+1:02}.png',optimize=True);atlas.alpha_composite(cv,(i%4*512,i//4*512))
 if i==9:hand=[round(offset[0]+279*scale),round(offset[1]+104*scale)]
atlas.save(out/'riding-atlas.png',optimize=True)
m=json.loads((out/'manifest.json').read_text());m['riding']['releaseHand']=hand;m['riding']['source']='exec-995b8239-985e-46e7-9877-01dbbb1ace56.png';(out/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2));geometry=json.loads((out/'geometry.js').read_text()[15:-2]);geometry['riding']['releaseHand']=hand
icons=Image.open(src/'exec-5c776388-c836-4ee3-9e6e-1806f67a91a5.png').convert('RGB');icons.save(out/'skill-icons.jpg',quality=94)
names=['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']
for i,name in enumerate(names):cell(icons,i,3,3).resize((256,256),Image.Resampling.LANCZOS).save(out/f'skill-{name}.png',optimize=True)
vfx=Image.open(src/'exec-6a5ec28a-3eb0-4242-a895-86d09757339e.png').convert('RGBA')
for i,name in enumerate(names):
 im=clean(cell(vfx,i,3,3),100);a=np.array(im);a[:,:,3]=np.where(a[:,:,3]<40,0,a[:,:,3]);Image.fromarray(a).resize((256,256),Image.Resampling.LANCZOS).save(out/f'vfx-{name}.png',optimize=True)
actions=Image.open(src/'exec-1c7e0aa2-6c4b-486f-bc7f-a7104e1e9487.png').convert('RGBA');atlas=Image.new('RGBA',(2880,1440));skillHands={}
neutral=[clean(cell(actions,i*6,6,3)) for i in range(3)]
heights=[]
for im in neutral:
 yy,xx=np.where(np.array(im)[:,:,3]>=200);heights.append(yy.max()+1-yy.min())
castScale=288/np.median(heights)
for row,name in enumerate(['fireball','icelance','lightning']):
 for j in range(6):
  im=clean(cell(actions,row*6+j,6,3));a=np.array(im)[:,:,3];yy,xx=np.where(a>=200);floor=yy.max()+1;feet=np.where((a>=200)&(np.indices(a.shape)[0]>=floor-12))[1].mean();scale=castScale;offset=(round(224-feet*scale),round(392-floor*scale));cv=Image.new('RGBA',(480,480));cv.alpha_composite(im.resize((round(im.width*scale),round(im.height*scale)),Image.Resampling.LANCZOS),offset);cv.save(out/f'cast-{name}-{j+1:02}.png',optimize=True);atlas.alpha_composite(cv,(j*480,row*480))
  if j==3:skillHands[name]=[round(offset[0]+250*scale),round(offset[1]+60*scale)]
atlas.save(out/'cast-atlas.png',optimize=True);geometry['cast']={'cell':480,'columns':6,'pivot':[224,392],'releaseHands':skillHands};(out/'geometry.js').write_text('export default '+json.dumps(geometry)+';\n');m['cast']=geometry['cast'];(out/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2));print('Prepared corrected riding, 9 skill icons, 9 VFX and 18 casting poses')
