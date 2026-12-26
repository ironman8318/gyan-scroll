from playwright.sync_api import sync_playwright
import base64,os
art=open('../nat/art.js').read(); shapes=art[art.index('const FOX='):art.index('const BR=')]
N=['street','car','sign','cabin','wheel','red','calm','lid','brow']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e))
    f='../fonts/node_modules/@fontsource/alegreya-sans/files/alegreya-sans-latin-700-normal.woff2'
    g.set_content('<style>@font-face{font-family:"Alegreya Sans";font-weight:700;src:url(data:font/woff2;base64,'+base64.b64encode(open(f,'rb').read()).decode()+')}</style><p style="font:700 20px Alegreya Sans">x'); g.wait_for_timeout(300); g.add_script_tag(content=shapes+open('film.js').read()+open('drive.js').read())
    for n in N:
        d=base64.b64decode(g.evaluate('n=>make(n)',n).split(',')[1]); open(n+'.webp','wb').write(d); print(n,len(d)//1024,end='KB ')
    im=lambda n,x,y,st='':f'<img src="data:image/webp;base64,{base64.b64encode(open(n+".webp","rb").read()).decode()}" style="position:absolute;left:{x}px;top:{y}px;{st}">'
    for k,L in [('D1','red'),('D2','calm')]:
        h=im('street',0,0)+(im('car',96,372,'transform:scale(.84);transform-origin:0 0') if L=='red' else im('sign',168,196,'transform:scale(.7);transform-origin:0 0'))+im('cabin',0,0)+im('wheel',-60,520)+im(L,0,0)+im('brow',0,0,'transform:rotate(-7deg) translate(2px,5px);transform-origin:430px 300px' if L=='red' else 'transform:translateY(-4px)')
        g=b.new_page(viewport={'width':780,'height':800}); g.set_content(f'<body style="margin:0;overflow:hidden">{h}'); g.wait_for_timeout(300); g.screenshot(path=k+'.png')
