import re
P='/tmp/claude-0/s/025216679066/scratchpad/ui/canvas/project/'
ID=dict(valley='11a139b36f6a2d7ebcf2456120af731c',tree='5c57fa0e4be0832ce636d37c29f070e2',dusk='aeba33b63b46846a6c0e73ad1fc727c7',vine='4f7f174496d3547ef5423359ddc18ae1',grapes='c21edfca7897465fa5f8df99a447e292',tail='89abe8a7f5d77a00873593d5a964d02a',body='0c7f2d312ddd7b0f4dcad64c74e1a734',head='a29217518ef077d32b481378be4f2d3f',eye='b60fd9e1e07faeedd783eed9a6408886',shut='6ce807475b32bcf6f2d09cebc0cb0f18',front1='b419bed6f40bde46ec80137c632e4aad',front2='5d6acd5096c3683b845535f66ef7fded')
im=lambda n,w,h,x,y,st='': f'<img src="/_blob/{ID[n]}" alt="" style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; max-width: none; {st}">'
mist='<div style="position: absolute; left: -200px; top: %spx; width: 1180px; height: 90px; background: radial-gradient(closest-side, rgba(255,246,222,%s), rgba(255,246,222,0)); animation: mist 14s ease-in-out infinite alternate"></div>'
rule=lambda y,x,t,st='': f'<div style="position: absolute; left: {x}px; right: 28px; top: {y}px; border-top: 2px solid rgba(46,42,38,0.55); text-align: right; font-size: 42px; line-height: 1.1; padding-top: 4px; color: #2e2a26; {st}">{t}</div>'
valley=im('valley',780,800,0,0)+mist%(520,'0.55')+rule(196,520,'₹2,000','opacity: {{ top }}; transition: opacity 0.8s ease 0.8s')+rule(468,470,'₹1,000','opacity: {{ low }}; transition: opacity 0.5s ease')+'<div style="position: absolute; left: 0; top: 50px; width: 780px; height: 700px; transform-origin: 390px 694px; transform: {{ grow }}; transition: transform 2.6s cubic-bezier(0.3, 0.1, 0.2, 1)">'+im('tree',780,700,0,0,'transform-origin: 390px 694px; animation: sway 6s ease-in-out infinite alternate')+'</div>'+im('front1',780,120,0,686)
fox='<div style="position: absolute; left: -6px; top: 252px; width: 780px; height: 700px; transform-origin: 0 0; transform: scale(0.81)">'+im('tail',300,300,20,330,'transform-origin: 236px 206px; animation: tail 4.4s ease-in-out infinite alternate')+im('body',320,420,210,210,'transform-origin: 130px 394px; animation: breathe 3.6s ease-in-out infinite alternate')+'<div style="position: absolute; left: 346px; top: 82px; width: 260px; height: 250px; transform-origin: 74px 172px; transform: {{ look }}; transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1)"><div style="position: absolute; left: 0; top: 0; width: 260px; height: 250px; transform-origin: 74px 172px; animation: {{ nod }}">'+im('head',260,250,0,0)+'<div style="opacity: {{ open }}; transition: opacity 0.4s">'+im('eye',260,250,0,0,'transform-origin: 158px 148px; animation: blink 6s infinite')+'</div><div style="opacity: {{ shut }}; transition: opacity 0.4s">'+im('shut',260,250,0,0)+'</div></div></div></div>'
dusk=im('dusk',780,800,0,0)+mist%(590,'0.35')+im('grapes',240,290,520,150,'transform-origin: 122px 0; animation: swing 5s ease-in-out infinite alternate')+im('vine',780,260,0,110,'transform-origin: 390px 30px; animation: sway2 7s ease-in-out infinite alternate')+fox+im('front2',780,120,0,700)
css='''@keyframes sway{from{transform:skewX(-.7deg)}to{transform:skewX(.8deg)}}
@keyframes sway2{from{transform:translateY(-2px)}to{transform:translateY(3px)}}
@keyframes swing{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}
@keyframes mist{from{transform:translateX(-90px)}to{transform:translateX(110px)}}
@keyframes tail{from{transform:rotate(-1.5deg)}to{transform:rotate(4deg)}}
@keyframes breathe{from{transform:none}to{transform:scale(1.008,1.014)}}
@keyframes nod{0%,30%{transform:none}50%,72%{transform:rotate(-7deg)}100%{transform:none}}
@keyframes blink{0%,95%,100%{transform:scaleY(1)}97.5%{transform:scaleY(0.08)}}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}'''
for kind,scene,top,acc,hd,page,alt,vals in [('Card',valley,-26,'#3f5f3a','#2e2a26','#f8f6f0','A tree on a misty morning, marked with its height now and its height when doubled',"grow: done ? 'none' : 'scale(0.5)', top: 1, low: done ? 0 : 1"),('Story',dusk,-4,'#8c3f17','#ffffff','#f8f4ee','A fox at dusk looking up at grapes hanging out of reach',"look: done ? 'rotate(9deg)' : 'rotate(-27deg)', nod: done ? 'none' : 'nod 7s ease-in-out infinite', open: done ? 0 : 1, shut: done ? 1 : 0")]:
    s=open(P+'Water'+kind+'.dc.html',encoding='utf8').read()
    def r(a,b,n=1):
        global s
        assert s.count(a)>=1,(kind,a[:60]); s=s.replace(a,b)
    i=s.index('overflow: hidden">')+18; j=s.index('<img '); k=s.index('>',j)+1; head=s[i:j].strip()
    if kind=='Story': head=head.replace('stroke="#2e2a26"','stroke="#ffffff"').replace('stroke-width="1.8"','stroke-width="2"')
    head=re.sub(r'color: #6b645c',f'color: {hd}',head).replace('<div style="display: flex;','<div style="position: relative; display: flex;',1)
    s=s[:i]+f'\n<div role="img" aria-label="{alt}" style="position: relative; flex: none; height: {372 if kind=="Card" else 394}px; overflow: hidden">\n<div style="position: absolute; left: 0; top: {top}px; width: 780px; height: 800px; transform-origin: 0 0; transform: scale(0.5)">{scene}</div>\n{head}\n</div>'+s[k:]
    r('background: #ffffff; color: #2e2a26',f'background: {page}; color: #2e2a26'); r('body{margin:0}','body{margin:0}\n'+css); s=s.replace('#a8481a',acc).replace('#6b645c','#5f584f').replace('#d9d4cc','#dcd6ca')
    s=re.sub(r'background: none; border: 0; border-top: 1px solid [^;]+; border-radius: 0; padding: 0 4px;','background: #ffffff; border: 1px solid #cfc8ba; border-radius: 6px; padding: 0 18px;',s); r('flex-direction: column; gap: 0px','flex-direction: column; gap: 8px')
    r('background: #2e2a26; color: #ffffff; border: 0; font-size: 20px; border-radius: 999px',f'background: {acc}; color: #ffffff; border: 0; font-size: 20px; border-radius: 6px')
    s=re.sub(r'padding: (8|20)px 26px (16|30)px',lambda m:'padding: 20px 26px 16px' if m[1]=='8' else 'padding: 24px 26px 28px',s)
    r('const p = this.state.pick,','const p = this.state.pick, done = p >= 0,'); r('return { asking:','return { '+vals+', asking:')
    s=s.replace('WaterStory','FilmStory').replace('WaterCard','FilmCard'); s=re.sub('<title>[^<]*','<title>Natural light, '+('today card' if kind=='Card' else 'story'),s)
    open(P+'Film'+kind+'.dc.html','w',encoding='utf8').write(s)
