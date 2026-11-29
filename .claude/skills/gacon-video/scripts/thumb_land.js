// Ảnh bìa video dài 16:9: node thumb_land.js ep.html t out.png "Dòng lớn" "Dòng nhỏ"
const {chromium}=require('playwright');
(async()=>{const [,,f,t,out,big,small]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>window.setLand());
await p.evaluate(([t,big,small])=>{renderAt(+t,'en');['cap','badge'].forEach(i=>{const e=document.getElementById(i);if(e)e.style.display='none';});
 const st=document.getElementById('stage');const d=document.createElement('div');
 d.style.cssText='position:absolute;right:40px;top:60px;width:560px;text-align:center;font-family:"Baloo 2";font-weight:800;line-height:1;z-index:50';
 const sh=(c,w)=>`0 ${w+3}px 0 ${c},${w}px 0 0 ${c},-${w}px 0 0 ${c},0 -${w}px 0 ${c},${w}px ${w}px 0 ${c},-${w}px ${w}px 0 ${c}`;
 d.innerHTML=`<div style="font-size:112px;color:#FFCC33;text-shadow:${sh('#1D3557',7)};transform:rotate(-3deg)">${big}</div><div style="margin-top:22px;display:inline-block;background:#F2545B;color:#fff;border-radius:40px;padding:12px 34px 4px;font-size:52px;box-shadow:0 7px 0 #B8323A">${small}</div>`;
 st.appendChild(d);},[t,big,small]);
await p.screenshot({path:out});await b.close();console.log('ok',out);})();
