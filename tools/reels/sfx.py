import json,numpy as np,soundfile as sf
SR=24000; rng=np.random.default_rng(3)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def popn(f=520,v=.16): n=int(.12*SR); t=np.arange(n)/SR; return v*np.sin(2*np.pi*(f*t+90*np.exp(-t/.02)*.02))*env(n,.002,.028)
def thud(v=.4): n=int(.4*SR); t=np.arange(n)/SR; return v*np.sin(2*np.pi*(62*t+2.2*(1-np.exp(-t/.05))))*env(n,.003,.1)+v*.18*rng.normal(size=n)*env(n,.001,.012)
def whoosh(d=.6,v=.09): n=int(d*SR); x=np.convolve(rng.normal(size=n),np.ones(14)/14,'same'); return v*2.4*x*np.sin(np.pi*np.arange(n)/n)**2
def ding(f,v=.1): n=int(.7*SR); t=np.arange(n)/SR; return v*(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*env(n,.002,.16)
def fall(v=.1): n=int(1.7*SR); t=np.arange(n)/SR; return v*np.sin(2*np.pi*(420*t-95*t*t))*np.sin(np.pi*t/1.7)
def low(v=.2): n=int(2.4*SR); t=np.arange(n)/SR; return v*(np.sin(2*np.pi*73.4*t)+.5*np.sin(2*np.pi*110*t)+.3*np.sin(2*np.pi*174.6*t))*np.minimum(1,t/.05)*np.exp(-t/.8)
def drone(d,v): n=int(d*SR); t=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*t+p)/k for k,(f,p) in enumerate([(82,0),(83.3,1),(164.5,2),(247,0)],1)); return v*x*(1+.25*np.sin(2*np.pi*11*t))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.9)
for v in(1,2,3):
    w,_=sf.read(f'v{v}.wav'); w=w.astype(float); L=json.load(open(f't{v}.json'))['lines']; s=[l['s'] for l in L]; e=[l['e'] for l in L]
    def put(t,x):
        i=int(t*SR); n=min(len(x),len(w)-i); 
        if n>0: w[i:i+n]+=x[:n]
    def holes(t,k=18):
        for i in range(k): put(t+i*.06,popn(430+rng.integers(0,260)))
    if v==1:
        put(0,drone(3.2,.035)); holes(s[0]+(e[0]-s[0])*26/41); put(s[1]+.9,popn(700,.2))
        for q in np.arange(e[1],s[2],.42): put(q,popn(900,.12))
        put(s[2]+1.2,thud()); put(s[3]-.1,whoosh()); put(s[4]+.5,low(.16)); put(s[4]+1.8,fall()); put(s[5]+.65,thud(.45)); put(s[7]-.3,whoosh(.5))
        for i,f in enumerate((1568,1760,2093,1760,2349)): put(s[7]+2.4+i*.13,ding(f,.05))
        put(s[9]-.1,whoosh(1.0)); put(s[10]+.8,low(.16))
    if v==2: put(0,drone(3.8,.05)); put(s[1]+.6,popn(600,.2)); put(s[2]+1.1,popn(760,.2)); put(e[4]+.35,low(.24)); put(s[6]-.3,low(.15)); put(e[7]+.1,low(.14))
    if v==3:
        put(s[1]-.3,whoosh()); holes(s[1]+2.6); put(s[2]+.7,thud(.25)); put(e[2]-1.3,popn(260,.25)); put(s[3]+2.7,popn(700,.18)); put(s[4]+.3,ding(1046,.07)); put(s[5]+.1,popn(620,.18)); put(s[6]-.3,whoosh()); put(e[6]+.1,ding(784,.06))
    w=w/max(1,np.max(np.abs(w))/.95); sf.write(f'm{v}.wav',w,SR)
