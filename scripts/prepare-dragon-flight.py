from pathlib import Path
from PIL import Image
import json,numpy as np,shutil
from scipy import ndimage
root=Path(__file__).resolve().parents[1];folder=root/'assets/painted/dragon-flight';dest=folder/'runtime';dest.mkdir(exist_ok=True)
for pose,src in json.loads((root/'docs/art/v41-dragon-flight-sources.json').read_text()).items():shutil.copyfile(src,folder/(pose+'.png'))
meta={'cell':[640,448],'pivot':[288,400],'worldScale':4.5}
for pose in ['takeoff','flight','descend','cast-prepare','cast-release','cast-recover']:
 im=Image.open(folder/(pose+'.png')).convert('RGBA');a=np.array(im);lab,n=ndimage.label(a[:,:,3]>=180);counts=np.bincount(lab.ravel());keep=counts>=18;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);im=Image.fromarray(a);im=im.crop(im.getchannel('A').getbbox());a=np.array(im);yy,xx=np.where(a[:,:,3]>=180);low=xx[yy>=im.height*.70];foot=float((low.min()+low.max())/2);scale=(280 if pose=='descend' else 225)/im.height;scale=min(scale,240/max(1,foot),304/max(1,im.width-foot));size=(round(im.width*scale),round(im.height*scale));out=Image.new('RGBA',(640,448));out.alpha_composite(im.resize(size,Image.Resampling.LANCZOS),(round(288-foot*scale),400-size[1]));b=out.getchannel('A').getbbox();assert min(b[0],b[1],640-b[2],448-b[3])>=46,(pose,b);out.save(dest/(pose+'.png'),optimize=True)
 if pose=='cast-release':
  a=np.array(out);yy,xx=np.where(a[:,:,3]>=180);near=xx>=xx.max()-8;meta['releaseHand']=[float(np.median(xx[near])),float(np.median(yy[near]))]
(root/'assets/painted/dragon-flight-geometry.js').write_text('export default '+json.dumps(meta)+';\n')
print('PASS6 Dragon flight frames, common foot pivot, >=46px margins',meta['releaseHand'])
