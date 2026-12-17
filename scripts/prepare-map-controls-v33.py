from PIL import Image
import numpy as np
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'assets/painted'
def clean(im):
 a=np.array(im.convert('RGBA'));a[:,:,3]=np.where(a[:,:,3]>=180,a[:,:,3],0);im=Image.fromarray(a);return im.crop(im.getchannel('A').getbbox())
im=Image.open('/workspace/generated_images/exec-405248b1-53fa-4a1f-a072-9b32e462b70d.png')
for i,n in enumerate(['auto-off','auto-on']):
 f=clean(im.crop((i*im.width//2,0,(i+1)*im.width//2,im.height)));f.thumbnail((256,256));f.save(out/(n+'.png'))
im=Image.open('/workspace/generated_images/exec-a25639de-1a2d-491d-ab13-53eddcd0bfef.png')
for i,n in enumerate(['cave','wood','karst','citadel','volcano','roof','dock','coast']):
 f=clean(im.crop((i%4*im.width//4,i//4*im.height//2,(i%4+1)*im.width//4,(i//4+1)*im.height//2)));f.save(out/('platform-'+n+'.png'))
f=clean(Image.open('/workspace/generated_images/exec-8d1854e4-fe28-4377-be38-46b913f3d5b1.png'));f.save(out/'landmark-dragon-bridge.png')
