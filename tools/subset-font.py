# Re-cut the headline font to the characters the site uses.
# Get NotoSerifSC[wght].ttf from github.com/google/fonts (ofl/notoserifsc), then:
#   python3 tools/subset-font.py docs NotoSerifSC.ttf docs/fonts/hy-serif-400.woff2 400
#   python3 tools/subset-font.py docs NotoSerifSC.ttf docs/fonts/hy-serif-600.woff2 600
# and bump ?v= on the font urls in docs/min.css.
import glob,json,sys,os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
docs,src,out=sys.argv[1],sys.argv[2],sys.argv[3]
t=''.join(open(f,encoding='utf8').read() for f in [docs+'/index.html']+glob.glob(docs+'/*.js'))
talks=json.load(open(docs+'/talks.json',encoding='utf8'))
t+=''.join(v[1]+v[2] for v in talks)
cs=sorted(set(c for c in t if '\u3000'<=c<='\u303f' or '\u4e00'<=c<='\u9fff' or '\uff00'<=c<='\uffef' or c in '“”‘’·—…'))
print('chars',len(cs))
w=int(sys.argv[4]);f=TTFont(src)
f=instancer.instantiateVariableFont(f,{'wght':w})
o=subset.Options();o.flavor='woff2';o.layout_features=['*'];o.name_IDs=['*'];o.notdef_outline=True
s=subset.Subsetter(o);s.populate(text=''.join(cs));s.subset(f)
f.flavor='woff2';f.save(out)
print(out,os.path.getsize(out)//1024,'KB')
open(out+'.chars','w').write(''.join(cs))
