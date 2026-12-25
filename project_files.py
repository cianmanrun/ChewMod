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
receipts = json.loads((ROOT/'publication/receipts.json').read_bytes())
confirmed = 0
by_serial = {}
seen_ids = set()
for receipt in receipts:
    first,last = receipt['first'],receipt['last']
    if (receipt['txid'] in seen_ids
            or not all(re.fullmatch('[0-9a-f]{64}', receipt[name]) for name in ('block', 'rawSha256'))
            or receipt['height'] < 1 or receipt['feeZat'] != (last-first+2)*1000
            or first != confirmed+1 or last != min(first+31,1000) or last < first
            or receipt['network'] != 'Zcash mainnet' or not re.fullmatch('[0-9a-f]{64}',receipt['txid'])
            or hashlib.sha256(data[(first-1)*512:last*512]).hexdigest() != receipt['batchSha256']):
        raise ValueError('Unexpected publication receipt')
    seen_ids.add(receipt['txid'])
    confirmed = last
    by_serial.update(dict.fromkeys(range(first,last+1),receipt['txid']))
def render_status(text):
    values = {
        'PUBLISHED': f'{confirmed:,}',
        'COUNT': str(len(receipts)),
        'BYTES': f'{confirmed * 512:,}',
        'FEES': f"{sum(r['feeZat'] for r in receipts) / 100000000:.5f}",
        'RESTORE': ('All 1,000 records can be recovered from Zcash.' if confirmed == 1000
                    else 'Full on-chain recovery requires all 1,000 records. The website has the complete archive.'),
    }
    for name, value in values.items():
        text = text.replace('{{' + name + '}}', value)
    return text


FILES['txids.txt'] = ''.join(r['txid'] + '\n' for r in receipts).encode()
FILES['receipts.json'] = (ROOT/'publication/receipts.json').read_bytes()
index = dict(project='ChewMod', model='TinyStories 260K', format='CW3', network='Zcash', status='partial' if confirmed<1000 else 'complete', publishedRecords=confirmed, receipts=receipts,
             sha256=hashlib.sha256(data).hexdigest(), size=len(data), file='genesis.bin',
             ggufSha256='1cbdaf9a728c25a4226bf2861b8978ee9c5b780dace781921791f1155a19e9c4',
             advanced=dict(model='Gemma 3 270M IT', sha256=records[0][-32:].hex(),included=False),
             batches=32, fragments=[dict(serial=i+1,id=ref,sha256=hashlib.sha256(records[i]).hexdigest(),
             traits=records[i][6:10].hex(), packedBytes=512, txid=by_serial.get(i+1)) for i,ref in enumerate(MODEL['ids'])])
add('chewmod-model.json','Genesis manifest',
    'Check the 1,000 record fingerprints, trait codes, recovered GGUF and independent Gemma digest. IDs are local portrait routes. Only records with a transaction ID have been published to Zcash.',
    json.dumps(index,indent=2).encode())
add('chewmod-herd.zip', 'Offline Herd',
    'Unzip the folder and open index.html. Look up any of the 1,000 giraffes, rotate the portrait and save a PNG without a network connection. The renderer source is included.',
    pack({'index.html':'web/studio.html','giraffe.js':'web/giraffe.js','renderer.js':'web/renderer.js','NOTICES.txt':'NOTICES.txt'}))
sources = ['web/'+n for n in ('index.html','terminal.js','archive.html','archive.js','studio.html','brand.css','dusk.css','savanna.png','plex.ttf','plex-license.txt','giraffe.js','renderer.js','herd.js','viewer.js','herd.webp','logo.png')]
add('chewmod-zec.zip', 'Genesis recovery kit',
    'Rebuild the full TinyStories model and all portraits offline. Includes the actual 1,000 records, a standalone Python decoder and the public Sapling viewing key.',
    pack({'genesis.bin':'web/genesis.bin','recover_genesis.py':'recover_genesis.py','FORMAT.md':'ZCASH.md','receipts.json':'publication/receipts.json','reader.ivk':'publication/reader.ivk'}))
sources += ['web/trait-codes.json','web/brains.js','web/fragment.js','recover_genesis.py','publication/restore.py','publication/restore_light.py','publication/requirements-light.txt','publication/receipts.json','publication/verify_published.py','publication/check_chain.py','publication/src/main.rs','publication/src/batch.rs','publication/Cargo.lock','publication/Cargo.toml','publication/reader.ivk','ZCASH.md','test_zec_pack.py','test_public_site.py','README.md','NOTICES.txt','render-herd.mjs','chewmod.py','project_files.py','verify.py','server.py','build_pages.py','routes.json','content-types.json']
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
    rows=[]
    for r in receipts:
        rows.append(f"""<details class="receipt" data-start="{r['first']}" data-end="{r['last']}"{' open' if r['first']==1 else ''}>
<summary>#{r['first']:04d}–#{r['last']:04d} <small>Block {r['height']:,}</small></summary>
<div class="receiptBody">
<p>{r['last']-r['first']+1} Sapling memos · {r['feeZat']/100000000:.5f} ZEC network fee</p>
<small>TRANSACTION ID</small><code class="digest">{r['txid']}</code>
<p><a href="https://blockchair.com/zcash/transaction/{r['txid']}" target="_blank" rel="noreferrer">View transaction</a> · <a href="/chewmod/receipts.json" target="_blank" rel="noopener">Receipt JSON</a></p>
<small>BATCH SHA-256</small><code class="digest">{r['batchSha256']}</code>
<button type="button" data-batch="{r['batchSha256']}" data-first="{r['first']}" data-last="{r['last']}">Check local record bytes</button>
<div class="fileStatus" role="status"></div></div></details>""")
    body=render_status(body.replace('{{RECEIPTS}}',''.join(rows)))
    for name in ('chewmod-zec.zip','chewmod-model.json','chewmod-herd.zip','chewmod-source.zip'):
        data=FILES[name]
        title, desc = LABELS[name]
        digest = hashlib.sha256(data).hexdigest()
        sections.append(f'''<section data-search="download {name}">
<small>{name} · {len(data):,} bytes</small><h2>{title}</h2><p>{desc}</p>
<div class="fileActions"><button data-key="{name}" data-sha="{digest}" data-size="{len(data)}">Verify and download</button>
<details><summary>SHA-256</summary><code class="digest">{digest}</code></details></div><div class="fileStatus" role="status"></div></section>''')
    return nav,body.replace('{{DIGEST}}', index['ggufSha256']).replace('{{DOWNLOADS}}',''.join(sections))
