"""Independent, foot-registered form/action images. Never pack human + monster together."""
from PIL import Image
from pathlib import Path
import numpy as np,json
from scipy import ndimage
out=Path(__file__).resolve().parents[1]/'assets/painted'
def clean(f):
 a=np.array(f.convert('RGBA'));lab,n=ndimage.label(a[:,:,3]>=180);counts=np.bincount(lab.ravel());keep=counts>=30;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);return Image.fromarray(a)
def register(f,size,pivot,height,body_fraction=1):
 f=clean(f);a=np.array(f);mask=a[:,:,3]>=180;mask[:,round(f.width*body_fraction):]=False;ys,xs=np.where(mask);top,bottom=ys.min(),ys.max();scale=height/(bottom-top+1);feet=(ys>=bottom-8);footx=float(xs[feet].mean());cv=Image.new('RGBA',size);f=f.resize((round(f.width*scale),round(f.height*scale)),Image.Resampling.LANCZOS);cv.alpha_composite(f,(round(pivot[0]-footx*scale),round(pivot[1]-bottom*scale)));return cv
specs=[('vex','5554cb94-9fe0-43db-b198-391173b9ec36',4,3,(640,512),(300,470),400,1),('super-vex-move','6af487e5-2304-4aaf-b826-dee3146ec86f',4,2,(768,768),(400,700),500,1),('super-vex-attack','3c31b84c-186b-4b56-ac6f-df25f3f58e59',2,2,(1920,768),(400,700),500,.42)]
meta={}
for name,source,cols,rows,size,pivot,height,fraction in specs:
 im=Image.open('/workspace/generated_images/exec-'+source+'.png');sheet=Image.new('RGBA',(cols*size[0],rows*size[1]));meta[name]={'columns':cols,'count':cols*rows,'cell':size,'pivot':pivot,'worldScale':5}
 for i in range(cols*rows):
  f=im.crop((round(i%cols*im.width/cols),round(i//cols*im.height/rows),round((i%cols+1)*im.width/cols),round((i//cols+1)*im.height/rows)));frame=register(f,size,pivot,height,fraction);frame.save(out/f'{name}-{i+1:02}.png',optimize=True);sheet.alpha_composite(frame,(i%cols*size[0],i//cols*size[1]))
 sheet.save(out/(name+'-atlas.png'),optimize=True)
 if name in ['vex','super-vex-move']:
  portrait=sheet.crop((0,0,*size));portrait=portrait.crop(portrait.getchannel('A').getbbox());portrait.thumbnail((128,160),Image.Resampling.LANCZOS);cv=Image.new('RGBA',(144,176));cv.alpha_composite(portrait,((144-portrait.width)//2,176-portrait.height));cv.save(out/('vex-portrait.png' if name=='vex' else 'super-vex-portrait.png'),optimize=True)
(out/'vex-geometry.json').write_text(json.dumps(meta,indent=2));(out/'vex-geometry.js').write_text('export default '+json.dumps(meta)+';\n')
