"""Dời MỌI ranh giới câu (kể cả giữa 2 tập) vào khoảng lặng dài nhất gần đó, tránh dính đuôi chữ ("-dy", "-ne").
python3 snap_silence.py voice.mp3 order.txt cfgprefix   (sửa cfg tại chỗ, in các thay đổi)"""
import sys,json,subprocess,numpy as np
src,orderf,pre=sys.argv[1:4]
a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
H=160; db=np.array([20*np.log10(np.sqrt(np.mean(a[i:i+640]**2))+1e-9) for i in range(0,len(a)-640,H)]); T=lambda k:k*H/16000
codes=open(orderf).read().split(); C={c:json.load(open(f'{pre}_{c}.json')) for c in codes}
seq=[(c,i) for c in codes for i in range(len(C[c]['cuts']['en']))]
get=lambda ci:C[ci[0]]['cuts']['en'][ci[1]]
for k in range(len(seq)-1):
    A,B=get(seq[k]),get(seq[k+1])
    lo,hi=A[1]-0.3,B[0]+0.5
    i0,i1=int(lo*16000/H),int(hi*16000/H); best=None;j=i0
    while j<i1:
        if db[j]<-42:
            e=j
            while e<i1 and db[e]<-42: e+=1
            if best is None or e-j>best[1]-best[0]: best=(j,e)
            j=e
        else: j+=1
    if not best or T(best[1]-best[0])<0.10: print('!! không thấy khoảng lặng',seq[k],seq[k+1],A[1],B[0]); continue
    ne,ns=round(T(best[0])+0.03,2),round(T(best[1])-0.03,2)
    if abs(ne-A[1])>0.04 or abs(ns-B[0])>0.04: print(f"{seq[k][0]} c{seq[k][1]}|{seq[k+1][0]} c{seq[k+1][1]}: {A[1]}/{B[0]} -> {ne}/{ns}")
    A[1],B[0]=ne,max(ns,ne+0.01)
for c in codes: json.dump(C[c],open(f'{pre}_{c}.json','w'))
