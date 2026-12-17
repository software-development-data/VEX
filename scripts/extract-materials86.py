"""Split authored V86 source sheets into registered, padded runtime icons."""
from pathlib import Path
from PIL import Image
from scipy import ndimage
import numpy as np,json
root=Path(__file__).resolve().parents[1]
dest=root/'assets/painted'
atlas=Path('/workspace/generated_images/exec-aed7833c-681a-46b0-8488-bc583fbd40a4.png')
last=Path('/workspace/generated_images/exec-7b524b49-6a0b-4d48-b79b-398f60f68055.png')
names=[*[f'material86-stone-{i}' for i in range(1,9)],'material86-herb-huyet_nguyet','material86-herb-nam_tim','material86-herb-hoa_bang','material86-seed-huyet_nguyet','material86-seed-nam_tim','material86-seed-hoa_bang','ui86-inventory','ui86-chest']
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
im=Image.open(last).convert('RGBA');register(im,'material86-stone-9',last,[0,0,*im.size])
(dest/'materials86-geometry.js').write_text('export default '+json.dumps(records)+';\n')
(root/'docs/art/v86-material-sources.json').write_text(json.dumps({'registration':'Largest connected opaque body with 10px source padding; proportional fit to 216px; centered on 256px transparent canvas. No repainting or silhouette stretching.','assets':records},indent=2))
print('Registered',len(records),'icons')
