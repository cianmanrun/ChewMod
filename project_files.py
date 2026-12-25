"""Generate the same project documents and downloadable files for Pages and localhost."""
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib
import json
import re


ROOT = Path(__file__).resolve().parent
WEB = ROOT/'web'
ROUTES = json.loads((ROOT/'routes.json').read_bytes())
CONTENT = ROOT/'site'/'content'
MODEL = json.loads((CONTENT/ROUTES['manifest']).read_bytes())
FILES = {}
LABELS = {}

def add(filename, title, description, data):
    FILES[filename] = data
    LABELS[filename] = (title, description)

def pack(paths):
    output = BytesIO()
    with ZipFile(output, 'w') as z:
        for filename, path in paths.items():
            info = ZipInfo('ChewMod/'+filename)
            info.compress_type = ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            z.writestr(info, (ROOT/path).read_bytes())
    return output.getvalue()

data = (WEB/'genesis.bin').read_bytes()
records = [data[i:i+512] for i in range(0,len(data),512)]
index = dict(project='ChewMod', model='TinyStories 260K', format='CW3', network='Zcash', status='prepared',
             sha256=hashlib.sha256(data).hexdigest(), size=len(data), file='genesis.bin',
             ggufSha256='1cbdaf9a728c25a4226bf2861b8978ee9c5b780dace781921791f1155a19e9c4',
             advanced=dict(model='Gemma 3 270M IT', sha256=records[0][-32:].hex(),included=False),
             batches=32, fragments=[dict(serial=i+1,id=ref,sha256=hashlib.sha256(records[i]).hexdigest(),
             traits=records[i][6:10].hex(), packedBytes=512) for i,ref in enumerate(MODEL['ids'])])
add('chewmod-model.json','Genesis manifest',
    'Check the 1,000 record fingerprints, trait codes, recovered GGUF and independent Gemma digest. IDs are local portrait routes. No transactions have been published.',
    json.dumps(index,indent=2).encode())
add('chewmod-herd.zip', 'Offline Herd',
    'Unzip the folder and open index.html. Look up any of the 1,000 giraffes, rotate the portrait and save a PNG without a network connection. The renderer source is included.',
    pack({'index.html':'web/studio.html','giraffe.js':'web/giraffe.js','renderer.js':'web/renderer.js','NOTICES.txt':'NOTICES.txt'}))
sources = ['web/'+n for n in ('index.html','terminal.js','archive.html','archive.js','studio.html','brand.css','giraffe.js','renderer.js','herd.js','viewer.js','herd.webp','logo.png')]
add('chewmod-zec.zip', 'Genesis recovery kit',
    'Rebuild the full TinyStories model and all portraits offline. Includes the actual 1,000 records, a standalone Python decoder and the public Sapling viewing key.',
    pack({'genesis.bin':'web/genesis.bin','recover_genesis.py':'recover_genesis.py','FORMAT.md':'ZCASH.md','reader.ivk':'publication/reader.ivk'}))
sources += ['web/trait-codes.json','web/brains.js','web/fragment.js','recover_genesis.py','publication/restore.py','publication/check_chain.py','publication/src/main.rs','publication/src/batch.rs','publication/Cargo.lock','publication/Cargo.toml','publication/reader.ivk','ZCASH.md','test_zec_pack.py','test_public_site.py','README.md','NOTICES.txt','render-herd.mjs','chewmod.py','project_files.py','verify.py','server.py','build_pages.py','routes.json','content-types.json']
add('chewmod-source.zip', 'ChewMod source snapshot',
    'Read the terminal, portrait generator, local server and build scripts from this release. This compact source package excludes the model, runtime binaries and other large dependencies. Clone the full repository to run the terminal.',
    pack({n:n for n in sources}))

FILES['notices.txt'] = (ROOT/'NOTICES.txt').read_bytes()

def articles():
    body = (WEB/'archive.html').read_text(encoding='utf8')
    nav = ''.join(f'<li><a href="#archive-{slug}"><svg aria-hidden="true"><use href="#page"/></svg>{title}</a></li>'
                  for slug,title in re.findall(r'<article id="archive-(\w+)" hidden data-title="([^"]+)">', body))
    sections = []
    body=body.replace('{{ROOT}}',index['sha256'])
    for name in ('chewmod-zec.zip','chewmod-model.json','chewmod-herd.zip','chewmod-source.zip'):
        data=FILES[name]
        title, desc = LABELS[name]
        digest = hashlib.sha256(data).hexdigest()
        sections.append(f'''<section data-search="download {name}">
<small>{name} · {len(data):,} bytes</small><h2>{title}</h2><p>{desc}</p>
<div class="fileActions"><button data-key="{name}" data-sha="{digest}" data-size="{len(data)}">Verify and download</button>
<details><summary>SHA-256</summary><code class="digest">{digest}</code></details></div><div class="fileStatus" role="status"></div></section>''')
    return nav,body.replace('{{DIGEST}}', index['ggufSha256']).replace('{{DOWNLOADS}}',''.join(sections))

