// Tập 37 · Stop! I Don't Like That! (ranh giới cơ thể)
const EP={};
const LINES=[['surprised','Too tight! Stop!'],['sweetly',"Duckie, I don't like that."],['sweetly','Okay! I will stop.','duck'],['cheerfully','When a friend says stop, we stop!'],['curious','Can I have a gentle hug?','duck'],['delighted','Yes, please!'],['joyful','A soft, gentle hug!'],['cheerfully','Stop means stop! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:"Stop! I Don't Like That!"});
 EP.SHOTS=shotsAt(B,[[-1,1.45,84,232,1.52,84,232],[2,1.5,118,244,1.58,118,242],[3,1.1,92,238,1.15,92,238],[4,1.5,118,244,1.58,118,242],[5,1.3,88,236,1.36,88,236],[7,1.1,92,238,1.15,92,238]]);
 const A=B.at; EP.SFX=[[0.1,'whoosh',.3],[0.3,'boing',.4],[A[0]+0.8,'pop',.5],[A[3],'ting1568',.3],[A[6],'ting2637',.35],[A[6],'applause',1]];};
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=meadow(t);
 const squeeze=on(0)?1:0, hug=on(6);
 let dx=squeeze?84:(hug?lerp(120,92,eOut(prog(t,A[6],A[6]+0.4))):lerp(84,124,eOut(prog(t,A[0]+0.8,A[0]+1.4))));
 if(t<0.2)dx=lerp(130,84,t/0.2);
 let ce='wow',cwl=0,cwr=0,sy=1,cj=0;
 if(squeeze){sy=1-0.08*Math.abs(Math.sin(t*10)); cwl=t>A[0]+0.5?110:0;}
 if(on(1))ce='open'; if(t>A[2])ce='happy'; if(on(5))cwl=110; if(hug){cwr=30;}
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(60,226,.5,{sy,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 w+=duckStand(dx,252,{s:1.5,flap:squeeze?1:(t>A[7]?(Math.sin(t*12)+1)/2:0),eyes:t>A[2]?'happy':'open',quack:mouthFor(B,t,'duck')});
 if(squeeze)for(let k=0;k<3;k++){w+=`<path d="M${40+k*4} ${206+k*8} l-6 -2 M${82-k*2} ${204+k*8} l6 -2" stroke="#F2545B" stroke-width="1.6"/>`;}
 if(on(0)&&t>A[0]+0.5)w+=`<g transform="translate(34 204)"><circle r="9" fill="#F2545B"/><rect x="-5" y="-2" width="10" height="4" fill="#fff"/></g>`;
 if(hug||t>A[6])w+=fxHearts(76,206,t,A[6]); w+=wind(t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('STOP!',t,0.4,A[2]-0.1,118,'#F2545B')+bigWord('STOP = STOP',t,A[3],A[4]-0.1,118,'#45B6F0')+bigWord('GENTLE HUG',t,A[6],A[7]-0.1,118,'#FF8FA8')+confetti(t,A[6],3);};
