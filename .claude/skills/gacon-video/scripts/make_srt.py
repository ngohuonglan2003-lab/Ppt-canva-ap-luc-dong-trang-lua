"""Tạo phụ đề .srt từ meta (đúng mốc chữ trên màn hình) + câu chào cuối. python3 make_srt.py meta.json out.srt"""
import json,sys
m=json.load(open(sys.argv[1])); caps=list(m['caps'])
if len(m.get('voice',[]))>len(caps) and len(m['targets'])>len(caps):
    t=m['targets'][len(caps)]; caps.append([t,min(m['dur']-0.05,t+1.6),m['voice'][len(caps)][1]])
f=lambda x:f"{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d},{int(round((x%1)*1000)):03d}".replace(',1000',',999')
open(sys.argv[2],'w').write('\n'.join(f"{i+1}\n{f(a)} --> {f(b)}\n{txt}\n" for i,(a,b,txt) in enumerate(caps)))
