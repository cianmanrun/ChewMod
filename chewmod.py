"""Map the original inscription dependencies to the ChewMod presentation."""
from pathlib import Path
import json
from project_files import ROUTES, FILES, articles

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
    OVERRIDES[key] = '\n'.join((WEB/f).read_text(encoding='utf8') for f in files)

nav, docs = articles()
OVERRIDES[ENTRY] = OVERRIDES[ENTRY].replace('{{CHAPTERS}}', nav).replace('{{ARCHIVE}}', docs)
OVERRIDES[ROUTES['archive']] = '''<!doctype html><html lang="en"><meta charset="utf-8">
<title>ChewMod archive</title><meta http-equiv="refresh" content="0; url=/content/'''+ENTRY+'''#archive-index">
<a href="/content/'''+ENTRY+'''#archive-index">ChewMod archive</a></html>'''
PUBLIC = {'genesis.bin':'application/octet-stream', 'herd.webp':'image/webp', 'logo.png':'image/png', 'brand.css':'text/css; charset=utf-8'}
def source(key):
    if key in OVERRIDES:
        return OVERRIDES[key]
    text = (ROOT/'site'/'content'/key).read_text(encoding='utf8')
    if TYPES[key].startswith('text/html'):
        text = text.replace('<title>BAWK</title>', '<title>ChewMod</title>')
        text = text.replace('Reading fragment…', 'Reading ChewMod fragment…')
        text = text.replace('<b>BAWK</b>', '<b>ChewMod</b>')
        text = text.replace('<meta charset', '<link rel="icon" href="/chewmod/logo.png"><meta charset',1)
    return text

def directory():
    text = (ROOT/'site/directory.html').read_text(encoding='utf8').replace('BAWK','ChewMod')
    top = text[:text.index('<p>')]
    links = ' · '.join(f'<a href="/content/{ENTRY}#archive-{k}">{label}</a>' for k,label in [
        ('index','Overview'),('model','Model'),('herd','Herd guide'),('privacy','Privacy'),
        ('setup','Local setup'),('files','Project files')])
    return top+'<p><a href="/">Terminal</a> · '+links+'</p>'+text[text.index('<h2>1,000 model fragments'):]
