// Tập 33 · No Biting!
const EP={};
const LINES=[['surprised',"Ouch! Don't bite me!"],['sweetly','Duckie is very mad.'],['cheerfully','Teeth are for food!'],['excited','Use your words, Duckie!'],['playfully','I am mad! Grrr!','duck'],['cheerfully',"Let's stomp it out!"],['joyful','Stomp, stomp! All better!'],['cheerfully','No biting, use words! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'No Biting!'});
 EP.SHOTS=shotsAt(B,[[-1,1.35,92,236,1.42,92,236],[1,1.55,118,244,1.62,118,242],[2,1.15,92,238,1.2,92,238],[4,1.55,118,244,1.62,118,242],[5,1.05,92,238,1.1,92,238]]);
 const A=B.at; EP.SFX=[[0.1,'whoosh',.4],[0.35,'thud',.4],[0.4,'boing',.3],[A[2]+0.4,'munch',.6],[A[4],'boing',.2],...[0,1,2,3].map(k=>[A[6]+k*0.5,'thud',.45]),[A[6],'applause',1]];};
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=meadow(t);
 let dx=t<A[0]+0.9?lerp(122,100,Math.sin(Math.PI*prog(t,0,0.9))):122, de='sad', dq=mouthFor(B,t,'duck'), df=0, dj=0;
 if(on(0)&&t<0.9)dq=Math.max(dq,0.9);
 if(on(2)&&t>A[2]+0.4){dq=Math.abs(Math.sin(t*12));de='happy';}
 if(t>A[3])de='happy'; if(on(4)){de='sad';df=Math.abs(Math.sin(t*10));}
 let ce='wow',cwl=0,cwr=0,cj=0,rot=0;
 if(t>0.9)ce='open'; if(t>A[2])ce='happy'; if(on(0)){rot=-8;cwr=50;}
 const st=(on(5)||on(6))?Math.abs(Math.sin(t*Math.PI*2)):0; cj=8*st; dj=8*Math.abs(Math.sin(t*Math.PI*2+1))*(on(5)||on(6)?1:0);
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(62,226,.5,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 w+=duckStand(dx,252-dj,{s:1.5,flap:df||(t>A[7]?(Math.sin(t*12)+1)/2:0),eyes:de,quack:dq});
 if(on(2)){const bite=t>A[2]+0.4; w+=`<g transform="translate(${dx-26} 236)"><circle r="8" fill="#F2545B"/>${bite?'<circle cx="-6" cy="-2" r="4" fill="#BFE7FA"/>':''}<path d="M0 -8 q2 -5 4 -6" stroke="#6B3F24" stroke-width="1.5" fill="none"/></g>`;}
 if(on(1)||on(4))w+=fxSteam(122,214,t);
 if(on(0))w+=`<path d="M86 218 l5 -5 m0 5 l-5 -5" stroke="#F2545B" stroke-width="2"/>`;
 if(t>A[6])w+=fxHearts(92,210,t,A[6]); w+=wind(t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('OUCH!',t,0.15,A[1]-0.1,118,'#F2545B')+bigWord('TEETH = FOOD',t,A[2],A[3]-0.1,118,'#FF8C2B')+bigWord('STOMP!',t,A[5]+0.2,A[7]-0.1,118,'#9B6CE0')+confetti(t,A[6],3);};
