import json,re
src=open('sfx.py').read(); exec(src[:src.index('for v in(1,2,3)')])
def tick(): return popn(980,.1)
E={ # sound, line, seconds after the line starts
'forgetting-curve':[(popn(300+i*23,.12),0,.95+i*.09) for i in range(16)]+[(popn(560+i*40,.14),2,.2+i*.16) for i in range(6)]+[(popn(300-i*20,.14),2,2.7+i*.22) for i in range(4)]+[(fall(.07),3,.2)]+[(ding(784+i*110,.06),4,.95+i*.75) for i in range(3)]+[(popn(520+i*40,.13),5,.1+i*.28) for i in range(4)]+[(ding(1046,.07),6,1.4),(popn(700,.15),7,0),(tick(),7,.6),(tick(),7,1.1),(tick(),7,1.6),(low(.13),8,2.3)],
'rule-of-72':[(popn(420+i*45,.11),0,.75+i*.15) for i in range(7)]+[(thud(.3),1,.9),(popn(620,.18),1,2)]+[(ding(880,.07),2,2),(ding(1174,.07),3,1.35)]+[(ding(988+i*200,.05),4,.95+i*.55) for i in range(3)]+[(whoosh(.5),5,-.3),(thud(.45),5,.3),(thud(.3),6,.15)]+[(popn(240+i*16,.14),7,.4+i*.3) for i in range(7)]+[(whoosh(.5),8,-.3)]+[(popn(560+i*70,.14),9,.7+i*.25) for i in range(3)],
'planning-fallacy':[(whoosh(1.1,.05),0,.1),(whoosh(1.1,.05),0,1.2)]+[(tick(),2,.15+i*.12) for i in range(12)]+[(popn(300+i*18,.13),3,.7+i*.1) for i in range(15)]+[(thud(.25),5,.85),(popn(620,.17),5,1.35),(ding(740,.06),5,2.1),(ding(740,.06),5,2.35),(whoosh(.35),7,-.2),(popn(680,.18),7,.1),(thud(.3),8,2.2),(popn(520,.16),9,.1)],
'bystander-effect':[(popn(600,.16),0,.45),(thud(.25),0,1.75),(popn(420,.15),1,.1),(ding(659,.05),1,2.4),(ding(659,.05),1,3.2)]+[(popn(640,.06),2,2.3+i*.05) for i in range(18)]+[(popn(500,.06),3,2.5+i*.05) for i in range(7)]+[(low(.13),4,0),(whoosh(.4),5,.6),(thud(.3),5,.95),(popn(740,.18),6,1.4),(whoosh(.9,.06),7,.4),(popn(560,.14),8,0),(popn(660,.15),8,1.7),(ding(1046,.07),8,2.6),(ding(1318,.07),8,3.2)],
'cost-in-life':[(popn(500,.15),0,.05),(popn(680,.17),0,.9),(whoosh(.3),0,3.1)]+[(ding(1568,.05),1,.8+i*.75) for i in range(3)]+[(tick(),2,.2+i*.1) for i in range(16)]+[(popn(420+i*8,.07),3,.15+i*.07) for i in range(18)]+[(low(.1),4,0),(popn(520,.15),5,2.6),(thud(.25),6,1.8),(thud(.35),7,1.5)]+[(whoosh(.3,.07),8,1.7+i*.3) for i in range(3)]}
for n,ev in E.items():
    w,_=sf.read(f'v_{n}.wav'); w=w.astype(float); L=json.load(open(f't_{n}.json'))['lines']
    for x,l,d in ev:
        i=max(0,int((L[l]['s']+d)*SR)); m=min(len(x),len(w)-i)
        if m>0: w[i:i+m]+=x[:m]
    w=w/max(1,np.max(np.abs(w))/.95); sf.write(f'm_{n}.wav',w,SR)
