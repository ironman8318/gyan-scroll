import json,sys,os,base64,math,subprocess,http.server,threading
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
part,of=int(sys.argv[1]),int(sys.argv[2]); jobs=[]
T=lambda n:f't_{n}.json' if len(n)>1 else f't{n}.json'
for n in ('1','forgetting-curve','rule-of-72','planning-fallacy','bystander-effect','cost-in-life'):
    fr=int(json.load(open(T(n)))['dur']*30); jobs+=[(n,a,min(a+240,fr)) for a in range(0,fr,240)]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.goto(f'http://127.0.0.1:{srv.server_port}/s.html'); cur=0
    for n,a,z in jobs[part::of]:
        f=f'seg/{n}_{a:05d}.mp4'
        if os.path.exists(f): continue
        g.evaluate('([n,d])=>load(n,d)',[n,json.load(open(T(n)))])
        x=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','20','-preset','veryfast','-threads','1',f+'.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(a,z): x.stdin.write(base64.b64decode(g.evaluate('([n,t])=>frame(n,t)',[n,i/30])))
        x.stdin.close()
        if x.wait()==0: os.rename(f+'.tmp.mp4',f); print(f,flush=True)
