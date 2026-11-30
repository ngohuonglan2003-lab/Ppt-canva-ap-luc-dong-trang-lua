// Chụp 4 khung (câu 0,2,4,5) mỗi tập, phủ vùng an toàn, ghép lưới. node qa_all.js out.png sb_A.html sb_B.html ...
const {chromium}=require('playwright');const {execSync}=require('child_process');
(async()=>{const [,,out,...fs]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280},deviceScaleFactor:.25});
 const rows=[];let errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const f of fs){await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);
  const ts=await p.evaluate(()=>[0,2,4,5].map(i=>(EP.B.caps[i][0]+EP.B.caps[i][1])/2+INTRO));const r=[];
  for(const [i,t] of ts.entries()){await p.evaluate(t=>renderAt(t,'en'),t);const fn=`/tmp/qaa_${rows.length}_${i}.png`;await p.screenshot({path:fn});r.push(fn);}
  rows.push(r);}
 await b.close(); if(errs.length)console.error(errs.slice(0,3));
 const all=rows.flat(); const per=rows.length;
 execSync(`ffmpeg -loglevel error -y ${all.map(x=>'-i '+x).join(' ')} -filter_complex "${rows.map((r,k)=>r.map((_,i)=>`[${k*4+i}]`).join('')+`hstack=4[r${k}]`).join(';')};${rows.map((_,k)=>`[r${k}]`).join('')}${per>1?`vstack=${per}`:'null'}" ${out}`);
 console.log('ok',out);})();
