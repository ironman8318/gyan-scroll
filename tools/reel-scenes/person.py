import re,json
P='/tmp/claude-0/s/025216679066/scratchpad/ui/canvas/project/'
ID2=dict(street='7d2b5298906000b9c83e06f3270e3b73',car='ffaa5b4bd6e7e59f710571041371ef47',sign='0d792786b30fc74cf9e9ff043df47b87',cabin='ebc7bf4727cbeb5520c6e00d3a9f58ab',wheel='baab46f70f4d7271ba5b2f378a12f02f',red='f7bd38b7ffb80e353df2d3a104aa127e',calm='2b8a52e8ee5a8c85023202ec68a309ac',lid='b4a12a1f429d29cec512256b4661a8b9',brow='c2cbd95209d3b860c7a580e500897983')
im=lambda n,w,h,x,y,st='': f'<img src="/_blob/{ID2[n]}" alt="" style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; max-width: none; {st}">'
full=lambda n,st='': im(n,780,800,0,0,st)
scene=(full('street','animation: idle 5s ease-in-out infinite alternate')
 +f'<div style="opacity: {{{{ sign }}}}; transition: opacity 1.2s ease 0.9s">{im("sign",252,371,168,196)}</div>'
 +f'<div style="position: absolute; left: 96px; top: 372px; width: 353px; height: 252px; transform-origin: 176px 210px; transform: {{{{ car }}}}; transition: transform 2.2s cubic-bezier(0.5, 0, 0.3, 1)">{im("car",353,252,0,0,"animation: brake 2.6s ease-in-out infinite")}</div>'
 +full('cabin')+im('wheel',520,340,-60,520)
 +'<div style="position: absolute; left: 0; top: 0; width: 780px; height: 800px; transform-origin: 560px 800px; animation: breathe 4s ease-in-out infinite alternate">'
 +full('calm')+full('red','opacity: {{ anger }}; transition: opacity 1.6s ease')
 +full('lid','animation: lid 5.4s infinite')
 +full('brow','transform-origin: 430px 300px; transform: {{ brow }}; transition: transform 1.1s ease')+'</div>')
css='''@keyframes idle{from{transform:scale(1.03) translateX(-6px)}to{transform:scale(1.03) translateX(6px)}}
@keyframes brake{0%,100%{opacity:1}50%{opacity:0.88}}
@keyframes breathe{from{transform:none}to{transform:scale(1.004,1.008)}}
@keyframes lid{0%,94.5%,100%{opacity:0}96%,98%{opacity:1}}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}'''
s=open(P+'FilmCard.dc.html',encoding='utf8').read()
i=s.index('@keyframes sway{'); j=s.index('</style>',i); rest=s[s.index('!important}}',i)+12:j]; s=s[:i]+css+rest+s[j:]
i=s.index('<div role="img"'); a=s.index('<div style="position: relative; display: flex;',i); head=s[a:s.index('</div>',a)+6]; e=s.index('</div>',a)+6; e=s.index('</div>',e)+6
head=head.replace('color: #2e2a26','color: #ffffff').replace('2 of 5','3 of 5')
s=s[:i]+f'<div role="img" aria-label="A driver at dusk glaring at a car that cut in front of him" style="position: relative; flex: none; height: 372px; overflow: hidden; background: #15171b">\n<div style="position: absolute; left: 0; top: 0; width: 780px; height: 800px; transform-origin: 0 0; transform: scale(0.5)">{scene}</div>\n{head}\n</div>'+s[e:]
def r(a,b):
    global s
    assert a in s,a[:60]; s=s.replace(a,b)
r('You put ₹1,000 away at 8% a year. When does it become ₹2,000?','Someone cuts you off in traffic. What do you think first?')
s=re.sub(r'labels = \[[^\]]*\]','labels = '+json.dumps(['What a rude driver','Maybe it’s an emergency'],ensure_ascii=False),s)
r('>In about 9 years</div>','>He was racing to the hospital</div>')
s=re.sub(r'yours: p === 1 \? "[^"]*" : "[^"]*"','yours: p === 1 ? "Kind of you. Most of us blame the person first." : "Most of us think \\"rude\\" first."',s)
r('Divide 72 by the yearly rate and you get the years it takes to double. 72 divided by 8 is 9.','We see what people do. We rarely see the pressure behind it.')
s=re.sub(r"grow: done \?.*?low: done \? 0 : 1","car: done ? 'translate(92px, -46px) scale(0.2)' : 'none', sign: done ? 1 : 0, anger: done ? 0 : 1, brow: done ? 'translateY(-4px)' : 'rotate(-7deg) translate(2px, 5px)'",s)
s=s.replace('#3f5f3a','#2f5570').replace('#f8f6f0','#f6f5f2'); s=re.sub('<title>[^<]*','<title>Natural light, a card with a person',s).replace('hint-placeholder-count="3"','hint-placeholder-count="2"')
open(P+'FilmPerson.dc.html','w',encoding='utf8').write(s)
