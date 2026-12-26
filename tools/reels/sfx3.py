import json
src=open('sfx.py').read(); exec(src[:src.index('for v in(1,2,3)')])
from numpy.fft import rfft,irfft
def wind(d,v,f=420):
    n=int(d*SR); X=rfft(rng.normal(size=n)); fr=np.fft.rfftfreq(n,1/SR); X*=np.exp(-((np.log(np.maximum(fr,1)/f))**2)/.35); x=irfft(X,n); x/=np.max(np.abs(x)); t=np.arange(n)/SR; return v*x*(.65+.35*np.sin(2*np.pi*.55*t+1))*np.minimum(1,t/.6)*np.minimum(1,(d-t)/.7)
def pad(d,v,fs=(196,246.9,293.7,392)):
    n=int(d*SR); t=np.arange(n)/SR; return v*sum(np.sin(2*np.pi*f*t)*(1+.2*np.sin(2*np.pi*.23*t+i)) for i,f in enumerate(fs))/len(fs)*np.minimum(1,t/1.5)*np.minimum(1,(d-t)/2)
def scr(): n=int(.22*SR); x=rng.normal(size=n); return .05*np.convolve(x,np.ones(5)/5,'same')*np.abs(np.sin(np.arange(n)/SR*2*np.pi*11))
w,_=sf.read('v_wind-sun.wav'); w=w.astype(float); L=json.load(open('t_wind-sun.json'))['lines']; s=[l['s'] for l in L]; e=[l['e'] for l in L]; D=len(w)/SR
ev=[(popn(560+i*60,.13),.8+i*.75) for i in range(3)]+[(popn(420,.14),s[1]),(popn(640,.13),s[3]+.2),(wind(s[5]-s[4]+.8,.13),s[4]+.2),(wind(e[6]-s[5]-1,.24,520),s[5]),(fall(.05),e[6]-1.5),(whoosh(.5,.05),s[7]-.3),(pad(s[9]-s[7]+.6,.07),s[7]-.2),(ding(784,.07),s[8]+(e[8]-s[8])*.74),(whoosh(.5),s[9]-.3),(wind(e[9]-s[9],.1),s[9]),(thud(.4),e[9]-.7),(low(.09),s[10])]
ev+=[(scr(),s[11]+4+i*.6) for i in range(2)]+[(scr(),s[11]+5.1+i*.31) for i in range(8)]+[(popn(560+i*60,.13),s[12]+(e[12]-s[12])*k) for i,k in enumerate((.42,.56,.8))]+[(wind(2.6,.13),s[13]+2.4),(whoosh(.5,.05),s[14]-.3),(pad(D-s[14]-.2,.06),s[14]-.2),(popn(600,.12),s[14]+2.6),(popn(680,.13),s[15]+.6),(ding(784,.05),e[17]+.35)]
for x,t in ev:
    i=max(0,int(t*SR)); m=min(len(x),len(w)-i)
    if m>0: w[i:i+m]+=x[:m]
sf.write('m_wind-sun.wav',w/max(1,np.max(np.abs(w))/.95),SR)
