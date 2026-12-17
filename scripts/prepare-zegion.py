from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted';im=Image.open('/workspace/generated_images/exec-7a8d49a5-c4d6-4d8b-8484-9f4968964cc1.png').convert('RGBA');w,h=im.size;frames=[]
for i in range(16):
 crop=im.crop((round(i%4*w/4),round(i//4*h/4),round((i%4+1)*w/4),round((i//4+1)*h/4)));a=np.array(crop);labels,n=ndimage.label(a[:,:,3]>=200);counts=np.bincount(labels.ravel());keep=counts>=40;keep[0]=False;mask=ndimage.binary_dilation(keep[labels],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);a[:,:,3]=np.where(a[:,:,3]>=245,255,a[:,:,3]);frames.append(Image.fromarray(a))
heights=[]
for f in frames[:4]:
 yy,xx=np.where(np.array(f)[:,:,3]>=200);heights.append(yy.max()+1-yy.min())
scale=288/np.median(heights);atlas=Image.new('RGBA',(1920,1920))
for i,f in enumerate(frames):
 a=np.array(f)[:,:,3];yy,xx=np.where(a>=200);floor=yy.max()+1;feet=np.where((a>=200)&(np.indices(a.shape)[0]>=floor-12))[1].mean();offset=(round(224-feet*scale),round(392-floor*scale));cv=Image.new('RGBA',(480,480));cv.alpha_composite(f.resize((round(f.width*scale),round(f.height*scale)),Image.Resampling.LANCZOS),offset);cv.save(out/f'zegion-{i+1:02}.png',optimize=True);atlas.alpha_composite(cv,(i%4*480,i//4*480))
atlas.save(out/'zegion-atlas.png',optimize=True)
p=out/'transform-geometry.json';m=json.loads(p.read_text());m['zegion']={'cell':480,'columns':4,'count':16,'pivot':[224,392],'worldScale':4.5,'source':'exec-7a8d49a5-c4d6-4d8b-8484-9f4968964cc1.png'};p.write_text(json.dumps(m,indent=2));(out/'transform-geometry.js').write_text('export default '+json.dumps(m)+';\n');print('Prepared16 Zegion frames')
