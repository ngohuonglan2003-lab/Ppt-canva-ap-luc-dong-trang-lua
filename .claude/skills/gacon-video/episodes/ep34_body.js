// Tập 34 · I Want It NOW! (chờ bánh nướng, hát khi chờ)
const EP={};
const LINES=[['playfully','Cookie! I want it now!'],['cheerfully','The cookies are still hot.','mom'],['sweetly','Waiting is hard!'],['excited',"Let's sing while we wait!"],['playfully','Tick tock, tick tock!'],['joyful','Ding! Cookies are ready!'],['delighted','Yummy! Waiting was worth it!'],['cheerfully','We can wait! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'I Want It NOW!'});
 EP.SHOTS=shotsAt(B,[[-1,1.35,84,232,1.42,84,232],[1,1.15,96,238,1.2,96,238],[2,1.55,66,226,1.62,66,224],[3,1.1,92,238,1.15,92,238],[5,1.45,110,232,1.52,110,232],[6,1.1,92,238,1.15,92,238]]);
 const A=B.at; EP.SFX=[[0,'noambience',0],[0.2,'boing',.3],...[0,1,2,3,4,5,6,7].map(k=>[A[4]+k*0.45,'tick',.5]),[A[5],'bells',.7],[A[5]+0.05,'ting2093',.4],[A[6]+0.3,'munch',.6],[A[6],'applause',1]];};
function oven(x,y,t,ready){return `<g transform="translate(${x} ${y})"><rect x="-26" y="-50" width="52" height="52" rx="5" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/><rect x="-20" y="-34" width="40" height="28" rx="3" fill="${ready?'#FFB25B':'#FF8C2B'}" opacity=".9"/>${[-10,0,10].map(d=>`<circle cx="${d}" cy="-18" r="4" fill="#D9A066"/>`).join('')}<rect x="-20" y="-46" width="40" height="6" rx="2" fill="#AEB8C4"/>${ready?'':`<path d="M-8 -54 q3 -6 0 -10 M4 -54 q3 -6 0 -10" stroke="#fff" stroke-width="2" fill="none" opacity="${0.5+0.5*Math.sin(t*4)}"/>`}</g>`;}
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=roomBg();
 const ready=t>A[5]; w+=oven(120,256,t,ready)+timerProp(98,178,t,on(5));
 w+=momHen(142,224,.42,{wr:on(1)?-60:0,eyes:'happy',mouth:mouthFor(B,t,'mom')});
 let ce='open',cwl=0,cwr=0,cj=0,body=C.body;
 if(on(0)){ce='sad';cwr=-70+Math.sin(t*12)*15;cj=3*Math.abs(Math.sin(t*12));body=mix(C.body,'#FF8C6B',0.25);}
 if(on(2))ce='sad'; if(t>A[3])ce='happy';
 if(on(3)||on(4)){cj=4*Math.abs(Math.sin(t*Math.PI*2.2));cwl=60+30*Math.sin(t*8);cwr=-60-30*Math.sin(t*8);}
 if(on(5)||on(6)){cj=8*Math.abs(Math.sin(t*Math.PI*1.6));cwl=110;cwr=-110;}
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(56,226,.5,{jump:cj,wl:cwl,wr:cwr,eyes:ce,body,mouth:mouthFor(B,t,'chick')},t);
 if(t>A[6])w+=`<g transform="translate(86 222)"><circle r="6" fill="#D9A066"/><circle cx="-2" cy="-1" r="1.2" fill="#6B3F24"/><circle cx="2" cy="2" r="1.2" fill="#6B3F24"/></g>`;
 if(on(3)||on(4))w+=partyNotes(70,196,t);
 if(on(2))w+=fxTears(56,212,t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('NOW!',t,0.15,A[1]-0.1,118,'#F2545B')+bigWord('TICK TOCK ♪',t,A[4],A[5]-0.1,118,'#9B6CE0')+bigWord('DING!',t,A[5],A[6]-0.1,118,'#FF8C2B')+confetti(t,A[6],3);};
