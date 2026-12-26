# turns the three designed scenes into plain HTML for the site
import sys,re
sys.path.insert(0,'/tmp/claude-0/s/025216679066/scratchpad/ui/film')
import reels as R
O='/home/claude/gyan-scroll/src/reels/'
def conv(s):
    for n,i in R.A.items(): s=s.replace('src="/_blob/'+i+'"',f'data-src="img/{n}.webp"')
    assert '_blob' not in s
    return re.sub(r'\{\{ (\w+) \}\}',r'var(--\1)',s)
sc={'tree':conv(R.tree),'drive':conv(R.drive),'fox':conv(R.fox)}
open(O+'scenes.js','w',encoding='utf8').write('// Each scene is 780 x 1688. The --names are set by reels.js as the captions move on.\nconst SCENES = {\n'+',\n'.join(f'  {k}: `{v}`' for k,v in sc.items())+'\n};\n')
