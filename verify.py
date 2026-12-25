"""Validate all offline files, decompress model pieces in RAM and check the official SHA-256 digests."""
import json,re,hashlib,zlib,gzip,sys
from pathlib import Path
root=Path(__file__).resolve().parent
site=root/'site';content=site/'content'
routes=json.loads((root/'routes.json').read_bytes())
def h(b):return hashlib.sha256(b).hexdigest()
def check(ok,msg):
 if not ok:raise ValueError(msg)
def unpack(item):
 b=b''.join((content/i).read_bytes() for i in item['parts'])
 if item.get('zip'):b=gzip.decompress(b)
 check(len(b)==item['size'] and h(b)==item['sha256'],item.get('filename','bad file'))
 print('OK',item.get('filename','file'),len(b))
def verify():
 sums=root/'SHA256SUMS.txt'
 if sums.exists():
  lines=sums.read_text(encoding='utf8').splitlines()
  for row in lines:
   digest,path=row.split('  ',1)
   check(h((root/path).read_bytes())==digest,path)
  print('OK',len(lines),'files')
 raw=(content/routes['manifest']).read_bytes()
 check(h(raw)=='74f35d249fd5881f8dafb0e6c87dd0d13a2ea3133552347b9a3d1bd72709a0d4','manifest')
 m=json.loads(raw)
 pins=(content/m['pin']).read_bytes()
 check(h(pins)==m['digest'],'pin digest')
 pin=json.loads(pins);full=hashlib.sha256();total=0
 check(len(m['ids'])==1000 and len(m['repairs'])==32,'incomplete index')
 for repair in [False,True]:
  for i,key in enumerate(m['repairs' if repair else 'ids']):
   b=((content if repair else site/'r'/'undelegated-content')/key).read_bytes()
   if not repair:check(len(b)==pin['sizes'][i],key)
   check(b[:4]==(b'PAR1' if repair else b'HAT2') and b[4:36].hex()==m['sha256'] and int.from_bytes(b[36:40],'big')==i,key)
   part=b[72:] if repair else zlib.decompress(b[72:])
   check(h(part)==b[40:72].hex()==pin['repair' if repair else 'pieces'][i],key)
   if not repair:full.update(part);total+=len(part)
 print('OK 1000 pieces and 32 recovery groups')
 check(total==m['size'] and full.hexdigest()==m['sha256'],'model checksum')
 print('OK',total,full.hexdigest())
 meta=next(content.glob('2ea130a66615*')).read_bytes()
 check(h(meta)=='bbf45b3511d568b38d4b8e68cb93a5395a3b55a8debe0e4d4d84a7a463032e36','archive manifest')
 files=json.loads(meta);x=files['farewell']
 check(h((content/x['id']).read_bytes())==x['sha256'],'farewell')
 for item in m['runtime']+list(files['files'].values())+[files['blog_film']]:unpack(item)
 blob=gzip.decompress(next(content.glob('b613965cb0df*')).read_bytes())
 check(h(blob)=='f2494185ec67847ae0fc24f80f10327107f76e0dc228e2bcc995a3dc70370ace','archive')
 check(set(json.loads(blob))==set(routes['archive_pages']),'archive pages')
 print('OK all',len(routes['archive_pages']),'archive pages')
if __name__=='__main__':verify()
