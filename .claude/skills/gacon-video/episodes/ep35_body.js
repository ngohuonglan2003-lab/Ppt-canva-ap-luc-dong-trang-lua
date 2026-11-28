// Tập 35 · Oops, I Broke It! (nói thật)
const EP={};
const LINES=[['surprised',"Oops! Teddy's ear fell off!"],['sweetly',"It's Duckie's teddy."],['curious','Should I hide it?'],['excited','No! Tell the truth!'],['sweetly',"Duckie, I broke your teddy. I'm sorry."],['happily','Thank you for telling me!','duck'],['cheerfully',"Let's fix it together!"],['joyful','All fixed! Hooray!'],['cheerfully','Always tell the truth! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'Oops, I Broke It!'});
 EP.SHOTS=shotsAt(B,[[-1,1.4,80,232,1.48,80,232],[2,1.55,64,226,1.62,64,224],[3,1.15,90,238,1.2,90,238],[5,1.5,118,244,1.58,118,242],[6,1.3,92,238,1.36,92,238],[8,1.1,92,238,1.15,92,238]]);
 const A=B.at; EP.SFX=[[0.3,'crack',.6],[0.35,'boing',.3],[A[2],'rustle',.3],[A[3],'ting2093',.35],[A[6]+0.4,'pop',.4],[A[7],'ting2637',.35],[A[7],'applause',1]];};
function teddyEar(x,y,s,earOff,fixed){let g=teddy(x,y,s); if(earOff&&!fixed) g=g.replace(`<circle cx="7" cy="-13" r="4" fill="#A86A3D"/>`,''); if(fixed) g+=`<g transform="translate(${x+7*s} ${y-13*s}) rotate(30)"><rect x="-5" y="-2" width="10" height="4" rx="2" fill="#FF8FA8"/></g>`; return g;}
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=meadow(t);
 const off=t>0.3, fixed=t>A[7]; let tx=86, ty=254;
 if(t>A[4]){tx=lerp(86,104,eOut(prog(t,A[4],A[4]+0.6)));}
 w+=duckStand(t<A[4]-0.3?170:lerp(170,128,eOut(prog(t,A[4]-0.3,A[4]+0.3))),252,{s:1.5,eyes:'happy',flap:(t>A[7]?(Math.sin(t*12)+1)/2:0),quack:mouthFor(B,t,'duck')});
 w+=teddyEar(tx,ty,1.6,off,fixed);
 if(t>0.3&&t<A[6]){const u=prog(t,0.3,0.8); w+=`<circle cx="${tx+12+u*6}" cy="${ty-20+u*30}" r="5" fill="#A86A3D"/>`;}
 let ce='wow',cwl=0,cwr=0,cj=0,rot=0;
 if(t>1.2)ce='sad'; if(on(2)){ce='open';rot=Math.sin(t*3)*8;} if(on(3))ce='happy'; if(on(4))ce='sad'; if(t>A[5])ce='happy';
 if(on(6)){cwr=-60+20*Math.sin(t*10);}
 if(on(7)){cj=8*Math.abs(Math.sin(t*Math.PI*1.6));cwl=110;cwr=-110;}
 if(t>A[8])cwr=waveWR(t,A[8]);
 w+=selChick(56,226,.48,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 if(on(2))w+=fxQ(56,178,t,A[2]+0.1); if(on(3))w+=fxBulb(56,178,t,A[3]);
 if(t>A[5])w+=fxHearts(96,212,t,A[5]); if(on(7))w+=fxSparkle(104,240,t,A[7],34); w+=wind(t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('OOPS!',t,0.2,A[1]-0.1,118,'#F2545B')+bigWord('TRUTH!',t,A[3]+0.1,A[4]-0.1,118,'#3FAE5A')+bigWord('FIXED!',t,A[7],A[8]-0.1,118,'#45B6F0')+confetti(t,A[7],3);};
