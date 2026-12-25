import json,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('../tts/k32.onnx','../tts/voices.bin')
# [shown on screen|spoken]
S={
'forgetting-curve':[("You may forget most of this video by next week.",.5),("In the [1880s|eighteen eighties], Hermann Ebbinghaus tested this on himself.",.45),("He learned lists of made-up words, then checked how many were left.",.6),("Most of the loss came early. Then it slowed down.",.6),("But each time he went over a list again, it faded more slowly.",.6),("So, that great talk you watched on Sunday?",.4),("Don't watch it twice. On Monday, close your eyes and try to remember it.",.45),("Two minutes. No phone.",.7),("Try it now. What did he use the made-up words for?",2.2)],
'rule-of-72':[("How long until your money doubles? There's a trick.",.45),("Take the number [72|seventy-two]. Divide it by the interest rate.",.6),("At [6%|six percent], it doubles in about [12|twelve] years.",.6),("At [12%|twelve percent], about [6|six].",.7),("Why so fast? Because your interest earns interest too.",.6),("But it works against you as well.",.4),("Credit card debt at [36%|thirty-six percent]?",.4),("Leave it unpaid, and it doubles in about [2|two] years.",.8),("Luca [Pacioli|Pachohli] wrote this trick down in [1494|fourteen ninety-four].",.5),("So find one rate you're paying, or earning. And divide [72|seventy-two] by it.",2.2)],
'planning-fallacy':[("You say it'll take four days. It won't.",.6),("Researchers asked students when they'd finish their thesis.",.4),("The average guess? [34|Thirty-four] days.",.5),("What really happened? [56|Fifty-six].",.9),("When we plan, we picture everything going right.",.5),("We forget the rain, the lost key, and the phone call.",.7),("So don't ask how long it should take.",.4),("Ask how long it took last time.",.6),("Your neighbour painted the same flat, and it took nine days? That's your number.",.5),("So what are you planning right now? And how long did it take last time?",2.2)],
'bystander-effect':[("If you need help in a crowd, don't just shout for help.",.5),("In a [1968|nineteen sixty-eight] study, students heard someone having a seizure over an intercom.",.45),("When they thought only they could hear it, [85%|eighty-five percent] went for help.",.6),("When they thought four others could hear it too, only [31%|thirty-one percent] did.",.8),("Everyone waits. Everyone thinks someone else will go.",.7),("So pick one person, and point.",.5),("You, in the blue shirt. Call [112|one one two].",.6),("Now it's their job. And they move.",.6),("It works in group chats too. One name. One task.",2.2)],
'cost-in-life':[("This phone costs [₹90,000|ninety thousand rupees]. But that's not the real price.",.5),("Say you take home [₹300|three hundred rupees] an hour.",.5),("Then this phone costs you [300|three hundred] hours.",.7),("That's close to two months of work, for one phone.",.7),("The writer Henry David Thoreau counted cost this way.",.45),("He lived in a cabin he built by a pond, and kept careful accounts.",.5),("To him, a thing cost whatever part of your life you gave up to get it.",.7),("The phone may still be worth it. Now you know what you're paying.",.6),("So next time you want something, turn the price into hours.",2.2)]}
SR=24000; Z=re.compile(r'\[([^|\]]+)\|([^\]]+)\]([^\s]*)')
for n,ls in S.items():
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    t=.3; buf=[np.zeros(int(.3*SR),dtype=np.float32)]; out=[]
    for x,gap in ls:
        toks=[]; p=0
        for m in Z.finditer(x):
            toks+=[[w,len(w)] for w in x[p:m.start()].split()]; toks.append([m[1]+m[3],len(m[2]+m[3])]); p=m.end()
        toks+=[[w,len(w)] for w in x[p:].split()]; say=Z.sub(lambda m:m[2]+m[3],x)
        a,_=k.create(say,voice='af_heart',speed=1.04,lang='en-us'); z=np.where(np.abs(a)>.01)[0]; a=a[max(0,z[0]-400):z[-1]+1500]; a=a/np.max(np.abs(a))*.82
        out.append(dict(who='n',x=' '.join(w for w,_ in toks),toks=toks,s=round(t,3),e=round(t+len(a)/SR,3))); buf+=[a,np.zeros(int(gap*SR),dtype=np.float32)]; t+=len(a)/SR+int(gap*SR)/SR
    w=np.concatenate(buf); sf.write(f'v_{n}.wav',w,SR); f=SR//30; env=[float(np.sqrt(np.mean(w[i:i+f]**2))) for i in range(0,len(w)-f,f)]; m=np.percentile(env,96)
    json.dump(dict(dur=len(w)/SR,lines=out,env=[round(min(1,e/m),2) for e in env]),open(f't_{n}.json','w')); print(n,round(len(w)/SR,1),[l['s'] for l in out])
for w in ['Hermann Ebbinghaus','Luca Pacioli','Henry David Thoreau','thesis','rupees','seizure']: print(w,k.tokenizer.phonemize(w,'en-us'))
