"""Measure run-frame anchors without changing approved character artwork."""
from pathlib import Path
from PIL import Image
import json,statistics
root=Path(__file__).resolve().parents[1]
def measure(sheet,frame,cell,columns):
    a=sheet.crop((frame%columns*cell,frame//columns*cell,(frame%columns+1)*cell,(frame//columns+1)*cell)).getchannel('A')
    b=a.point(lambda v:255 if v>24 else 0).getbbox()
    xs=[x for y in range(b[1],b[1]+32)for x in range(cell)if a.getpixel((x,y))>128]
    return b,sum(xs)/len(xs)
im=Image.open(root/'assets/painted/run-atlas.png').convert('RGBA')
data=[measure(im,i,480,6)for i in range(24)]
height=statistics.median(b[3]-b[1]for b,h in data);head=statistics.median(h for b,h in data)
frames=[{'pivot':[round(224+h-head,3),b[3]],'scale':round(4.5*(b[3]-b[1])/height,6)}for b,h in data]
races={};actions={}
geometry=json.loads((root/'assets/painted/hero-races-geometry.js').read_text().removeprefix('export default ').strip().rstrip(';'))
for race in ['slime','demon']:
    im=Image.open(root/f'assets/painted/hero-{race}-atlas.png').convert('RGBA');g=geometry[race]['human']
    idle=statistics.median(measure(im,f,384,4)[1]for f in range(4));head_offset=(idle-g['pivot'][0])/g['worldScale']+3
    poses=[]
    for f in range(4,12):
        b,h=measure(im,f,384,4);scale=(b[3]-b[1])/64
        poses.append({'pivot':[round(h-head_offset*scale,3),b[3]],'scale':round(scale,6)})
    races[race]=poses
    actions[race]={}
    for start in [12,16]:
        clip=[measure(im,f,384,4)for f in range(start,start+4)]
        # Share the idle body anchor, not a separate median for each action clip.
        # Separate medians made a stationary Slime/Demon jump sideways at each punch.
        target=(idle-g['pivot'][0])/g['worldScale']+(2 if start==12 else 1)
        for f,(b,h)in zip(range(start,start+4),clip):
            actions[race][str(f)]={'pivot':[round(h-target*g['worldScale'],3),b[3]],'scale':g['worldScale']}
(root/'assets/painted/run95-geometry.js').write_text('export default '+json.dumps({'height':height/4.5,'frames':frames,'races':races,'actions':actions},separators=(',',':'))+';\n')
print('Registered 24 Dragon and 16 Slime/Demon run poses')
