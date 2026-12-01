"""Tự sửa ranh giới câu: thử các khoảng lặng quanh ranh giới, chọn điểm làm 2 câu khớp kịch bản nhất.
python3 -I fix_bounds.py voice.mp3 lang spec.json meta_dir cfgprefix [EP ...]"""
import sys,os,json,re,unicodedata,difflib,subprocess,numpy as np
from faster_whisper import WhisperModel
src,lang,specp,mdir,pre=sys.argv[1:6]; only=set(sys.argv[6:])
def norm(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if unicodedata.category(c)!='Mn').replace('đ','d')
    return [w for w in re.sub(r'[^a-z0-9 ]',' ',t.replace('-',' ')).split() if w]
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
db=np.array([20*np.log10(np.sqrt(np.mean(a[i:i+320]**2))+1e-9) for i in range(0,len(a)-320,160)])
gaps=[];i=0
while i<len(db):
    if db[i]<-36:
        j=i
        while j<len(db) and db[j]<-36: j+=1
        if j-i>=4: gaps.append((i/100,j/100))
        i=j
    else: i+=1
m=WhisperModel(os.environ.get('WHISPER_DIR','/tmp/claude-0/wm/m'),device='cpu',compute_type='int8')
cache={}
def hear(s,e):
    k=(round(s,2),round(e,2))
    if k not in cache:
        clip=np.concatenate([np.zeros(4000,np.float32),a[int(s*16000):int(e*16000)],np.zeros(4000,np.float32)])
        segs,_=m.transcribe(clip,language=lang,condition_on_previous_text=False,vad_filter=False); cache[k]=''.join(z.text for z in segs)
    return cache[k]
def score(txt,got):
    A,B=norm(txt),norm(got)
    if not A or not B: return 0
    r=difflib.SequenceMatcher(None,A,B).ratio()
    r+=0.3*(difflib.SequenceMatcher(None,A[0],B[0]).ratio()>.6)+0.3*(difflib.SequenceMatcher(None,A[-1],B[-1]).ratio()>.6)
    return r
n=0
for e in json.load(open(specp))['episodes']:
    if only and e['name'] not in only: continue
    meta=json.load(open(os.path.join(mdir,e['name']+'.json'))); f=f"{pre}_{e['name']}.json"; cfg=json.load(open(f)); C=cfg['cuts']['en']; V=[t for _,t in meta['voice']]
    for k in range(len(C)-1):
        s0,b0,b1,e1=C[k][0],C[k][1],C[k+1][0],C[k+1][1]
        base=score(V[k],hear(s0,b0))+score(V[k+1],hear(b1,e1))
        if base>=2.9: continue
        best=(base,b0,b1)
        for g0,g1 in gaps:
            if g0>b0-1.2 and g1<b1+1.2 and g1-0.02>s0+0.3 and g0+0.02<e1-0.3:
                ne,nb=g0+0.03,g1-0.03
                sc=score(V[k],hear(s0,ne))+score(V[k+1],hear(nb,e1))
                if sc>best[0]+0.05: best=(sc,ne,nb)
        if best[1]!=b0: C[k][1],C[k+1][0]=round(best[1],2),round(best[2],2); n+=1; print(f"{e['name']} ranh giới {k}|{k+1}: {b0:.2f}->{best[1]:.2f} (điểm {base:.2f}->{best[0]:.2f})")
    json.dump(cfg,open(f,'w'))
print('đã sửa',n,'ranh giới')
