const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:2160}});
await p.goto('file://'+__dirname+'/compose2.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
for(const id of ['D','E','F']){const el=await p.$('#'+id);await el.screenshot({path:__dirname+`/Thumb_${id}.png`});}await b.close();})();
