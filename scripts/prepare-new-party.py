from PIL import Image
from pathlib import Path
import json
from importlib.machinery import SourceFileLoader
mod=SourceFileLoader('prep',str(Path(__file__).with_name('prepare-pets-flight.py'))).load_module();clean=mod.clean;out=mod.out
for name,src in [('lam-diem','0c825f65-7684-485d-80e7-f230ba6e094a'),('hai-lam','f2af99db-714d-45f4-b813-23ffe126c29b'),('recruit-boss','dbcfc8ef-21f2-461a-abe0-b2cf9fb4d58b')]:
 im=Image.open('/workspace/generated_images/exec-'+src+'.png');sheet=Image.new('RGBA',(1920,1920))
 for i in range(16):
  f=clean(im.crop((round(i%4*im.width/4),round(i//4*im.height/4),round((i%4+1)*im.width/4),round((i//4+1)*im.height/4))));f=f.crop(f.getchannel('A').getbbox());f.thumbnail((440,400),Image.Resampling.LANCZOS);sheet.alpha_composite(f,(i%4*480+240-f.width//2,i//4*480+440-f.height))
 sheet.save(out/(name+'-atlas.png'),optimize=True)
im=Image.open('/workspace/generated_images/exec-49e7f43a-ae19-4ae9-9f7b-175887a61569.png');sheet=Image.new('RGBA',(1536,768))
for i in range(8):
 f=clean(im.crop((round(i%4*im.width/4),round(i//4*im.height/2),round((i%4+1)*im.width/4),round((i//4+1)*im.height/2))));f.thumbnail((360,360),Image.Resampling.LANCZOS);sheet.alpha_composite(f,(i%4*384+192-f.width//2,i//4*384+192-f.height//2))
sheet.save(out/'auras-atlas.png',optimize=True)
