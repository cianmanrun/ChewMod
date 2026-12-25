"""Generate the same project documents and downloadable files for Pages and localhost."""
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib
import json
import re
import zec_pack

ROOT = Path(__file__).resolve().parent
WEB = ROOT/'web'
ROUTES = json.loads((ROOT/'routes.json').read_bytes())
CONTENT = ROOT/'site'/'content'
MODEL = json.loads((CONTENT/ROUTES['manifest']).read_bytes())
PINS = json.loads((CONTENT/MODEL['pin']).read_bytes())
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

index = {k:MODEL[k] for k in ('repo','revision','file','size','sha256','conversion')}
index['project'] = 'ChewMod'
index['fragments'] = [dict(serial=i+1, id=ref, sha256=PINS['pieces'][i],
                            packedBytes=PINS['sizes'][i])
                      for i,ref in enumerate(MODEL['ids'])]
index['recovery'] = [dict(group=i+1,id=ref,sha256=PINS['repair'][i])
                     for i,ref in enumerate(MODEL['repairs'])]
add('chewmod-model.json', 'Model manifest',
    'Check the exact checkpoint, the complete model digest and the fingerprints of all 1,000 unpacked fragments and 32 recovery pieces. The weights are downloaded separately in Terminal.',
    json.dumps(index, indent=2).encode())
add('chewmod-herd.zip', 'Offline Herd',
    'Unzip the folder and open index.html. Look up any of the 1,000 giraffes, rotate the portrait and save a PNG without a network connection. The renderer source is included.',
    pack({'index.html':'web/studio.html','giraffe.js':'web/giraffe.js','renderer.js':'web/renderer.js','NOTICES.txt':'NOTICES.txt'}))
sources = ['web/'+n for n in ('index.html','terminal.js','archive.html','archive.js','studio.html','brand.css','giraffe.js','renderer.js','herd.js','viewer.js','herd.webp','logo.png')]
registry = zec_pack.registry()
add('chewmod-zec.zip', 'Zcash preparation kit',
    'Inspect the offline registry, reproduce the 512-byte memo layout and verify recovered fragments. The kit includes a Python codec and the data format. It contains no transactions or wallet keys.',
    pack({'zec_pack.py':'zec_pack.py','FORMAT.md':'ZCASH.md','registry.json':'web/registry.json'}))
sources += ['web/trait-codes.json','web/registry.json','zec_pack.py','ZCASH.md','test_zec_pack.py','README.md','NOTICES.txt','render-herd.mjs','chewmod.py','project_files.py','verify.py','server.py','build_pages.py','routes.json','content-types.json']
add('chewmod-source.zip', 'ChewMod source snapshot',
    'Read the terminal, portrait generator, local server and build scripts from this release. This compact source package excludes the model, runtime binaries and other large dependencies. Clone the full repository to run the terminal.',
    pack({n:n for n in sources}))

def articles():
    body = (WEB/'archive.html').read_text(encoding='utf8')
    nav = ''.join(f'<li><a href="#archive-{slug}"><svg aria-hidden="true"><use href="#page"/></svg>{title}</a></li>'
                  for slug,title in re.findall(r'<article id="archive-(\w+)" hidden data-title="([^"]+)">', body))
    sections = []
    body=body.replace('{{ROOT}}',registry['rootPayloadHex'])
    for name, data in FILES.items():
        title, desc = LABELS[name]
        digest = hashlib.sha256(data).hexdigest()
        sections.append(f'''<section data-search="download {name}">
<small>{name} · {len(data):,} bytes</small><h2>{title}</h2><p>{desc}</p>
<div class="fileActions"><button data-key="{name}" data-sha="{digest}" data-size="{len(data)}">Verify and download</button>
<details><summary>SHA-256</summary><code class="digest">{digest}</code></details></div><div class="fileStatus" role="status"></div></section>''')
    return nav,body.replace('{{DIGEST}}', MODEL['sha256']).replace('{{DOWNLOADS}}',''.join(sections))

