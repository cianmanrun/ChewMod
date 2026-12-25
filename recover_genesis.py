"""ChewMod Genesis CW3 standalone recovery. No wallet, RPC, browser or original model required."""
from pathlib import Path
import hashlib, json, lzma, struct
import sys
root=Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
expected='cb1dbc586fb4c1b67057f872dfe1b00dd6d792382c35a1c04132acf14df0c4f5'
def require(value):
    if not value: raise ValueError('Corrupt or unexpected record set')
data=(Path(sys.argv[1]) if len(sys.argv)>1 else root/'genesis.bin').read_bytes()
require(len(data)==512000)
frames=sorted(data[i:i+512] for i in range(0,len(data),512))
require(sha(b''.join(frames))==expected)
weights,extra=bytearray(),bytearray()
traits=[]
for serial,frame in enumerate(frames,1):
    magic,n,code,nq,na=struct.unpack_from('>4sH4sHH',frame)
    require(n==serial and magic==b'\xffCW3' and 0<nq<=498-na)
    traits.append(code.hex())
    weights.extend(frame[14:14+nq])
    extra.extend(frame[14+nq:14+nq+na])
header,groups=struct.unpack_from('>II',extra)
require(len(weights)==groups*32)
model=bytearray(extra[40:40+header])
for j in range(groups):
    scale=struct.unpack_from('<f',extra,40+header+4*j)[0]
    values=struct.unpack_from('32b',weights,j*32)
    model.extend(struct.pack('<32f',*(scale*v for v in values)))
require(sha(model)==bytes(extra[8:40]).hex())
art=json.loads(lzma.decompress(extra[40+header+4*groups:]))
out=Path(sys.argv[2]) if len(sys.argv)>2 else root/'recovered'
out.mkdir(parents=True,exist_ok=False)
(out/'advanced.sha256').write_text(frames[0][-32:].hex(),encoding='ascii')
(out/'ChewMod-stories260K-q8-expanded.gguf').write_bytes(model)
(out/'traits.json').write_text(json.dumps(traits),encoding='utf8')
for name in ['index.html','giraffe.js','renderer.js','NOTICES.txt']:
    (out/name).write_bytes(art[name].encode())
print('Verified',len(frames),'records. Recovered GGUF:',len(model),sha(model))
