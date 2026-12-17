"""Measure painted alpha bounds; source art is never modified."""
from pathlib import Path
import json
from PIL import Image
root=Path(__file__).resolve().parents[1]
bounds={}
for path in sorted((root/'assets/painted').glob('*.png')):
    if not path.name.startswith(('equip-','loot-','material86-','item-','devil-fruit')):
        continue
    image=Image.open(path).convert('RGBA')
    box=image.getchannel('A').point(lambda value:255 if value>20 else 0).getbbox()
    if box:
        bounds[path.name]=[image.width,image.height,*box]
(root/'assets/painted/item91-geometry.js').write_text('export default '+json.dumps(bounds,separators=(',',':'))+';\n')
print(f'Registered {len(bounds)} item icons')
