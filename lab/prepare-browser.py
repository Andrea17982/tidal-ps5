from pathlib import Path
import lzma,io,tarfile,hashlib,shutil
base=Path(__file__).resolve().parent
b=base/'build/browser'
elf=(b/'BrowserPS5-1.0.0-rc17/BrowserPS5.elf').read_bytes()
assert hashlib.sha256(elf).hexdigest()=='61a5cb6848dcb3c145c22e24a1433b66801d7770b8331f00b25a2fea3f80a575'
data=lzma.LZMADecompressor().decompress(elf[elf.index(b'\xfd7zXZ\x00'):])
with tarfile.open(fileobj=io.BytesIO(data)) as tf:
 for m in tf:
  if not m.isfile():continue
  name=m.name.removeprefix('./')
  if name=='user/homebrew/lib/libWebKitFull.so.SOVERSION':
   dest=b/'sdk/lib/libWebKit.so'
  elif name.startswith('data/homebrew/PPSA97024/'):
   dest=b/'title'/name.removeprefix('data/homebrew/PPSA97024/')
  else:continue
  assert dest.resolve().is_relative_to(b.resolve())
  dest.parent.mkdir(parents=True,exist_ok=True)
  dest.write_bytes(tf.extractfile(m).read())
for target,origin in [('WebKit','WebKit'),('JavaScriptCore','JavaScriptCore')]:
 out=b/'sdk'/target/'Headers'/target
 out.mkdir(parents=True,exist_ok=True)
 for h in (b/'webkit-api/Source'/origin).rglob('*.h'):
  shutil.copyfile(h,out/h.name)
for h in (b/'webkit-api/Source/WebKit/UIProcess/API/C/playstation').glob('*.h'):
 dest=b/'sdk/WebKit/Headers/WebKit'/h.name
 shutil.copyfile(h,dest)
 if h.name=='WKPagePrivatePlayStation.h':
  import re
  dest.write_text(re.sub(r'(WK_EXPORT void WKPagePaint\(.*?\);)',r'\1\nWK_EXPORT uint64_t WKPageGetWebPageIDForBrowserPS5(WKPageRef);',h.read_text()))
