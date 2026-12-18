"""Extract generated atlases; register alpha bounds before scaling icons to UI boxes."""
from PIL import Image
from pathlib import Path
import json,argparse
parser=argparse.ArgumentParser();parser.add_argument("--hud",required=True);parser.add_argument("--panel",required=True);parser.add_argument("--icons",required=True);args=parser.parse_args()
root=Path(__file__).resolve().parents[1]/'assets'/'painted'
hud=Image.open(args.hud).convert('RGBA')
meta={}
for key,box,height in [('status',(16,74,1238,410),440),('quest',(16,458,1238,794),407),('map',(16,846,1238,1182),350)]:
 part=hud.crop(box);canvas=Image.new('RGBA',(1222,height));canvas.alpha_composite(part,(0,(height-part.height)//2));canvas.save(root/f'{key}99.webp','WEBP',quality=94,method=6);meta[key]={'source':[1222,height],'art':[0,(height-part.height)//2,1222,part.height]}
Image.open(args.panel).save(root/'panel99.webp','WEBP',quality=94,method=6)
keys=['inventory','character','disciple','skills','map','quest','forge','fusion','chest','market','shop','pets','mail','rank','settings','farm','attendance','jewels','boss','recruit','titles','reset','jump','potion','interact','mount','gold','diamond']
sheet=Image.open(args.icons).convert('RGBA');meta['icons']={}
for i,key in enumerate(keys):
 x,y=i%6,i//6;cell=sheet.crop((round(x*sheet.width/6),round(y*sheet.height/5),round((x+1)*sheet.width/6),round((y+1)*sheet.height/5)))
 bounds=cell.getchannel('A').point(lambda a:255 if a>40 else 0).getbbox()
 if not bounds:raise ValueError('Empty icon '+key)
 art=cell.crop(bounds);art.thumbnail((104,104),Image.Resampling.LANCZOS);cv=Image.new('RGBA',(128,128));cv.alpha_composite(art,((128-art.width)//2,(128-art.height)//2));cv.save(root/f'feature99-{key}.webp','WEBP',quality=94,method=6);meta['icons'][key]={'sourceBounds':list(bounds),'display':[128,128],'ink':[art.width,art.height]}
meta['map']['window']=[28,28,1166,294]
meta['status']['safe']=[.23,.22,.70,.60]
meta['quest']['safe']=[.06,.20,.88,.62]
meta['panel']={'source':[1254,1254],'slice':120,'displayBorder':12}
(root/'ui99-geometry.js').write_text('export default '+json.dumps(meta,separators=(',',':'))+';\n')
print('Registered',len(keys),'icons and 4 frames')
