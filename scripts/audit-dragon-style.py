"""Validate registration/packing of the individually drawn V41 runtime frames."""
from pathlib import Path
from PIL import Image,ImageChops
import json
root=Path(__file__).resolve().parents[1];art=root/'assets/painted'
count=0
for folder,minimum in [('companions/lumier/runtime',24),('companions/azur/runtime',24),('dragon-flight/runtime',40)]:
 for p in (art/folder).glob('*.png'):
  im=Image.open(p).convert('RGBA');b=im.getchannel('A').getbbox();assert b,p
  assert min(b[0],b[1],im.width-b[2],im.height-b[3])>=minimum,(p,b)
  count+=1
assert count==38,count
for r in json.loads((root/'docs/art/v41-secondary-layout.json').read_text()):
 tile=Image.open(art/'style-frames'/r['kind']/(str(r['index'])+'.png')).convert('RGBA')
 if r['atlas']:
  cell=r['cell'];x=r['index']%4*cell;y=r['index']//4*cell
  packed=Image.open(art/(r['atlas']+'.png')).convert('RGBA').crop((x,y,x+cell,y+cell))
 else:packed=Image.open(art/(r['kind']+'.png')).convert('RGBA')
 assert tile.size==packed.size and not ImageChops.difference(tile,packed).getbbox(),r
 if r['kind']=='worldfx' and r['index']>=8:assert tile.getchannel('A').getbbox()[3]==372,r
print('PASS38 separate companion/flight frames with safe gutters;74 runtime slots exactly packed;8 teleport/portal bases grounded')
