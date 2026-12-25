"""Map the original inscription dependencies to the ChewMod presentation."""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
WEB = ROOT/'web'
TYPES = json.loads((ROOT/'content-types.json').read_bytes())
ENTRY = json.loads((ROOT/'routes.json').read_bytes())['entry']
names = {
    ENTRY: ('index.html',),
    'c2a85d': ('terminal.js',),
    'd0fd29': ('giraffe.js','renderer.js'),
    'ddef40': ('herd.js',),
    '9f4e5d': ('viewer.js',),
}
OVERRIDES = {}
for prefix, files in names.items():
    key, = [k for k in TYPES if k.startswith(prefix)]
    OVERRIDES[key] = '\n'.join((WEB/f).read_text(encoding='utf8') for f in files)

PUBLIC = {'herd.webp':'image/webp', 'logo.png':'image/png', 'brand.css':'text/css; charset=utf-8'}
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
    return (ROOT/'site/directory.html').read_text(encoding='utf8').replace('BAWK','ChewMod').replace('Noshi · Litecoin edition / local contents','Zcash edition / contents').replace('>Flock<','>Herd<')

