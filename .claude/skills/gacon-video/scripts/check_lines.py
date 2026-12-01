"""So từng câu đã cắt với kịch bản, báo câu lệch. python3 -I check_lines.py voice.mp3 lang spec.json meta_dir cfgprefix"""
import sys,os,json,re,unicodedata,difflib,subprocess,numpy as np
from faster_whisper import WhisperModel
src,lang,specp,mdir,pre=sys.argv[1:6]
def norm(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if unicodedata.category(c)!='Mn').replace('đ','d')
    return [w for w in re.sub(r'[^a-z0-9 ]',' ',t.replace('-',' ')).split() if w]
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
m=WhisperModel(os.environ.get('WHISPER_DIR','/tmp/claude-0/wm/m'),device='cpu',compute_type='int8')
bad=0
for e in json.load(open(specp))['episodes']:
    meta=json.load(open(os.path.join(mdir,e['name']+'.json'))); cfg=json.load(open(f"{pre}_{e['name']}.json"))
    for k,((s,x),(tag,txt)) in enumerate(zip(cfg['cuts']['en'],meta['voice'])):
        clip=np.concatenate([np.zeros(4000,np.float32),a[int(s*16000):int(x*16000)],np.zeros(4000,np.float32)])
        segs,_=m.transcribe(clip,language=lang,condition_on_previous_text=False,vad_filter=False)
        got=''.join(z.text for z in segs); A,Bn=norm(txt),norm(got)
        r=difflib.SequenceMatcher(None,A,Bn).ratio()
        # đuôi/đầu: chữ đầu và cuối phải khớp
        endok=(not A or not Bn) or (A[-1]==Bn[-1] or difflib.SequenceMatcher(None,A[-1],Bn[-1]).ratio()>.6)
        startok=(not A or not Bn) or (A[0]==Bn[0] or difflib.SequenceMatcher(None,A[0],Bn[0]).ratio()>.6)
        flag=r<0.6 or not endok or not startok or len(Bn)>len(A)+2
        if flag: bad+=1; print(f"!! {e['name']} câu{k} {s:.2f}-{x:.2f} r={r:.2f} | KB: {txt} | NGHE: {got.strip()}")
print('xong, số câu cần soát:',bad)
