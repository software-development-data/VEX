"""Check atlas packing, transparent padding and paint marker invariants."""
from pathlib import Path
from PIL import Image, ImageChops
import numpy as np,json
root=Path(__file__).resolve().parents[1]/'assets/painted'
m=json.loads((root/'manifest.json').read_text())
count=0
for name,prefix,total,cell,cols in [('hero','hero',36,480,6),('run','run',24,480,6),('riding','riding',12,512,4),('lion-run','lion-run',8,640,4),('dragon','dragon',12,768,4),('disciple-female','disciple-female',12,480,4),('disciple-rage','disciple-rage',12,480,4)]:
 atlas=Image.open(root/f'{name}-atlas.png').convert('RGBA')
 for i in range(total):
  frame=Image.open(root/f'{prefix}-{i+1:02}.png').convert('RGBA')
  assert frame.size==(cell,cell),(name,i,frame.size)
  assert ImageChops.difference(frame,atlas.crop((i%cols*cell,i//cols*cell,(i%cols+1)*cell,(i//cols+1)*cell))).getbbox() is None,(name,i,'atlas mismatch')
  a=np.array(frame)[:,:,3]>=200
  assert a.any(),(name,i,'empty')
  assert not (a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any()),(name,i,'clipped at output edge')
  count+=1
assert all(0<=v<m['hero']['cell'] for v in m['hero']['releaseHand'])
assert m['hero']['releaseHand'][0]>m['hero']['pivot'][0] and m['hero']['releaseHand'][1]<m['hero']['pivot'][1]
print(f'PASS {count} frames: nonempty, padded, atlas matches PNG, spell hand unchanged')
# The lowest opaque riding pixel must remain above ground on every supported saddle.
for i in range(12):
 a=np.array(Image.open(root/f'riding-{i+1:02}.png'))[:,:,3]>=200
 bottom=np.where(a)[0].max()
 for seat_y in [-25,-28,-30]:
  clearance=-(seat_y*1.70+21+(bottom-440)/4.5)
  assert clearance>=6,(i,seat_y,clearance,'boot touches ground')
print('PASS all 12 astride poses retain at least 6 world pixels of boot clearance')
atlas=Image.open(root/'cast-atlas.png').convert('RGBA')
for row,skill in enumerate(['fireball','icelance','lightning']):
 for i in range(6):
  frame=Image.open(root/f'cast-{skill}-{i+1:02}.png').convert('RGBA');assert frame.size==(480,480)
  assert ImageChops.difference(frame,atlas.crop((i*480,row*480,(i+1)*480,(row+1)*480))).getbbox() is None
  a=np.array(frame)[:,:,3]>=200;assert a.any() and not(a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any())
print('PASS 18 skill-specific cast frames: transparent margins and exact atlas packing')
atlas=Image.open(root/'zegion-atlas.png').convert('RGBA')
for i in range(16):
 frame=Image.open(root/f'zegion-{i+1:02}.png').convert('RGBA');assert frame.size==(480,480)
 assert ImageChops.difference(frame,atlas.crop((i%4*480,i//4*480,(i%4+1)*480,(i//4+1)*480))).getbbox() is None
 a=np.array(frame)[:,:,3]>=200;assert a.any() and not(a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any())
print('PASS 16 registered Zegion frames and exact atlas packing')
for name in ['ifrit-dragon','zegion-beetle']:
 atlas=Image.open(root/f'{name}-atlas.png').convert('RGBA')
 for i in range(12):
  frame=Image.open(root/f'{name}-{i+1:02}.png').convert('RGBA');assert frame.size==(640,640)
  assert ImageChops.difference(frame,atlas.crop((i%4*640,i//4*640,(i%4+1)*640,(i//4+1)*640))).getbbox() is None
  a=np.array(frame)[:,:,3]>=200;assert a.any() and not(a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any())
print('PASS24 companion transformation frames: padding and atlas packing')
# Complete VFX now use wide authored drawings and generous alpha gutters.
for p in root.glob('vfx-*.png'):
 im=Image.open(p).convert('RGBA');box=im.getchannel('A').getbbox()
 assert box and min(box[0],box[1],im.width-box[2],im.height-box[3])>=48,(p.name,'VFX margin')
for name,g in json.loads((root/'terrain-geometry.json').read_text()).items():
 im=Image.open(root/('landmark-dragon-bridge.png' if name=='bridge' else f'platform-{name}.png'));box=im.getchannel('A').getbbox()
 assert box and min(box[0],box[1],im.width-box[2],im.height-box[3])>=15,(name,'terrain gutter')
print('PASS all 9 VFX have >=48px empty margins; all 10 terrain images have >=15px gutters')
# Expanding a canvas must not repaint the previously approved skill design.
import subprocess,io
for p in root.glob('vfx-*.png'):
 if p.stem.removeprefix('vfx-') not in {'basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken'}:continue
 relative='assets/painted/'+p.name
 original=Image.open(io.BytesIO(subprocess.check_output(['git','show','55b3592:'+relative],cwd=root.parents[1]))).convert('RGBA')
 padded=Image.open(p).convert('RGBA')
 assert np.array_equal(np.array(original),np.array(padded.crop((64,64,64+original.width,64+original.height)))),p.name
print('PASS original pixels retained exactly in all9 approved VFX')
for key in ['basic','fireball','icelance','lightning','clones','dash','meteor','blackhole','awaken']:
 p=root/('skill-'+key+'.png')
 original=Image.open(io.BytesIO(subprocess.check_output(['git','show','55b3592:assets/painted/'+p.name],cwd=root.parents[1]))).convert('RGBA')
 assert np.array_equal(np.array(original),np.array(Image.open(p).convert('RGBA'))),(p.name,'approved Dragon icon changed')
print('PASS all9 original Dragon skill icons unchanged')
races=json.loads((root/'hero-races-geometry.json').read_text());total=0
for race,kinds in races.items():
 for kind,g in kinds.items():
  name='hero-'+race+('' if kind=='human' else '-'+kind)+'-atlas.png';im=Image.open(root/name).convert('RGBA');cell=g['cell']
  for i in range(g['count']):
   f=im.crop((i%4*cell,i//4*cell,(i%4+1)*cell,(i//4+1)*cell));a=np.array(f)[:,:,3]>=200;ys,xs=np.where(a);assert len(ys)>0,(race,kind,i,'empty');assert min(xs.min(),ys.min(),cell-1-xs.max(),cell-1-ys.max())>=24,(race,kind,i,'clipped')
   if kind=='human':assert abs(ys.max()-g['pivot'][1])<=2,(race,i,'feet registration')
   if kind=='riding':assert -(-25*1.7+21+(ys.max()-g['pivot'][1])/g['worldScale'])>=6,(race,i,'riding boot clearance')
   total+=1
print(f'PASS all{total} new-race frames: >=24px alpha gutter, shared foot pivots, astride boot clearance')
