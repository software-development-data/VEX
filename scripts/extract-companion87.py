"""Split authored V87 source sheets into registered, padded runtime icons."""
from pathlib import Path
from PIL import Image
from scipy import ndimage
import numpy as np,json
root=Path(__file__).resolve().parents[1]
dest=root/'assets/painted'
atlas=Path('/workspace/generated_images/exec-3457177c-bb4e-4819-a584-5962ef47769f.png')
names=['party87-basic','party87-fireball','party87-icelance','party87-lightning','party87-mist','party87-clones','party87-transform-ifrit','party87-transform-zegion','party87-transform-lam_diem','party87-transform-hai_lam','party87-xp','ui87-boss','ticket87-recruit','ticket87-exchange','ticket87-skill','ticket87-exchangeSkill']
records={}
def register(tile,name,source,rect):
 a=np.array(tile.getchannel('A'));lab,n=ndimage.label(a>=180);counts=np.bincount(lab.ravel());counts[0]=0;ys,xs=np.where(lab==counts.argmax())
 box=[max(0,int(xs.min())-10),max(0,int(ys.min())-10),min(tile.width,int(xs.max())+11),min(tile.height,int(ys.max())+11)]
 crop=tile.crop(box);scale=216/max(crop.size);size=tuple(round(v*scale) for v in crop.size);crop=crop.resize(size,Image.Resampling.LANCZOS)
 out=Image.new('RGBA',(256,256));out.alpha_composite(crop,((256-size[0])//2,(256-size[1])//2));out.save(dest/(name+'.png'))
 records[name]={'source':str(source),'cell':rect,'bodyCrop':box,'runtime':[256,256],'contentSize':list(size),'paddingMin':20}
im=Image.open(atlas).convert('RGBA')
for i,name in enumerate(names):
 x,y=i%4,i//4;rect=[round(x*im.width/4),round(y*im.height/4),round((x+1)*im.width/4),round((y+1)*im.height/4)];register(im.crop(rect),name,atlas,rect)
(dest/'companion87-geometry.js').write_text('export default '+json.dumps(records)+';\n')
(root/'docs/art/v87-companion-sources.json').write_text(json.dumps({'registration':'Largest connected opaque body with 10px source padding; proportional fit to 216px; centered on 256px transparent canvas. No repainting or silhouette stretching.','assets':records},indent=2))
print('Registered',len(records),'icons')
