"""Slice the generated 4x4 atlas into registered runtime sprites."""
from pathlib import Path
from PIL import Image
import json,sys,hashlib
root=Path(__file__).resolve().parents[1]
source=Path(sys.argv[1])
atlas=Image.open(source).convert('RGBA')
keys=['inventory','character','disciple','skills','map','quest','forge','fusion','chest','market','shop','pets','mail','rank','settings','farm']
supplement=len(sys.argv)>2 and sys.argv[2]=='--supplement'
rows=3 if supplement else 4
if supplement:keys=['attendance','jewels','boss','recruit','titles','reset','jump','potion','interact','mount','gold','diamond']
geometry=json.loads((root/'assets/painted/feature93-geometry.js').read_text().removeprefix('export default ').strip().rstrip(';')) if supplement else {}
for i,key in enumerate(keys):
    col,row=i%4,i//4
    cell=atlas.crop((round(col*atlas.width/4),round(row*atlas.height/rows),round((col+1)*atlas.width/4),round((row+1)*atlas.height/rows)))
    box=cell.getchannel('A').point(lambda a:255 if a>24 else 0).getbbox()
    if not box: raise ValueError('Empty icon '+key)
    art=cell.crop(box);scale=216/max(art.size)
    art=art.resize((round(art.width*scale),round(art.height*scale)),Image.Resampling.LANCZOS)
    sprite=Image.new('RGBA',(256,256));sprite.alpha_composite(art,((256-art.width)//2,(256-art.height)//2))
    filename='feature93-'+key+'.png';sprite.save(root/'assets/painted'/filename,optimize=True)
    geometry[filename]=list(sprite.getchannel('A').point(lambda a:255 if a>24 else 0).getbbox())
(root/'assets/painted/feature93-geometry.js').write_text('export default '+json.dumps(geometry,separators=(',',':'))+';\n')
(root/'docs/art').mkdir(exist_ok=True)
(root/('docs/art/interface93-supplement-source.json' if supplement else 'docs/art/interface93-source.json')).write_text(json.dumps({'source':str(source),'sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'grid':[4,rows],'canvas':[256,256],'contentMax':216,'keys':keys},indent=2)+'\n')
print('Extracted',len(keys),'registered feature sprites')
