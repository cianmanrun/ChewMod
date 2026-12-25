"""ChewMod v1 payload codec. Offline only. No wallet, RPC, signature or broadcast."""
import argparse
import hashlib
import json
import math
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent
HEADER = struct.Struct('>4sHHHH4s')
CAP = 512 - HEADER.size
MAGIC = b'\xffCM1'
COUNT = 1000
RAW_MAX = 400000
MODEL_BYTES = 396704640
MODEL_HASH = 'd0fa030c5a40e70304429e14e5bf8f7a5980f26663afd87bae451fa5afa0a5c4'

def digest(b):
    return hashlib.sha256(b).hexdigest()

def require(ok, message):
    if not ok:
        raise ValueError(message)

def canonical(data):
    return json.dumps(data, sort_keys=True, separators=(',', ':'),ensure_ascii=True).encode()

def art():
    paths = {'index.html':'web/studio.html','giraffe.js':'web/giraffe.js',
             'renderer.js':'web/renderer.js','NOTICES.txt':'NOTICES.txt'}
    return canonical({key:(ROOT/name).read_text(encoding='utf8') for key,name in paths.items()})

def source():
    c = ROOT/'site'/'content'
    m = json.loads((c/json.loads((ROOT/'routes.json').read_bytes())['manifest']).read_bytes())
    pin = json.loads((c/m['pin']).read_bytes())
    codes = json.loads((ROOT/'web/trait-codes.json').read_bytes())
    require(len(codes)==len(set(codes))==len(m['ids'])==COUNT,'Invalid herd')
    require(m['sha256']==MODEL_HASH and m['size']==MODEL_BYTES,'Wrong model')
    return m,pin,codes

def record(n, code, size, sha):
    require(len(bytes.fromhex(code))==4,'Invalid trait code')
    require(len(bytes.fromhex(sha))==32,'Invalid SHA-256')
    payload = b'CMT1'+n.to_bytes(2,'big')+bytes.fromhex(code)+bytes.fromhex(sha)
    return dict(serial=n,traits=code,packedBytes=size,memos=math.ceil(size/CAP),
                sha256=sha,commitmentHex=payload.hex())

def registry():
    m,pin,codes=source()
    studio=art()
    rows=[record(0,'00000000',len(studio),digest(studio))]
    for i,code in enumerate(codes):
        rows.append(record(i+1,code,pin['sizes'][i],pin['pieces'][i]))
    return seal(rows)

def seal(rows):
    root=hashlib.sha256(b'ChewMod/v1\0'+bytes.fromhex(MODEL_HASH))
    for row in rows:
        root.update(bytes.fromhex(row['commitmentHex']))
    return dict(format='ChewMod/1',status='offline-payloads-only',modelSHA256=MODEL_HASH,
                rootPayloadHex='434d5231'+root.hexdigest(),records=rows)

def encode(row, blob):
    require(len(blob)==row['packedBytes'],'Unexpected record size')
    for j in range(row['memos']):
        block=blob[j*CAP:(j+1)*CAP]
        yield HEADER.pack(MAGIC,row['serial'],j,row['memos'],len(block),
                          bytes.fromhex(row['traits']))+block.ljust(CAP,b'\0')

def decode(row, frames):
    n=row['serial']
    blocks={}
    for f in frames:
        require(len(f)==512,'Truncated memo')
        magic,serial,j,count,size,code=HEADER.unpack_from(f)
        require(magic==MAGIC and serial==n and code.hex()==row['traits'],'Wrong edition or traits')
        require(count==row['memos'] and j<count and j not in blocks,'Duplicate or invalid index')
        require(size==min(CAP,row['packedBytes']-j*CAP) and size>0,'Wrong length')
        require(not any(f[HEADER.size+size:]),'Unexpected trailing bytes')
        blocks[j]=f[HEADER.size:HEADER.size+size]
    require(len(blocks)==row['memos'],'Missing memo')
    packed=b''.join(blocks[i] for i in range(len(blocks)))
    require(len(packed)==row['packedBytes'],'Truncated record')
    if n==0:
        raw=packed
    else:
        require(packed[:4]==b'HAT2' and packed[4:36].hex()==MODEL_HASH and
                int.from_bytes(packed[36:40],'big')==n-1 and packed[40:72].hex()==row['sha256'],
                'Invalid fragment header')
        inflater=zlib.decompressobj()
        raw=inflater.decompress(packed[72:],RAW_MAX+1)
        require(len(raw)<=RAW_MAX and inflater.eof and not inflater.unused_data,'Bad compressed data')
    require(digest(raw)==row['sha256'],f'Fragment {n} failed SHA-256')
    return raw

