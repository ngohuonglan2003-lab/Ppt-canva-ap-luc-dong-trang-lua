// Tập 38 · My Special Teddy (đồ đặc biệt được cất, chia đồ khác)
const EP={};
const LINES=[['playfully','No! Not my teddy!'],['sweetly','Teddy is extra special.'],['cheerfully',"It's okay to keep special toys."],['excited',"Let's put Teddy away!"],['cheerfully','Here, Duckie! Play with the ball!'],['delighted','Thank you!','duck'],['joyful','Sharing other toys is fun!'],['cheerfully','Keep it safe, share the rest! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'My Special Teddy'});
 EP.SHOTS=shotsAt(B,[[-1,1.4,84,232,1.48,84,232],[1,1.55,62,226,1.62,62,224],[2,1.1,90,238,1.15,90,238],[4,1.2,100,240,1.26,100,240],[6,1.05,92,238,1.1,92,238]]);
 const A=B.at; EP.SFX=[[0,'noambience',0],[0.1,'whoosh',.3],[A[3]+0.4,'whoosh',.3],[A[3]+1.0,'pop',.5],[A[4]+0.4,'boing',.3],[A[6],'applause',1]];};
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=roomBg('#EAF4FF','#C9D7EA');
 w+=toyBox(40,268);
 let tx=78, ty=230, ts=1.4; if(t>A[3]+0.3){const u=eIO(prog(t,A[3]+0.3,A[3]+1.0)); tx=lerp(78,40,u); ty=lerp(230,258,u)-20*Math.sin(Math.PI*u); ts=lerp(1.4,0.9,u);}
 const tVis=t<A[3]+1.0;
 let bx=140, by=268; if(t>A[4]+0.3){const u=eIO(prog(t,A[4]+0.3,A[4]+1.0)); bx=lerp(140,104,u); by=268-20*Math.sin(Math.PI*u);} if(t>A[6]){bx=104+Math.sin((t-A[6])*3)*18; by=268-Math.abs(Math.sin((t-A[6])*5))*10;}
 w+=duckStand(t<0.3?140:122,252,{s:1.5,flap:on(0)?0.6:(t>A[7]?(Math.sin(t*12)+1)/2:0),eyes:t>A[5]?'happy':'open',quack:mouthFor(B,t,'duck')});
 w+=ballProp(bx,by,8,t*100);
 let ce='sad',cwl=-40,cwr=40,rot=0,cj=0;
 if(on(0))rot=-8; if(t>A[2]){ce='happy';} if(t>A[3]+0.3){cwl=0;cwr=0;}
 if(on(4))cwr=-80; if(on(6)){cj=6*Math.abs(Math.sin(t*Math.PI*1.6));cwl=110;cwr=-110;}
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(62,226,.5,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 if(tVis)w+=teddy(tx,ty,ts);
 if(on(1))w+=fxHearts(70,200,t,A[1]);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('NOT TEDDY!',t,0.15,A[1]-0.1,118,'#F2545B')+bigWord('SPECIAL ⭐',t,A[1],A[3]-0.1,118,'#9B6CE0')+bigWord('SHARE!',t,A[4]+0.2,A[6]-0.1,118,'#3FAE5A')+confetti(t,A[6],3);};
