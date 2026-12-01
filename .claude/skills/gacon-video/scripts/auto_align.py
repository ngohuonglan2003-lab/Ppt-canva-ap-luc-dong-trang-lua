"""Tách câu bằng SO KHỚP CHỮ với kịch bản (chịu được nhận diện sai/thiếu/thừa chữ).
python3 -I auto_align.py voice.mp3 lang spec.json meta_dir outprefix
spec: {"episodes":[{"name","dur","targets"}]}; câu lấy từ meta_dir/<name>.json ['voice']."""
import sys,os,json,re,unicodedata,difflib,subprocess,numpy as np
from faster_whisper import WhisperModel
src,lang,specp,mdir,outp=sys.argv[1:6]; spec=json.load(open(specp))
def norm(w):
    w=unicodedata.normalize('NFD',w.lower()); w=''.join(c for c in w if unicodedata.category(c)!='Mn').replace('đ','d')
    return re.sub(r'[^a-z0-9]','',w)
def toks(text): return [t for t in (norm(x) for x in re.split(r"[\s\-–]+",text)) if t]
# câu kỳ vọng
EXP=[];LINE=[]   # mỗi chữ -> (tập, câu)
lines=[]
for e in spec['episodes']:
    m=json.load(open(os.path.join(mdir,e['name']+'.json')))
    for k,(tag,txt) in enumerate(m['voice']):
        lines.append((e['name'],k)); 
        for t in toks(txt): EXP.append(t); LINE.append(len(lines)-1)
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
cache=src+'.words.json'
if os.path.exists(cache): W=json.load(open(cache))
else:
    m=WhisperModel(os.environ.get('WHISPER_DIR','/tmp/claude-0/wm/m'),device='cpu',compute_type='int8')
    segs,_=m.transcribe(a,language=lang,word_timestamps=True,condition_on_previous_text=False)
    W=[]
    for s in segs:
        for w in s.words:
            for t in toks(w.word): W.append([t,w.start,w.end])
    json.dump(W,open(cache,'w'))
HW=[w[0] for w in W]
sm=difflib.SequenceMatcher(None,EXP,HW,autojunk=False)
e2h={}
for bl in sm.get_matching_blocks():
    for i in range(bl.size): e2h[bl.a+i]=bl.b+i
print('khớp',len(e2h),'/',len(EXP),'chữ kịch bản; whisper',len(HW))
db=np.array([20*np.log10(np.sqrt(np.mean(a[i:i+320]**2))+1e-9) for i in range(0,len(a)-320,160)])
gaps=[];i=0
while i<len(db):
    if db[i]<-35:
        j=i
        while j<len(db) and db[j]<-35: j+=1
        if j-i>=7: gaps.append(((i+j)/200,(j-i)/100))
        i=j
    else: i+=1
# thời điểm bắt đầu mỗi câu: chữ đầu tiên của câu có khớp -> start; nội suy nếu thiếu
first={}; last={}
for ei,li in enumerate(LINE):
    if ei in e2h:
        h=e2h[ei]
        if li not in first: first[li]=W[h][1]
        last[li]=W[h][2]
n=len(lines); starts=[None]*n
for li in range(n): starts[li]=first.get(li)
# nội suy câu không khớp chữ nào
known=[i for i in range(n) if starts[i] is not None]
for li in range(n):
    if starts[li] is None:
        p=max([k for k in known if k<li],default=None); q=min([k for k in known if k>li],default=None)
        starts[li]= (starts[p]+starts[q])/2 if p is not None and q is not None else (starts[p]+1 if p is not None else 0.1)
bnd=[]
for li in range(1,n):
    x=starts[li]; prev_end=last.get(li-1,x-0.3)
    lo,hi=min(prev_end,x)-0.35,x+0.1
    cand=[g for g in gaps if lo<=g[0]<=hi]
    b=max(cand,key=lambda g:g[1])[0] if cand else (prev_end+x)/2 if prev_end<x else x-0.05
    if bnd and b<=bnd[-1]+0.2: b=bnd[-1]+0.2
    bnd.append(b)
S=[0.0]+[b+0.03 for b in bnd]; E=[b-0.03 for b in bnd]+[len(a)/16000]
def trim(s,e):
    i0,i1=int(s*100),int(e*100); seg=db[i0:i1]; on=np.where(seg>-40)[0]
    if len(on)==0: return s,e
    return (i0+on[0])/100-0.02,(i0+on[-1])/100+0.04
cuts=[trim(s,e) for s,e in zip(S,E)]
k=0
for e in spec['episodes']:
    nl=sum(1 for l in lines if l[0]==e['name']); cc=cuts[k:k+nl]; k+=nl
    json.dump({"dur":e['dur'],"targets":e['targets'],"cuts":{"en":[[round(s,2),round(x,2)] for s,x in cc]}},open(f"{outp}_{e['name']}.json",'w'))
print('ok',len(spec['episodes']),'tập')
