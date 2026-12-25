"""Map the original inscription dependencies to the ChewMod presentation."""
from pathlib import Path
import json
import re
from project_files import ROUTES, FILES, MODEL, articles, render_status, confirmed

ROOT = Path(__file__).resolve().parent
WEB = ROOT/'web'
TYPES = json.loads((ROOT/'content-types.json').read_bytes())
ENTRY = json.loads((ROOT/'routes.json').read_bytes())['entry']
names = {
    ENTRY: ('index.html',),
    'c2a85d': ('brains.js','terminal.js','archive.js'),
    'd0fd29': ('giraffe.js','renderer.js'),
    'ddef40': ('brains.js','herd.js'),
    'b9a4': ('brains.js','fragment.js'),
    '9f4e5d': ('viewer.js',),
}
OVERRIDES = {}
for prefix, files in names.items():
    key, = [k for k in TYPES if k.startswith(prefix)]
    OVERRIDES[key] = render_status('\n'.join((WEB/f).read_text(encoding='utf8') for f in files))

nav, docs = articles()
OVERRIDES[ENTRY] = OVERRIDES[ENTRY].replace('{{CHAPTERS}}', nav).replace('{{ARCHIVE}}', docs)
OVERRIDES[ROUTES['archive']] = '''<!doctype html><html lang="en"><meta charset="utf-8">
<title>ChewMod archive</title><meta http-equiv="refresh" content="0; url=/content/'''+ENTRY+'''#archive-index">
<a href="/content/'''+ENTRY+'''#archive-index">ChewMod archive</a></html>'''
PUBLIC = {'plex.ttf':'font/ttf', 'plex-license.txt':'text/plain; charset=utf-8', 'savanna.png':'image/png', 'dusk.css':'text/css; charset=utf-8', 'genesis.bin':'application/octet-stream', 'herd.webp':'image/webp', 'logo.png':'image/png', 'brand.css':'text/css; charset=utf-8'}
# Publish only the live site, its runtime, portrait routes and credits.
# Historical data remains in the git tree for provenance and verification.
license_key, = [k for k in TYPES if k.startswith("a65e0dd")]
OVERRIDES[license_key]=FILES['notices.txt'].decode('utf8')
ACTIVE = set(OVERRIDES) | set(MODEL['ids']) | {ROUTES['flock']}
ACTIVE.update(k for asset in MODEL['runtime'] for k in asset['parts'])
for document in OVERRIDES.values():
    ACTIVE.update(re.findall(r'/content/([a-f0-9]{64}i[0-9]+)', document))
assert ACTIVE.issubset(TYPES)

def source(key):
    if key in OVERRIDES:
        return OVERRIDES[key]
    text = (ROOT/'site'/'content'/key).read_text(encoding='utf8')
    if TYPES[key].startswith('text/html'):
        text = re.sub(' data-(pins|hash)="[^"]+"', '', text)
        text = text.replace('<title>BAWK</title>', '<title>ChewMod</title>')
        text = text.replace('Reading fragment…', 'Reading ChewMod fragment…')
        text = text.replace('<b>BAWK</b>', '<b>ChewMod</b>')
        text = text.replace('<meta charset', '<link rel="icon" href="/chewmod/logo.png"><meta charset',1)
    return text

def directory():
    text = (ROOT/'site/directory.html').read_text(encoding='utf8').replace('BAWK','ChewMod')
    top = text[:text.index('<p>')].replace('v0.1.0','v0.3.0').replace('Offline directory','Genesis directory')
    top = top.replace('color:#c62614','color:#80560a').replace('</style>', '.birds a:hover{background:#ffcd59;color:#111} .birds a:focus-visible{outline:2px solid #111} a{display:inline-block}</style><link rel="icon" href="/chewmod/logo.png">')
    links = ' · '.join(f'<a href="/content/{ENTRY}#archive-{k}">{label}</a>' for k,label in [
        ('index','Overview'),('model','Model'),('zcash','Zcash receipts'),('herd','Herd guide'),('privacy','Privacy'),
        ('setup','Local setup'),('files','Project files')])
    return top+'<p><a href="/">Terminal</a> · '+links+'</p><h2>1,000 Genesis records</h2><p>Each giraffe represents one 512-byte record. Open a portrait and choose View data to inspect its bytes. Zcash mainnet receipts cover '+format(confirmed,',')+' of 1,000 records. All 1,000 are available from this site.</p>'+text[text.index('</h2>',text.index('<h2>1,000 model fragments'))+5:]
