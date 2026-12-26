import json,re
B='/tmp/claude-0/s/025216679066/scratchpad/ui/'; P=B+'canvas/project/'
ns={}; exec(open(B+'film/board.py').read().split('im=lambda')[0],ns); exec(open(B+'film/person.py').read().split('im=lambda')[0],ns)
ID3=dict(valleyT='663adf47a0e885599245ff13794bd031',duskT='be2d69344f5751152f3acd0479520770',cabinT='8b62870110913c87ee3aa9be0ae1ceb6',redT='db02696f6385a263ddc1263a2d5ef208',calmT='e57d9f26256adfecdd7cd57469bcd4a0',rain='5468c17d8dd5177f1d0ddeeb40ccba9d')
A={**ns['ID'],**ns['ID2'],**ID3}
im=lambda n,w,h,x,y,st='': f'<img src="/_blob/{A[n]}" alt="" style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; max-width: none; {st}">'
mist='<div style="position: absolute; left: -200px; top: %spx; width: 1180px; height: 110px; background: radial-gradient(closest-side, rgba(255,246,222,%s), rgba(255,246,222,0)); animation: mist 14s ease-in-out infinite alternate"></div>'
rule=lambda y,x,t,st: f'<div style="position: absolute; left: {x}px; right: 30px; top: {y}px; border-top: 2px solid rgba(38,42,38,0.7); text-align: right; font-weight: 700; font-size: 44px; line-height: 1.1; padding-top: 6px; color: #262a26; {st}">{t}</div>'
tree=im('valleyT',780,1688,0,0)+mist%(850,'0.5')+rule(452,560,'₹2,000','opacity: {{ m2 }}; transition: opacity 0.8s ease 1.4s')+rule(764,540,'₹1,000','opacity: {{ m1 }}; transition: opacity 0.6s ease')+'<div style="position: absolute; left: -40px; top: 380px; width: 780px; height: 700px; transform-origin: 390px 694px; transform: {{ grow }}; transition: transform 2.8s cubic-bezier(0.3, 0.1, 0.2, 1)">'+im('tree',780,700,0,0,'transform-origin: 390px 694px; animation: sway 6s ease-in-out infinite alternate')+'</div>'+im('front1',780,120,0,1008)
full=lambda n,h,st='': im(n,780,h,0,0,st)
drive=('<div style="position: absolute; left: -110px; top: 40px; width: 780px; height: 1420px; transform-origin: 0 0; transform: scale(1.2)">'
 +full('street',800,'animation: idle 5s ease-in-out infinite alternate')
 +f'<div style="opacity: {{{{ sign }}}}; transition: opacity 1.2s ease 0.9s">{im("sign",196,289,190,214)}</div>'
 +f'<div style="position: absolute; left: 100px; top: 372px; width: 353px; height: 252px; transform-origin: 176px 210px; transform: {{{{ car }}}}; transition: transform 2.2s cubic-bezier(0.5, 0, 0.3, 1)">{im("car",353,252,0,0,"animation: brake 2.6s ease-in-out infinite")}</div>'
 +'<div style="position: absolute; left: 0; top: 0; width: 780px; height: 700px; overflow: hidden">'+im('rain',780,800,0,-800,'animation: rain 1.1s linear infinite')+im('rain',780,800,0,0,'animation: rain 1.1s linear infinite')+'</div>'
 +full('cabinT',1420)+'<div style="position: absolute; left: 0; top: -80px; width: 780px; height: 84px; background: #16181c"></div>'+im('wheel',520,340,-60,520)
 +'<div style="position: absolute; left: 0; top: 0; width: 780px; height: 1420px; transform-origin: 560px 900px; animation: breathe 4s ease-in-out infinite alternate">'
 +full('calmT',1420)+full('redT',1420,'opacity: {{ anger }}; transition: opacity 1.6s ease')+full('lid',800,'animation: lid 5.4s infinite')
 +full('brow',800,'transform-origin: 430px 300px; transform: {{ brow }}; transition: transform 1.1s ease')+'</div></div>')
