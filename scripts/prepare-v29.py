from PIL import Image
from pathlib import Path
import numpy as np
out=Path('assets/painted')
im=Image.open('/workspace/generated_images/exec-2dfe6244-7305-40dd-9bb1-517808708b64.png').convert('RGBA');sheet=Image.new('RGBA',(1536,1536))
for i in range(16):
 f=im.crop((round(i%4*im.width/4),round(i//4*im.height/4),round((i%4+1)*im.width/4),round((i//4+1)*im.height/4))).resize((360,360),Image.Resampling.LANCZOS)
 if i<8:
  a=np.array(f);r,g,b=[a[:,:,j].astype(float) for j in range(3)];a[:,:,3]=np.where((b>180)&(g>145)&(r>110),a[:,:,3],0);f=Image.fromarray(a)
 sheet.alpha_composite(f,(i%4*384+12,i//4*384+12))
sheet.save(out/'world-effects-atlas.png',optimize=True)
im=Image.open('/workspace/generated_images/exec-6aeab068-adb8-4954-a383-037295debcbf.png').convert('RGBA')
for i,key in enumerate(['logo','panel','status','joystick','buttons','inventory-panel']):
 f=im.crop((round(i%3*im.width/3),round(i//3*im.height/2),round((i%3+1)*im.width/3),round((i//3+1)*im.height/2)));f.save(out/('vex-'+key+'.png'),optimize=True)
from scipy import ndimage
im=Image.open('/workspace/generated_images/exec-270762b6-e441-42fc-9c5c-1c059b8eea1c.png').convert('RGBA');sheet=Image.new('RGBA',(1536,2304))
for i in range(24):
 f=im.crop((round(i%4*im.width/4),round(i//4*im.height/6),round((i%4+1)*im.width/4),round((i//4+1)*im.height/6)));a=np.array(f);lab,n=ndimage.label(a[:,:,3]>180);sizes=np.bincount(lab.ravel());keep=sizes>30;keep[0]=False;mask=ndimage.binary_dilation(keep[lab],iterations=1);a[:,:,3]=np.where(mask,a[:,:,3],0);f=Image.fromarray(a);box=f.getchannel('A').getbbox()
 if box:f=f.crop(box)
 f.thumbnail((340,320),Image.Resampling.LANCZOS);sheet.alpha_composite(f,(i%4*384+192-f.width//2,i//4*384+360-f.height))
sheet.save(out/'monsters-v29-atlas.png',optimize=True)
im=Image.open('/workspace/generated_images/exec-0217a337-7ddc-4789-9910-62229d131a6d.png').convert('RGB')
for i,key in enumerate(['hanoi','bacbo','karst','hue','mekong','highlands','northwest','coast','southcity']):
 f=im.crop((round(i%3*im.width/3),round(i//3*im.height/3),round((i%3+1)*im.width/3),round((i//3+1)*im.height/3))).resize((1280,720),Image.Resampling.LANCZOS);f.save(out/('vietnam-'+key+'.jpg'),quality=92)
im=Image.open('/workspace/generated_images/exec-f3dedfdc-dfc0-47bd-a2f1-2cd06c55886c.png').convert('RGBA');sheet=Image.new('RGBA',(1536,1536))
for i in range(16):
 f=im.crop((round(i%4*im.width/4),round(i//4*im.height/4),round((i%4+1)*im.width/4),round((i//4+1)*im.height/4)));f=f.crop(f.getchannel('A').getbbox());f.thumbnail((340,330),Image.Resampling.LANCZOS);sheet.alpha_composite(f,(i%4*384+192-f.width//2,i//4*384+360-f.height))
sheet.save(out/'npcs-atlas.png',optimize=True)
im=Image.open('/workspace/generated_images/exec-cc050b60-5c3c-4b13-8580-9c897a61b2e1.png').convert('RGBA');sheet=Image.new('RGBA',(1024,512))
for i in range(8):
 f=im.crop((round(i%4*im.width/4),round(i//4*im.height/2),round((i%4+1)*im.width/4),round((i//4+1)*im.height/2)));f=f.crop(f.getchannel('A').getbbox());f.thumbnail((224,240),Image.Resampling.LANCZOS);sheet.alpha_composite(f,(i%4*256+128-f.width//2,i//4*256+248-f.height))
sheet.save(out/'waterfall-atlas.png',optimize=True)

im=Image.open('/workspace/generated_images/exec-6aeab068-adb8-4954-a383-037295debcbf.png').convert('RGBA')
for key,box in {'logo':(0,0,480,450),'panel':(493,50,1019,422),'status':(1024,85,1536,359),'joystick':(0,490,465,939),'buttons':(459,531,1008,908),'inventory-panel':(1024,450,1536,1010)}.items():im.crop(box).save(out/('vex-'+key+'.png'),optimize=True)
im=Image.open('/workspace/generated_images/exec-b9bae5aa-dfb5-4768-9c7f-4f8bb7cb3394.png').convert('RGBA');a=np.array(im);lab,n=ndimage.label(a[:,:,3]>=180);counts=np.bincount(lab.ravel());groups=[[]for _ in range(8)]
for k in range(1,n+1):
 if counts[k]<30:continue
 ys,xs=np.where(lab==k);i=min(1,int(ys.mean()/im.height*2))*4+min(3,int(xs.mean()/im.width*4));groups[i].append(k)
for i,key in enumerate(['townhouse','rural-house','bang-tree','bamboo','market-stall','courtyard','lotus-wall','treasure']):
 mask=ndimage.binary_dilation(np.isin(lab,groups[i]),iterations=1);b=a.copy();b[:,:,3]=np.where(mask,b[:,:,3],0);f=Image.fromarray(b);f=f.crop(f.getchannel('A').getbbox());f.save(out/('vn-'+key+'.png'),optimize=True)
im=Image.open('/workspace/generated_images/exec-3457948e-1782-4f6d-bead-72483ac669e4.png').convert('RGBA');im.resize((1536,768),Image.Resampling.LANCZOS).save(out/'farm-atlas.png',optimize=True)
im=Image.open('/workspace/generated_images/exec-938486ed-2bad-4863-b13c-0d2c2bdb7d22.png').convert('RGBA');sheet=Image.open(out/'world-effects-atlas.png').convert('RGBA')
for i in range(8):
 f=im.crop((round(i%4*im.width/4),round(i//4*im.height/2),round((i%4+1)*im.width/4),round((i//4+1)*im.height/2))).resize((360,360),Image.Resampling.LANCZOS);a=np.array(f);a[:,:,3]=np.where(a[:,:,3]>=180,a[:,:,3],0);f=Image.fromarray(a);sheet.paste((0,0,0,0),(i%4*384,i//4*384,(i%4+1)*384,(i//4+1)*384));sheet.alpha_composite(f,(i%4*384+12,i//4*384+12))
sheet.save(out/'world-effects-atlas.png',optimize=True)
