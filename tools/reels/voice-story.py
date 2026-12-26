import json,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('../tts/k32.onnx','../tts/voices.bin')
# [shown on screen|spoken]
S={'wind-sun':[("Think of someone you keep telling to change. They never listen. This story is about why.",.7),
("The North Wind and the Sun were arguing. Which of us is stronger?",.5),("Below them, a traveller came down the road, wrapped in a cloak.",.45),("Whoever gets that cloak off him wins, they agreed.",.7),
("The Wind went first. He blew. And the man shivered.",.5),("So he blew harder. And the man held his cloak tighter.",.5),("The harder the Wind blew, the tighter he held on. In the end, the Wind gave up.",.9),
("Then the Sun came out. No shouting. Only warmth.",.7),("The man loosened his collar. He walked a little further. And he took off the cloak himself.",1.1),
("That's one of Aesop's fables. And psychology has a name for the man's grip. Reactance.",.6),("When someone pushes us, we protect our freedom to choose. Even if they're right.",.6),
("In [1976|nineteen seventy-six], researchers put up signs in toilets, telling people not to write on them. The stricter the sign, the more they wrote.",.9),
("Now think of that person again. Eat better. Get off your phone. Call your mother.",.6),("Every time you said it louder, they held on tighter. You were being the Wind.",1.0),
("So tonight, try it the Sun's way. Say what you hope for, and why it matters to you.",.6),("Then say, it's your choice. And mean it.",.8),
("It won't work every time. But now they're not fighting you. They're only deciding.",.9),("The Wind wanted to win. The Sun let the man choose. And that's how the cloak came off.",3.2)]}
SR=24000; Z=re.compile(r'\[([^|\]]+)\|([^\]]+)\]([^\s]*)')
for n,ls in S.items():
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    t=.3; buf=[np.zeros(int(.3*SR),dtype=np.float32)]; out=[]
    for x,gap in ls:
        toks=[]; p=0
        for m in Z.finditer(x):
            toks+=[[w,len(w)] for w in x[p:m.start()].split()]; toks.append([m[1]+m[3],len(m[2]+m[3])]); p=m.end()
        toks+=[[w,len(w)] for w in x[p:].split()]; say=Z.sub(lambda m:m[2]+m[3],x)
        a,_=k.create(say,voice='af_heart',speed=.98,lang='en-us'); z=np.where(np.abs(a)>.01)[0]; a=a[max(0,z[0]-400):z[-1]+1500]; a=a/np.max(np.abs(a))*.82
        out.append(dict(who='n',x=' '.join(w for w,_ in toks),toks=toks,s=round(t,3),e=round(t+len(a)/SR,3))); buf+=[a,np.zeros(int(gap*SR),dtype=np.float32)]; t+=len(a)/SR+int(gap*SR)/SR
    w=np.concatenate(buf); sf.write(f'v_{n}.wav',w,SR); f=SR//30; env=[float(np.sqrt(np.mean(w[i:i+f]**2))) for i in range(0,len(w)-f,f)]; m=np.percentile(env,96)
    json.dump(dict(dur=len(w)/SR,lines=out,env=[round(min(1,e/m),2) for e in env]),open(f't_{n}.json','w')); print(n,round(len(w)/SR,1),[l['s'] for l in out])
