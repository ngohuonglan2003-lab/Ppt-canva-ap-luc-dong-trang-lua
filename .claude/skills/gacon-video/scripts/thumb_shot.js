// Chụp cận 1 khung ngang: node thumb_shot.js ep.html t zoom fx fy out.png  (fx,fy: điểm lấy nét trên khung 320x180)
const {chromium}=require('playwright');
(async()=>{const [,,f,t,z,fx,fy,out]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
await p.goto('file://'+process.cwd()+'/'+f);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>window.setLand());
await p.evaluate(([t,z,fx,fy])=>{renderAt(+t,'en');['cap','badge'].forEach(i=>{const e=document.getElementById(i);if(e)e.style.display='none';});
 const sv=document.getElementById('svg'); sv.innerHTML=`<g transform="translate(160 90) scale(${z}) translate(${-fx} ${-fy})">${sv.innerHTML}</g>`;},[t,+z,+fx,+fy]);
await p.screenshot({path:out});await b.close();})();
