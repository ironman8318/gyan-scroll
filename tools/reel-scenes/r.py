from playwright.sync_api import sync_playwright
import base64,re
sh=open('shapes.js').read(); art=open('../nat/art.js').read()
i=art.index('const FOX='); j=art.index('const BR='); shapes=art[i:j]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.set_content('<p>'); g.add_script_tag(content=shapes+open('film.js').read())
    for n in ['valley','tree','dusk','vine','grapes','tail','body','head','eye','shut','front1','front2']:
        d=base64.b64decode(g.evaluate('n=>make(n)',n).split(',')[1]); open(n+'.webp','wb').write(d); print(n,len(d)//1024,end='KB ')
    # quick composite to look at
    im=lambda n,x,y,s=1,r=0,o='0 0':f'<img src="data:image/webp;base64,{base64.b64encode(open(n+".webp","rb").read()).decode()}" style="position:absolute;left:{x}px;top:{y}px;transform-origin:{o};transform:rotate({r}deg) scale({s})">'
    A=im('valley',0,0)+im('tree',-60,50,1,0,'390px 690px'); 
    F=im('dusk',0,0)+f'<div style="position:absolute;left:-6px;top:252px;transform-origin:0 0;transform:scale(.81)">'+im('tail',20,330)+im('body',210,210)+f'<div style="position:absolute;left:346px;top:82px;transform-origin:100px 150px;transform:rotate(-27deg)">'+im('head',0,0)+im('eye',0,0)+'</div></div>'+im('grapes',520,150)+im('vine',0,110)
    for k,h in [('A',A),('F',F)]:
        g=b.new_page(viewport={'width':780,'height':800}); g.set_content(f'<body style="margin:0;overflow:hidden">{h}'); g.wait_for_timeout(300); g.screenshot(path=k+'.png')