fox=im('duskT',780,1688,0,0)+mist%(890,'0.3')+im('grapes',276,334,488,296,'transform-origin: 140px 0; animation: swing 5s ease-in-out infinite alternate')+im('vine',780,260,0,246,'transform-origin: 390px 30px; animation: sway2 7s ease-in-out infinite alternate')+'<div style="position: absolute; left: -24px; top: 470px; width: 780px; height: 700px; animation: {{ leap }}">'+im('tail',300,300,20,330,'transform-origin: 236px 206px; animation: tail 4.4s ease-in-out infinite alternate')+im('body',320,420,210,210,'transform-origin: 130px 394px; animation: breathe 3.6s ease-in-out infinite alternate')+'<div style="position: absolute; left: 346px; top: 82px; width: 260px; height: 250px; transform-origin: 74px 172px; transform: {{ look }}; transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1)">'+im('head',260,250,0,0)+'<div style="opacity: {{ open }}; transition: opacity 0.4s">'+im('eye',260,250,0,0,'transform-origin: 158px 148px; animation: blink 6s infinite')+'</div><div style="opacity: {{ shut }}; transition: opacity 0.4s">'+im('shut',260,250,0,0)+'</div></div></div>'+im('front2',780,120,0,1010)
ic=lambda d: f'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
rail=''.join(f'<button style="width: 62px; min-height: 60px; padding: 0; background: transparent; border: 0; display: grid; justify-items: center; align-content: center; gap: 3px; font-weight: 500; font-size: 13px">{ic(d)}{t}</button>' for t,d in [('Listen','<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500H4zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"></path>'),('Save','<path d="M6.500 4h11v16l-5.500-4-5.500 4z"></path>'),('Share','<path d="M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"></path>')])
def reel(i,alt,scene,count,src):
    segs=''.join(f'<div style="flex: 1; height: 3px; background: {{{{ s{i}{j} }}}}"></div>' for j in range(4))
    return f'''<section aria-label="{alt}" style="position: relative; height: 844px; overflow: hidden; scroll-snap-align: start; scroll-snap-stop: always; background: #15171b">
<div style="position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform-origin: 60% 45%; transform: scale(1.012); animation: push 16s ease-in-out infinite alternate"><div style="position: absolute; left: 0; top: 0; width: 780px; height: 1688px; transform-origin: 0 0; transform: scale(0.5)">{scene}</div></div>
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 430px; background: linear-gradient(rgba(6,8,8,0), rgba(6,8,8,0.62) 52%, rgba(6,8,8,0.86))"></div>
<button onClick="{{{{ tap{i} }}}}" aria-label="Next line" style="position: absolute; left: 0; top: 0; width: 390px; height: 780px; background: transparent; border: 0"></button>
<div style="position: absolute; left: 16px; right: 16px; top: 14px; display: flex; gap: 5px">{segs}</div>
<div style="position: absolute; left: 20px; right: 20px; top: 28px; display: flex; justify-content: space-between; font-weight: 500; font-size: 15px"><span>Today</span><span>{count}</span></div>
<div style="position: absolute; left: 20px; right: 88px; bottom: 82px; pointer-events: none">
<h1 aria-live="polite" style="margin: 0; font-family: 'Source Serif 4', Georgia, serif; font-weight: 600; font-size: 33px; line-height: 1.14; letter-spacing: -0.012em; text-wrap: balance">{{{{ line{i} }}}}</h1>
<div style="margin-top: 14px; min-height: 44px; display: flex; align-items: center; font-size: 15px; color: #e4e0d8">
<sc-if value="{{{{ more{i} }}}}" hint-placeholder-val="{{{{ true }}}}"><span>{src}</span></sc-if>
<sc-if value="{{{{ last{i} }}}}" hint-placeholder-val="{{{{ false }}}}"><button onClick="{{{{ up{i} }}}}" style="pointer-events: auto; min-height: 44px; padding: 0 18px 0 14px; background: #ffffff; color: #1b1d1f; border: 0; border-radius: 999px; font-weight: 700; font-size: 16px; display: flex; align-items: center; gap: 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1b1d1f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="animation: nudge 1.4s ease-in-out infinite alternate"><path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"></path></svg>Swipe up</button></sc-if>
</div>
</div>
<div style="position: absolute; right: 8px; bottom: 78px; display: flex; flex-direction: column; gap: 6px">{rail}</div>
</section>'''
LN=[['₹1,000, growing at 8% a year.','In about 9 years, it is ₹2,000.','Divide 72 by the rate. That is how many years money takes to double.','At 36%, card debt doubles in about 2 years. What rate do you pay?'],
 ['He cut you off. What a rude man.','He was racing to a hospital.','We see what people do. We don’t see the pressure behind it.','Next time, think of two reasons a good person might do that.'],
 ['A hungry fox jumps for the grapes. He can’t reach them.','“They were sour anyway,” he says.','We do this too. If we can’t have it, we say it was never good.','What have you said you “never wanted”?']]
