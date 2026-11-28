// Tập 41 · Excuse Me! (va vào bạn, xin lỗi và giúp)
const EP={};
const LINES=[['surprised','Bump! Oh no, the tower!'],['sweetly','Little Chick did not look.'],['excited','Say: excuse me!'],['sweetly',"Excuse me, Froggy. I'm sorry!"],['happily',"That's okay!",'frog'],['cheerfully',"Let's build it together!"],['joyful','One, two, three! All done!'],['cheerfully','Say excuse me! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'Excuse Me!'});
 EP.SHOTS=shotsAt(B,[[-1,1.3,96,240,1.36,96,240],[1,1.55,74,226,1.62,74,224],[2,1.1,96,238,1.15,96,238],[4,1.5,128,252,1.58,128,252],[5,1.15,100,240,1.2,100,240],[7,1.1,96,238,1.15,96,238]]);
 const A=B.at; EP.SFX=[[0.4,'thud',.4],[0.45,'crack',.5],[0.5,'thud',.3],[A[2],'ting2093',.35],[A[4],'ribbit',.4],...[0,1,2].map(k=>[A[6]+k*0.6,'pop',.45]),...[0,1,2].map(k=>[A[6]+k*0.6+0.02,'ting'+[1047,1319,1568][k],.3]),[A[6]+1.6,'applause',1]];};
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); let w=meadow(t);
 let n=4, fall=0; if(t>0.45&&t<A[5]){fall=eOut(clamp((t-0.45)/0.5));} if(t>=A[5]){n=0; for(let k=0;k<3;k++) if(t>A[6]+k*0.6)n=k+1; if(t>A[7])n=4;}
 w+=towerProp(104,272,n,fall);
 w+=frogAt(138,266,{puff:mouthFor(B,t,'frog'),blink:t<A[4]&&t>0.6?((t%1.4)>0.7):((t%3)>2.85)},1.4);
 let cx=t<0.45?lerp(40,86,prog(t,0,0.45)):(t<A[5]?lerp(86,70,eOut(prog(t,0.45,1.0))):74), rot=t<0.45?-10:0;
 let ce='happy',cwl=0,cwr=0,cj=0;
 if(t>0.45&&t<A[2])ce='wow'; if(on(1))ce='sad'; if(on(3)){ce='sad';cwr=-50;} if(t>A[4])ce='happy';
 for(let k=0;k<3;k++){const b=A[6]+k*0.6; if(t>b&&t<b+0.4)cj=5*Math.sin(Math.PI*(t-b)/0.4);}
 if(t>A[6]+1.6&&t<A[7]){cwl=110;cwr=-110;}
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(cx,226,.48,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 if(t>0.45&&t<1.2)w+=`<text x="96" y="214" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="12" fill="#F2545B" stroke="#fff" stroke-width="3" paint-order="stroke">BUMP!</text>`;
 if(t>A[4])w+=fxHearts(110,210,t,A[4]); w+=wind(t);
 let s=`<g transform="${cam(t)}">${w}</g>`;
 for(let k=0;k<3;k++){const b=A[6]+k*0.6; s+=bigNum(k+1,t,b,b+0.58);}
 return s+bigWord('BUMP!',t,0.4,A[1]-0.1,118,'#F2545B')+bigWord('EXCUSE ME!',t,A[2],A[4]-0.1,118,'#45B6F0')+confetti(t,A[6]+1.6,3);};
