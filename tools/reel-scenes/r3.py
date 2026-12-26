from playwright.sync_api import sync_playwright
import base64
art=open('../nat/art.js').read(); shapes=art[art.index('const FOX='):art.index('const BR=')]
N=['valleyT','duskT','cabinT','redT','calmT','rain']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.set_content('<p>x')
    g.add_script_tag(content=shapes+open('film.js').read()+open('drive.js').read()+open('tall.js').read())
    for n in N:
        d=base64.b64decode(g.evaluate('n=>out[n]().toDataURL("image/webp",.82)',n).split(',')[1]); open('up/f-'+n+'.webp','wb').write(d); print(n,len(d)//1024,end='KB ')