css='''body{margin:0}
.feed::-webkit-scrollbar{display:none}
@keyframes push{from{transform:scale(1.012)}to{transform:scale(1.07)}}
@keyframes rain{from{transform:translateY(0)}to{transform:translateY(800px)}}
@keyframes nudge{from{transform:translateY(2px)}to{transform:translateY(-3px)}}
@keyframes leap{0%,22%,48%,74%,100%{transform:none}35%,61%{transform:translateY(-92px) rotate(-3deg)}}
@keyframes sway{from{transform:skewX(-.7deg)}to{transform:skewX(.8deg)}}
@keyframes sway2{from{transform:translateY(-2px)}to{transform:translateY(3px)}}
@keyframes swing{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}
@keyframes mist{from{transform:translateX(-90px)}to{transform:translateX(110px)}}
@keyframes tail{from{transform:rotate(-1.5deg)}to{transform:rotate(4deg)}}
@keyframes breathe{from{transform:none}to{transform:scale(1.005,1.01)}}
@keyframes blink{0%,95%,100%{transform:scaleY(1)}97.5%{transform:scaleY(0.08)}}
@keyframes idle{from{transform:scale(1.03) translateX(-6px)}to{transform:scale(1.03) translateX(6px)}}
@keyframes brake{0%,100%{opacity:1}50%{opacity:0.88}}
@keyframes lid{0%,94.5%,100%{opacity:0}96%,98%{opacity:1}}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
button{font:inherit;color:inherit;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid #ffffff;outline-offset:-3px}
a{color:#ffffff}a:hover{color:#ffe3b0}'''
def page(name,title,start):
    html=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&amp;family=Source+Serif+4:wght@600&amp;display=swap">
<style>
{css}
</style>
</helmet>
<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #0b0d0c; color: #ffffff; font-family: 'DM Sans', system-ui, sans-serif; font-size: 16px; line-height: 1.35">
<div class="feed" ref="{{{{ box }}}}" onScroll="{{{{ onScroll }}}}" style="height: 844px; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none">
{reel(0,'Money that doubles',tree,'2 of 5','Rule of 72, an estimate')}
{reel(1,'The driver who cut you off',drive,'3 of 5','Lee Ross, psychologist, 1977')}
{reel(2,'The fox and the grapes',fox,'4 of 5','An Aesop fable, retold')}
</div>
<nav aria-label="Main" style="position: absolute; left: 0; right: 0; bottom: 0; height: 60px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); font-size: 15px">
<a href="#today" aria-current="page" style="display: grid; place-items: center; text-decoration: none; font-weight: 700">Today</a><a href="#stories" style="display: grid; place-items: center; text-decoration: none; color: #cfcbc3">Stories</a><a href="#library" style="display: grid; place-items: center; text-decoration: none; color: #cfcbc3">Library</a><a href="#you" style="display: grid; place-items: center; text-decoration: none; color: #cfcbc3">You</a>
</nav>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
  state = {{ cur: {start}, n: [0, 0, 0] }};
  lines = {json.dumps(LN,ensure_ascii=False)};
  componentDidMount() {{ if ({start} && this.el) this.el.scrollTop = {start} * 844; this.start({start}); }}
  componentWillUnmount() {{ clearTimeout(this.t); }}
  start(i) {{ const n = [...this.state.n]; n[i] = 0; this.setState({{ cur: i, n }}); this.wait(i, 0); }}
  wait(i, k) {{
    clearTimeout(this.t);
    if (k >= 3 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.t = setTimeout(() => this.go(i, k + 1), 1700 + this.lines[i][k].length * 45);
  }}
  go(i, k) {{ const n = [...this.state.n]; n[i] = k; this.setState({{ n }}); this.wait(i, k); }}
  renderVals() {{
    const [a, b, c] = this.state.n, v = {{}};
    this.state.n.forEach((k, i) => {{
      v['line' + i] = this.lines[i][k]; v['more' + i] = k < 3; v['last' + i] = k === 3;
      v['tap' + i] = () => this.go(i, (k + 1) % 4);
      v['up' + i] = () => {{ if (this.el) this.el.scrollTo({{ top: ((i + 1) % 3) * 844, behavior: 'smooth' }}); }};
      for (let j = 0; j < 4; j++) v['s' + i + j] = j <= k ? '#ffffff' : 'rgba(255,255,255,0.35)';
    }});
    return {{ ...v,
      box: (el) => {{ this.el = el; }},
      onScroll: (e) => {{ const i = Math.round(e.currentTarget.scrollTop / 844); if (i !== this.state.cur) this.start(i); }},
      grow: a ? 'scale(1.1)' : 'scale(0.55)', m1: a ? 0 : 1, m2: a ? 1 : 0,
      car: b ? 'translate(84px, -46px) scale(0.2)' : 'none', sign: b ? 1 : 0, anger: b ? 0 : 1, brow: b ? 'translateY(-4px)' : 'rotate(-7deg) translate(2px, 5px)',
      leap: c ? 'none' : 'leap 5s ease-in-out infinite', look: c ? 'rotate(9deg)' : 'rotate(-27deg)', open: c === 1 ? 0 : 1, shut: c === 1 ? 1 : 0 }};
  }}
}}
</script>
</body>
</html>
'''
    html=re.sub(r'(\d\.\d)00\b(?=[^;]*</path>|[^"]*")',r'\1',html) if False else html
    open(P+name,'w',encoding='utf8').write(html)
if __name__=='__main__':
    page('ReelsFeed.dc.html','Reels, money',0); page('ReelsPeople.dc.html','Reels, people',1); page('ReelsStory.dc.html','Reels, story',2)
