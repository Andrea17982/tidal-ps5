from pathlib import Path
import sys, shutil, json, math
base=Path(__file__).resolve().parent
b=base/'build'
sys.path.insert(0,str(b/'deps'))
from PIL import Image,ImageDraw,ImageFont
import ispc_texcomp as tex
tid='PPSA97386'
out=b/'package'/tid
shutil.copytree(b/'browser/title',out,dirs_exist_ok=True)
shutil.copyfile(b/'signal-ui.elf',out/'browser.elf')
shutil.copyfile(base/'Signal.html',out/'signal.html')
meta=out/'sce_sys'
param=json.loads((meta/'param.json').read_text())
param.update(titleId=tid,conceptId=tid[4:],contentId='UP9000-'+tid+'_00-SIGNALMUSIC00001')
param['localizedParameters']={'defaultLanguage':'en-US',**{k:{'titleName':'Signal'} for k in ('en-US','it-IT')}}
(meta/'param.json').write_text(json.dumps(param,indent=2))
for file in ['LICENSE','THIRD-PARTY-NOTICES.md']:
 shutil.copyfile(b/'browser/BrowserPS5-1.0.0-rc17'/file,out/file)
def art(w,h):
 icon=w==h
 img=Image.new('RGB',(w,h))
 pix=img.load()
 for y in range(h):
  for x in range(w):
   glow=math.exp(-((x/w-(.54 if icon else .79))**2+(y/h-.38)**2)*6)
   pix[x,y]=(int(5+11*glow),int(15+61*glow),int(26+56*glow))
 d=ImageDraw.Draw(img)
 cx,cy=(w*.5,h*.4) if icon else (w*.78,h*.44)
 for i,k in enumerate([2,4,7,5,3,6,10,13,9,5,3,5,8,11,7,4,2,4,6,3,1]):
  x=cx+(i-10)*h*.038
  r=h*.011
  l=k*h*.015
  d.rounded_rectangle((x-r,cy-l,x+r,cy+l),r,fill='#68f2c8')
 if icon:
  d.text((cx,h*.78),'S I G N A L',font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',66),anchor='mm',fill='white')
 return img
art(512,512).save(meta/'icon0.png')
im=art(1920,1080)
im.save(meta/'pic0.png')
(out/'splash-rn.raw').write_bytes(im.tobytes())
header=(meta/'pic0.dds').read_bytes()[:148]
surface=tex.RGBASurface(im.resize((3840,2160)).convert('RGBA').tobytes(),3840,2160)
dds=header+tex.compress_blocks_bc7(surface,tex.BC7EncSettings.from_profile('fast'))
assert len(dds)==8294548
for i in range(3): (meta/f'pic{i}.dds').write_bytes(dds)
print(out)

