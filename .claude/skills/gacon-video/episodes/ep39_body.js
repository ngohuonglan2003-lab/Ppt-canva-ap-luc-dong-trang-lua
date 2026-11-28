// Tập 39 · I Lost the Race! (thua cũng không sao)
const EP={};
const LINES=[['excited','Ready, set, go!'],['delighted','Froggy wins!'],['playfully','No fair! I lost!'],['sweetly','Losing feels bad.'],['cheerfully','Say: good job, Froggy!'],['happily','Good job, Froggy!'],['excited',"Let's race again! Go!"],['cheerfully','Win or lose, we have fun! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'I Lost the Race!'});
 EP.SHOTS=shotsAt(B,[[-1,1.05,90,238,1.08,90,238],[2,1.55,120,226,1.62,120,224],[4,1.1,110,238,1.15,110,238],[6,1.05,90,238,1.08,90,238]]);
 const A=B.at; EP.SFX=[[0.1,'ting1047',.4],[0.5,'ting1319',.4],[0.9,'ting2093',.45],...[0,1,2,3].map(k=>[1+k*0.35,'boing',.25]),[A[1],'applause',1],[A[2],'boing',.2],[A[5],'pop',.4],[A[6],'ting2093',.4],...[0,1,2,3].map(k=>[A[6]+0.3+k*0.35,'boing',.25])];};
function flag(x,y){return `<g transform="translate(${x} ${y})"><rect x="-1.5" y="-46" width="3" height="46" fill="#7A7A8A"/><rect x="1.5" y="-46" width="22" height="14" fill="#fff"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>(r+c)%2?`<rect x="${1.5+c*5.5}" y="${-46+r*4.7}" width="5.5" height="4.7" fill="#2E2A3B"/>`:'').join('')).join('')}</g>`;}
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=meadow(t)+flag(140,272)+`<path d="M138 272 L138 300" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>`;
 const race=(a,d,x0,x1)=>lerp(x0,x1,eIO(prog(t,a,a+d)));
 let fx=race(0.9,1.6,30,126), cx=race(0.9,2.6,30,110);
 if(t>A[6]+0.3){fx=race(A[6]+0.3,2.0,30,126); cx=race(A[6]+0.3,2.0,30,120);}
 else if(t>A[6]-0.2){fx=30;cx=30;}
 const fhop=(t>0.9&&t<2.5)||(t>A[6]+0.3&&t<A[6]+2.3)?10*Math.abs(Math.sin(t*Math.PI*3)):0;
 const chop=(t>0.9&&t<3.5)||(t>A[6]+0.3&&t<A[6]+2.3)?4*Math.abs(Math.sin(t*Math.PI*4)):0;
 let ce='happy',cwl=0,cwr=0,body=C.body;
 if(on(2)){ce='sad';body=mix(C.body,'#FF8C6B',0.3);cwr=50;} if(on(3))ce='sad';
 if(on(5))cwr=-(100+25*Math.sin(t*10));
 if(on(7)){cwl=110;cwr=waveWR(t,A[7]);}
 w+=frogAt(fx,266-fhop,{puff:on(1)?0.6:0,blink:(t%3)>2.85},1.4);
 w+=selChick(cx-6,226,.42,{jump:chop+(on(7)?6*Math.abs(Math.sin(t*Math.PI*1.6)):0),wl:cwl,wr:cwr,eyes:ce,body,mouth:mouthFor(B,t,'chick')},t);
 if(on(2))w+=fxSteam(cx-6,196,t); if(on(3))w+=fxTears(cx-6,214,t);
 if(t>A[5])w+=fxHearts(110,208,t,A[5]); w+=wind(t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('GO!',t,0.85,1.8,118,'#3FAE5A')+bigWord('NO FAIR!',t,A[2],A[3]-0.1,118,'#F2545B')+bigWord('GOOD JOB!',t,A[5],A[6]-0.1,118,'#45B6F0')+confetti(t,A[7],3);};
