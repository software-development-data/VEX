"""Register separate spell drawings with wide gutters; preserve approved Dragon pixels."""
from pathlib import Path
from PIL import Image,ImageDraw
import json,shutil
root=Path(__file__).resolve().parents[1];out=root/'assets/painted'
geometry=json.loads((out/'vfx-geometry.js').read_text().removeprefix('export default ').strip(';\n'))
review=Image.new('RGB',(1080,720),'#33434a');labels=ImageDraw.Draw(review)
for row,race in enumerate(['slime','demon']):
 sources=json.loads((root/('docs/art/v41-'+race+'-skill-sources.json')).read_text());folder=out/'spell-sources'/race;folder.mkdir(parents=True,exist_ok=True)
 for i,(key,path)in enumerate(sources.items()):
  shutil.copyfile(path,folder/(key+'.png'));im=Image.open(path).convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>=24 else 0).getbbox();assert b,(race,key)
  im=im.crop(b);im.thumbnail((384,384),Image.Resampling.LANCZOS);tile=Image.new('RGBA',(512,512));xy=((512-im.width)//2,(512-im.height)//2);tile.alpha_composite(im,xy)
  box=tile.getchannel('A').getbbox();assert min(box[0],box[1],512-box[2],512-box[3])>=64,(race,key,box)
  tile.save(out/('vfx-'+race+'-'+key+'.png'),optimize=True);tile.save(out/('skill-'+race+'-'+key+'.png'),optimize=True);geometry[race+'-'+key]=[xy[0],xy[1],xy[0]+im.width,xy[1]+im.height]
  pic=tile.copy();pic.thumbnail((170,170));x=i%6*180;y=row*360+i//6*180;review.paste(pic,(x,y),pic);labels.text((x+3,y+158),race+' '+key,fill='white')
(out/'vfx-geometry.js').write_text('export default '+json.dumps(geometry)+';\n');review.save('/workspace/artifacts/v41-race-skills.jpg')
print('PASS18 individual race VFX/icons with >=64px alpha gutters; original Dragon files untouched')
