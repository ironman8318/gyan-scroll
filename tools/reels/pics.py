import base64,http.server,threading,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
N="argue road prize blow hold giveup sun warm off nag ask signs fox-see fox-jump fox-again fox-sour fox-same letter heart ladder crow-find crow-reach crow-push crow-stones crow-one crow-ten crow-many crow-drink rook-lab rook-win".split()
os.makedirs('pics',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.goto(f'http://127.0.0.1:{srv.server_port}/s.html'); g.evaluate("load(1,{lines:[],env:[]})"); g.wait_for_timeout(300)
    o=Image.new('RGB',(10*216,3*226),'#888')
    for i,n in enumerate(N):
        d=base64.b64decode(g.evaluate('n=>still(n)',n)); open(f'pics/{n}.webp','wb').write(d); o.paste(Image.open(io.BytesIO(d)).resize((212,220)),(i%10*216,i//10*226))
    o.save('pics.png')
