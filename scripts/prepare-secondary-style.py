"""Register separately drawn environment/animal frames, preserving runtime anchors."""
from pathlib import Path
from PIL import Image,ImageDraw
import json,numpy as np,shutil
from scipy import ndimage
root=Path(__file__).resolve().parents[1];out=root/'assets/painted';doc=root/'docs/art';sources=json.loads((doc/'v41-secondary-sources.json').read_text());layout=json.loads((doc/'v41-secondary-layout.json').read_text());bykey={r['kind']+'-'+str(r['index']):r for r in layout};assert len(sources)==len(layout)==74
atlases={};review=Image.new('RGB',(1200,1120),'#33434a');labels=ImageDraw.Draw(review)
def cleaned(im,primary=False):
 a=np.array(im.convert('RGBA'));mask=a[:,:,3]>=90;lab,n=ndimage.label(mask);counts=np.bincount(lab.ravel());keep=counts>=10;keep[0]=False
 if primary and n:keep[:]=False;counts[0]=0;keep[counts.argmax()]=True
 mask=ndimage.binary_dilation(keep[lab],iterations=2);a[:,:,3]=np.where(mask,a[:,:,3],0);return Image.fromarray(a)
def oldbounds(r):
 im=Image.open(r['source']).convert('RGBA');a=np.array(im);mask=a[:,:,3]>=150
 if r['kind']=='waterfall':mask&=(a[:,:,1]>a[:,:,0]*1.13)&(a[:,:,2]>a[:,:,0]*1.13)&(a[:,:,1]>85)
 elif r['kind'].startswith('mount')or r['kind']=='lionrun':
  lab,n=ndimage.label(mask);cnt=np.bincount(lab.ravel());cnt[0]=0
  if n:mask=lab==cnt.argmax()
 yy,xx=np.where(mask);return[int(xx.min()),int(yy.min()),int(xx.max()+1),int(yy.max()+1)]
for i,r in enumerate(layout):
 kind,index=r['kind'],r['index'];key=kind+'-'+str(index);source=sources[key];folder=out/'style-frames'/kind;folder.mkdir(parents=True,exist_ok=True);shutil.copyfile(source,folder/(str(index)+'-source.png'))
 primary=kind.startswith('mount')or kind=='lionrun';actual=sources['worldfx-8']if kind=='worldfx'and 8<=index<12 else source
 im=cleaned(Image.open(actual),primary);box=im.getchannel('A').getbbox();assert box,key;im=im.crop(box);b=oldbounds(bykey['worldfx-8']if kind=='worldfx'and 8<=index<12 else r)
 cell=r['cell'];size=(cell,cell)if isinstance(cell,int)else tuple(cell)
 if kind=='worldfx'and index>=8 or kind=='farm':
  w=min(b[2]-b[0],size[0]-32);h=min(b[3]-b[1],size[1]-32);bottom=372 if kind=='worldfx' else 361;b=[(size[0]-w)//2,bottom-h,(size[0]+w)//2,bottom]
 im=im.resize((b[2]-b[0],b[3]-b[1]),Image.Resampling.LANCZOS);tile=Image.new('RGBA',size);tile.alpha_composite(im,(b[0],b[1]));tile.save(folder/(str(index)+'.png'),optimize=True)
 if r['atlas']:
  if r['atlas']not in atlases:atlases[r['atlas']]=Image.new('RGBA',Image.open(out/(r['atlas']+'.png')).size)
  atlases[r['atlas']].alpha_composite(tile,(index%4*cell,index//4*cell))
 else:tile.save(out/(kind+'.png'),optimize=True)
 pic=im.copy();pic.thumbnail((112,112));x=i%10*120+(120-pic.width)//2;y=i//10*140;review.paste(pic,(x,y),pic);labels.text((i%10*120+2,y+116),key,fill='white')
for n,im in atlases.items():im.save(out/(n+'.png'),optimize=True)
review.save('/workspace/artifacts/v41-secondary-after.jpg');print('PASS74 styled runtime slots, separate source/runtime files;7 reused poses recorded; fixed stone/farm bases')
