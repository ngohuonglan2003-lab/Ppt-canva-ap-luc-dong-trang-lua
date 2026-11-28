// Tập 36 · You Can't Play! (cho bạn chơi cùng)
const EP={};
const LINES=[['playfully',"No! You can't play!",'duck'],['sweetly','Froggy feels sad.'],['curious','Duckie, how would you feel?'],['sweetly','Being left out hurts.'],['excited','Come play with us, Froggy!'],['delighted','Thank you, friends!','frog'],['joyful','Three friends, more fun!'],['cheerfully','Everyone can play! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:"You Can't Play!"});
 EP.SHOTS=shotsAt(B,[[-1,1.3,100,240,1.38,100,240],[1,1.55,128,252,1.62,128,250],[2,1.15,90,238,1.2,90,238],[4,1.1,96,240,1.15,96,240],[6,1.05,92,238,1.1,92,238]]);
 const A=B.at; EP.SFX=[[0.1,'boing',.3],[A[2],'ting1568',.3],[A[4],'pop',.4],[A[4]+0.5,'boing',.3],[A[4]+0.9,'boing',.3],[A[6],'applause',1]];};
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=meadow(t);
 const n=t<A[6]?3:4; w+=towerProp(84,272,n,0);
 const join=t>A[4]; const fx=join?lerp(140,108,eOut(prog(t,A[4]+0.3,A[4]+1.2))):140, fy=join?266-12*Math.abs(Math.sin(prog(t,A[4]+0.3,A[4]+1.2)*Math.PI*2)):266;
 let dx=114, de=on(0)?'sad':(t>A[2]?'happy':'open'), df=on(0)?Math.abs(Math.sin(t*12)):0;
 if(on(2)||on(3))de='sad';
 const jumpAll=on(6)?8*Math.abs(Math.sin(t*Math.PI*1.6)):0;
 if(t>A[7])df=(Math.sin(t*12)+1)/2;
 w+=duckStand(join?96:dx,252-jumpAll,{s:1.35,flap:df,eyes:de,quack:mouthFor(B,t,'duck')});
 w+=frogAt(fx,fy-jumpAll,{puff:mouthFor(B,t,'frog'),blink:(!join&&t>A[1])?((t%1.4)>0.7):((t%3)>2.85)},1.4);
 let ce='happy',cwl=0,cwr=0;
 if(on(1))ce='open'; if(on(4))cwr=-(100+25*Math.sin(t*10)); if(on(6)){cwl=110;cwr=-110;}
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(48,226,.46,{jump:jumpAll,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 if(on(1)||(t>A[0]&&t<A[4]))w+=fxTears(140,252,t*0.8);
 if(on(2))w+=fxQ(114,206,t,A[2]+0.1);
 if(t>A[5])w+=fxHearts(96,208,t,A[5]); w+=wind(t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord("NO!",t,0.15,A[1]-0.1,118,'#F2545B')+bigWord('COME PLAY!',t,A[4],A[5]-0.1,118,'#3FAE5A')+confetti(t,A[6],3);};
