"""ChewMod local terminal, Python 3.10+."""
import chewmod
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit
from urllib.request import urlopen
import argparse,json,re,webbrowser,sys
base=Path(__file__).resolve().parent
site=base/'site'
types=json.loads((base/'content-types.json').read_bytes())
routes=json.loads((base/'routes.json').read_bytes())
parser=argparse.ArgumentParser()
parser.add_argument('--open',action='store_true')
parser.add_argument('--port',type=int,default=4386)
args=parser.parse_args()
home='http://127.0.0.1:'+str(args.port)+'/'
class Local(BaseHTTPRequestHandler):
 def log_message(self,*a):pass
 def send(self,data,mime,cache=False):
  self.send_response(200)
  self.send_header('Content-Type',mime)
  self.send_header('Content-Length',str(len(data)))
  self.send_header('Cache-Control','public, max-age=31536000, immutable' if cache else 'no-cache')
  self.send_header('X-Content-Type-Options','nosniff')
  self.send_header('Referrer-Policy','no-referrer')
  self.end_headers()
  if self.command!='HEAD':
   try:self.wfile.write(data)
   except (BrokenPipeError,ConnectionResetError,ConnectionAbortedError):pass
 def do_HEAD(self):self.do_GET()
 def do_GET(self):
  if self.headers.get('Host') not in ['127.0.0.1:'+str(args.port),'localhost:'+str(args.port)]:return self.send_error(403)
  key=urlsplit(self.path).path
  if key=='/__status':return self.send(json.dumps({'project':'ChewMod','entry':routes['entry'],'content':len(chewmod.ACTIVE)}).encode(),'application/json')
  if key=='/favicon.ico':
   self.send_response(204);self.end_headers();return
  if key.startswith('/chewmod/') and key[9:] in chewmod.FILES:
   return self.send(chewmod.FILES[key[9:]],'application/json' if key.endswith('.json') else 'text/plain; charset=utf-8' if key.endswith('.txt') else 'application/zip')
  if key=='/archive':
   self.send_response(302);self.send_header('Location','/#archive-index');self.end_headers();return
  if key.startswith('/chewmod/') and key[9:] in chewmod.PUBLIC:
   return self.send((chewmod.WEB/key[9:]).read_bytes(),chewmod.PUBLIC[key[9:]])
  if key in ('/','/index.html','/directory.html'):
   return self.send((chewmod.directory() if key=='/directory.html' else chewmod.source(chewmod.ENTRY)).encode(),'text/html; charset=utf-8')
  if key=='/flock':
   self.send_response(302);self.send_header('Location','/content/'+routes[key[1:]]);self.end_headers();return
  match=re.fullmatch('/(content|r/undelegated-content)/([0-9a-f]{64}i[0-9]+)',key)
  if match and match[1]=='content' and match[2] in chewmod.ACTIVE:
   if match[1]=='content' and (match[2] in chewmod.OVERRIDES or types[match[2]].startswith('text/html')):
    return self.send(chewmod.source(match[2]).encode(),types[match[2]])
   path=site/match[1]/match[2]
   if path.is_file():return self.send(path.read_bytes(),types[match[2]] if match[1]=='content' else 'application/octet-stream',True)
  self.send_error(404)
class Server(ThreadingHTTPServer):
 request_queue_size=80
try:server=Server(('127.0.0.1',args.port),Local)
except OSError:
 with urlopen(home+'__status',timeout=3) as res:
  if json.load(res).get('project')!='ChewMod':raise
 if args.open:webbrowser.open(home)
 sys.exit(0)
print('ChewMod | '+home+' | Ctrl+C to stop',flush=True)
if args.open:webbrowser.open(home)
try:server.serve_forever()
except KeyboardInterrupt:pass
finally:server.server_close()