def pack(folder):
    reg=registry()
    m,_,_=source()
    folder.mkdir(parents=True,exist_ok=False)
    (folder/'registry.json').write_bytes(canonical(reg))
    for row in reg['records']:
        n=row['serial']
        blob=art() if n==0 else (ROOT/'site/r/undelegated-content'/m['ids'][n-1]).read_bytes()
        with (folder/f'{n:04}.memos').open('xb') as f:
            f.writelines(encode(row,blob))
    report(reg)

def trusted_registry(folder, root):
    index=folder/'registry.json'
    require(index.stat().st_size<1000000,'Oversized registry')
    data=index.read_bytes()
    if not root:
        expected=registry()
    else:
        parsed=json.loads(data)['records']
        require(len(parsed)==COUNT+1,'Wrong record count')
        rows=[]
        for i, supplied in enumerate(parsed):
            size=supplied['packedBytes']
            require(type(size)==int and 0<size<=500000,'Invalid size')
            rows.append(record(i,supplied['traits'],size,supplied['sha256']))
        expected=seal(rows)
        require(expected['rootPayloadHex']==root,'Untrusted root')
    require(data==canonical(expected),'Registry mismatch')
    return expected

def restore(folder,output=None,root=None):
    expected=trusted_registry(folder,root)
    h=hashlib.sha256()
    total=0
    if output:
        output.mkdir(parents=True,exist_ok=False)
    dest=(output/'model.gguf.partial').open('xb') if output else None
    try:
        for row in expected['records']:
            n=row['serial']
            path=folder/f'{n:04}.memos'
            require(path.stat().st_size==row['memos']*512,'Unexpected frame count')
            data=path.read_bytes()
            raw=decode(row,(data[i:i+512] for i in range(0,len(data),512)))
            if n==0:
                if output:
                    studio=json.loads(raw)
                    for key in ('index.html','renderer.js','giraffe.js','NOTICES.txt'):
                        (output/key).write_bytes(studio[key].encode())
                continue
            h.update(raw)
            total+=len(raw)
            if dest:
                dest.write(raw)
        require(total==MODEL_BYTES and h.hexdigest()==MODEL_HASH,'Model digest mismatch')
    finally:
        if dest:
            dest.close()
    if output:
        (output/'model.gguf.partial').rename(output/'model.gguf')
    print('Verified',COUNT,'giraffes and the offline viewer.',total,'bytes',h.hexdigest())

def report(reg):
    rows=reg['records']
    print('Root payload',reg['rootPayloadHex'])
    print('Model memos',sum(r['memos'] for r in rows[1:]),'Viewer memos',rows[0]['memos'])
    for batch in [1,16,32,64]:
        count=sum(r['memos'] for r in rows)
        tx=sum(math.ceil(r['memos']/batch) for r in rows)
        print(f'{batch} data outputs + 1 change per batch: {tx} tx, {(count+tx)/100000:.5f} ZEC conventional fee estimate')
    print('Estimate only. Does not include funding, proof infrastructure, wallet padding or publication of the index.')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=['estimate','pack','check','restore'])
    parser.add_argument('folder',type=Path,nargs='?')
    parser.add_argument('--out',type=Path)
    parser.add_argument('--root',help='Trusted CMR1 payload from an independent source, allows recovery without the checkout')
    args=parser.parse_args()
    if args.mode=='estimate':
        report(registry())
    elif not args.folder or (args.mode=='restore' and not args.out):
        parser.error('Provide a pack directory and, for restore, a new --out directory')
    elif args.mode=='pack':
        pack(args.folder)
    else:
        restore(args.folder,args.out if args.mode=='restore' else None,args.root)

