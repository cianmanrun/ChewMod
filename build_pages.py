"""Build ChewMod with path-prefixed links. Preserve original model and archive bytes."""
import argparse
import chewmod
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
TYPES = json.loads((ROOT / "content-types.json").read_bytes())
ROUTES = json.loads((ROOT / "routes.json").read_bytes())
EXT = {
    "text/html": "html", "text/javascript": "js", "text/css": "css",
    "application/octet-stream": "bin", "application/json": "json",
    "text/plain": "txt", "image/jpeg": "jpg", "image/png": "png",
    "image/gif": "gif", "image/svg+xml": "svg", "font/woff": "woff",
}
SUFFIX = {k: EXT[v.split(";")[0]] for k, v in TYPES.items()}
ID = r"[0-9a-f]{64}i[0-9]+"
ASSET = re.compile("/content/(" + ID + ")")

def adapt(source, prefix):
    source = source.replace("/chewmod/", prefix+"/chewmod/")
    source = ASSET.sub(lambda m: prefix + m[0] + "." + SUFFIX[m[1]], source)
    source = source.replace('return (e ? "/r/undelegated-content/" : "/content/") + t;', 'return __bawkFile(t,e);')
    source = source.replace('fetch("/content/" + e,', 'fetch(__bawkFile(e),')
    source = source.replace('parseFromString(a[s], "text/html")','parseFromString(__bawkLinks(a[s]),"text/html")')
    # JS loads two different byte streams for the same inscription ID. A bird
    # viewer is HTML; the corresponding undelegated fragment is a binary file.
    source = source.replace('return(e?"/r/undelegated-content/":"/content/")+t',
                            'return __bawkFile(t,e)')
    source = source.replace('fetch("/content/"+e,', 'fetch(__bawkFile(e),')
    source = source.replace('location.pathname.split("/").pop()',
                            'location.pathname.split("/").pop().replace(/\\.html$/,"")')
    # Rewrite links in the archive only after the original gzip payload has
    # passed the application's built-in integrity checks.
    for expression in ('a[s]', 's'):
        source = source.replace('parseFromString('+expression+',"text/html")',
                                'parseFromString(__bawkLinks('+expression+'),"text/html")')
    if '__bawkFile(' in source or '__bawkLinks(' in source:
        # Shared by static pages and their renderer workers.
        rare = {k:v for k,v in SUFFIX.items() if v != 'html'}
        prelude = '''var __bawkFile = (function(){
  const suffix = '''+json.dumps(rare,separators=(',',':'))+''';
  const prefix = '''+json.dumps(prefix)+''';
  return function(id, raw){
    return raw ? prefix+"/r/undelegated-content/"+id+".bin" :
      prefix+"/content/"+id+"."+(suffix[id]||"html");
  };
})();
function __bawkLinks(html){
  return html.replace(/\\/content\\/([a-f0-9]{64}i[0-9]+)/g, function(_, id){return __bawkFile(id)});
}
'''
        source = prelude + source
    return source

def build(prefix, out):
    if not re.fullmatch(r'(?:/[a-zA-Z0-9_.-]+)*',prefix) or '..' in prefix:
        raise ValueError("Expected a project path such as /ChewMod")
    out.mkdir(exist_ok=True, parents=True)
    if any(out.iterdir()):
        raise ValueError("Use a new, empty build directory")
    (out/'content').mkdir()
    (out/'chewmod').mkdir()
    for name, data in chewmod.FILES.items():
        (out/'chewmod'/name).write_bytes(data)
    for name in chewmod.PUBLIC:
        shutil.copyfile(chewmod.WEB/name, out/'chewmod'/name)
    for key, ext in SUFFIX.items():
        src=SITE/'content'/key
        dst=out/'content'/(key+'.'+ext)
        if ext in ('html','css','js'):
            dst.write_text(adapt(chewmod.source(key), prefix),encoding='utf8',newline='\n')
        else:
            shutil.copyfile(src,dst)
    raw=out/'r'/'undelegated-content'
    raw.mkdir(parents=True)
    manifest=json.loads((SITE/'content'/ROUTES['manifest']).read_bytes())
    for key in manifest['ids']:
        shutil.copyfile(SITE/'r'/'undelegated-content'/key,raw/(key+'.bin'))
    shutil.copyfile(out/'content'/(ROUTES['entry']+'.html'),out/'index.html')
    directory=adapt(chewmod.directory(),prefix)
    (out/'directory.html').write_text(directory.replace('href="/"','href="'+prefix+'/"'),encoding='utf8')
    (out/'.nojekyll').touch()
    print('Published',len(SUFFIX),'resources and',len(manifest['ids']),'model pieces to',out)

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--base',default='/ChewMod')
    parser.add_argument('--out',default='_site',type=Path)
    args=parser.parse_args()
    build(args.base.rstrip('/'),args.out)
