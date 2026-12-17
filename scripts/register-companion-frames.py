from pathlib import Path
import json,shutil
from PIL import Image
sources=json.loads("{\"lumier\":{\"run-contact\":\"/workspace/generated_images/exec-1cab2ee2-f7d3-4008-a63c-2be7966a8a47.png\",\"run-pass\":\"/workspace/generated_images/exec-995b0708-57f0-41d6-b89d-ed2a0fe7249b.png\",\"palm-cast\":\"/workspace/generated_images/exec-73bbdc54-c62d-455b-baa4-4d8e7632156e.png\",\"fly\":\"/workspace/generated_images/exec-78f735fb-99d1-415c-a175-a5cac291760f.png\",\"punch\":\"/workspace/generated_images/exec-6d467b57-62a5-4d7e-93b8-3b28ce1689e8.png\",\"jump\":\"/workspace/generated_images/exec-9195bbb3-45f1-438a-a1ca-07ffd906ca1f.png\",\"hurt\":\"/workspace/generated_images/exec-108572cd-4260-4c05-85df-a465c9401fc6.png\"},\"azur\":{\"run-contact\":\"/workspace/generated_images/exec-b31c34f4-313c-47f7-ab82-9c6acac4bfb8.png\",\"run-pass\":\"/workspace/generated_images/exec-07cfde1c-ff05-4cb8-b738-32224252120c.png\",\"palm-cast\":\"/workspace/generated_images/exec-82541d81-62e2-494d-ad02-90be9c604a80.png\",\"fly\":\"/workspace/generated_images/exec-f3d40422-8a7e-4423-8365-64e23195b9c5.png\",\"punch\":\"/workspace/generated_images/exec-ecf44920-9204-45cf-b94f-9120042ca595.png\",\"jump\":\"/workspace/generated_images/exec-8128b771-873b-4d56-9387-2ac8742c967e.png\",\"hurt\":\"/workspace/generated_images/exec-0bc25f68-46d7-4962-9060-e674fd783731.png\"}}")
for n,frames in sources.items():
 frames['idle']=str(Path('assets/painted')/(n+'-idle-source.png'))
 for p,src in frames.items():
  dest=Path('assets/painted/companions')/n/(p+'.png'); shutil.copyfile(src,dest)
  im=Image.open(dest).convert('RGBA'); b=im.getchannel('A').point(lambda v:255 if v>=180 else 0).getbbox(); assert min(b[0],b[1],im.width-b[2],im.height-b[3])>=60,(n,p,b)
Path('docs/art/companion-frame-sources.json').write_text(json.dumps(sources,indent=2))
print('PASS 16 separate movement/idle images, opaque silhouette has at least 60px margins')

