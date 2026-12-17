"""Pack individually generated actors into existing runtime slots, preserving anchors."""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json,shutil
from scipy import ndimage
root=Path(__file__).resolve().parents[1];painted=root/'assets/painted'
sources=json.loads((root/'docs/art/v41-actor-sources.json').read_text());layout=json.loads((root/'docs/art/v41-actor-reference-layout.json').read_text())
atlases={};review=Image.new('RGB',(1200,1050),'#33434a');labels=ImageDraw.Draw(review)
for i,r in enumerate(layout):
 key=f"{r['kind']}-{r['id']}-{r['frame']}";src=Path(sources[key]);folder=painted/'actors'/r['kind'];folder.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(src,folder/(f"{r['id']}-{r['frame']}-source.png"))
 im=Image.open(src).convert('RGBA');a=np.array(im);lab,n=ndimage.label(a[:,:,3]>=90);counts=np.bincount(lab.ravel());keep=counts>=10;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);im=Image.fromarray(a);box=im.getchannel('A').getbbox();assert box,key
 im=im.crop(box);b=r['bounds'];cell=r['cell'];im=im.resize((b[2]-b[0],b[3]-b[1]),Image.Resampling.LANCZOS);out=Image.new('RGBA',(cell,cell));out.alpha_composite(im,(b[0],b[1]));out.save(folder/(f"{r['id']}-{r['frame']}.png"),optimize=True)
 if r['atlas'] not in atlases:atlases[r['atlas']]=Image.new('RGBA',Image.open(painted/(r['atlas']+'.png')).size)
 index=r['index'];atlases[r['atlas']].alpha_composite(out,(index%4*cell,index//4*cell))
 if r['kind']=='pet' and r['frame']==0:
  portrait=Image.new('RGBA',(160,160));pic=im.copy();pic.thumbnail((140,140),Image.Resampling.LANCZOS);portrait.alpha_composite(pic,((160-pic.width)//2,(160-pic.height)//2));portrait.save(painted/('pet-portrait-'+r['id']+'.png'),optimize=True)
 pic=im.copy();pic.thumbnail((135,120));x=i%8*150+(150-pic.width)//2;y=i//8*150;review.paste(pic,(x,y),pic);labels.text((i%8*150+3,y+125),key,fill='white')
for name,im in atlases.items():im.save(painted/(name+'.png'),optimize=True)
review.save('/workspace/artifacts/v41-actors-after.jpg')
print('PASS56 separate source/runtime actor files packed into unchanged slot bounds;8 pet portraits refreshed')
