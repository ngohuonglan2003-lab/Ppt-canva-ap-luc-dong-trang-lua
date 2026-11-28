// Tập 40 · Too Loud! (trong nhà nói nhỏ, ngoài trời được hét)
const EP={};
const LINES=[['excited','Yaaay! Wheee!'],['surprised','Waaah! The baby woke up!'],['curious','Oops! Too loud.'],['sweetly','Inside, we use a quiet voice.'],['sweetly','Shh! Quiet voice, like this.'],['happily','The baby is sleeping again.'],['excited','Outside, we can be loud! Yay!'],['cheerfully','Quiet inside, loud outside! Bye-bye!']];
let B;
EP.init=function(){B=setupEpisode(LINES,{ep:'Too Loud!'});
 EP.SHOTS=shotsAt(B,[[-1,1.35,80,232,1.42,80,232],[1,1.55,120,244,1.62,120,244],[2,1.5,66,226,1.58,66,224],[3,1.15,92,238,1.2,92,238],[6,1.05,92,238,1.1,92,238]]);
 const A=B.at; EP.SFX=[[0,'noambience',0],[0.1,'boing',.5],[0.5,'ting2349',.4],[A[1],'boom',.15],[A[4],'whoosh',.2],[A[5],'ting784',.25],[A[6]-0.3,'whoosh',.5],[A[6],'applause',1]];};
EP.main=function(t){const A=B.at,on=i=>lineOn(B,t,i); const outside=t>A[6]-0.2;
 let w=outside?meadow(t):roomBg('#F3ECFF','#D8CCEE');
 if(!outside){w+=crib(122,268); const awake=t>A[1]&&t<A[5]; w+=duckStand(122,256+Math.sin(t*3)*0.5,{s:0.8,eyes:awake?'sad':'happy',flap:awake?Math.abs(Math.sin(t*10)):0});
  if(awake)w+=fxTears(128,240,t); if(!awake&&t>A[5]){for(let k=0;k<2;k++){const ph=((t*0.5+k/2)%1); w+=`<text x="${130+ph*10}" y="${236-ph*20}" font-family="'Baloo 2'" font-weight="800" font-size="${6+ph*4}" fill="#9B6CE0" opacity="${Math.sin(Math.PI*ph)}">z</text>`;}}}
 let ce='happy',cwl=0,cwr=0,cj=0;
 if(on(0)){cj=8*Math.abs(Math.sin(t*Math.PI*2));cwl=110;cwr=-110;}
 if(on(1)||on(2))ce='wow'; if(on(4)){cwl=-70;ce='happy';}
 if(on(6)){cj=10*Math.abs(Math.sin(t*Math.PI*1.8));cwl=110;cwr=-110;}
 if(t>A[7])cwr=waveWR(t,A[7]);
 w+=selChick(62,226,.5,{jump:cj,wl:cwl,wr:cwr,eyes:ce,mouth:mouthFor(B,t,'chick')},t);
 if(on(0)||on(6))for(let k=0;k<3;k++){const r=10+((t*30+k*8)%24); w+=`<path d="M${82+r} ${206-r*0.4} q6 ${r*0.4} 0 ${r*0.8}" stroke="#F2545B" stroke-width="2" fill="none" opacity="${1-r/34}"/>`;}
 if(on(4))w+=`<text x="38" y="196" font-family="'Baloo 2'" font-weight="800" font-size="14" fill="#45B6F0">shh…</text>`;
 if(outside)w+=wind(t);
 return `<g transform="${cam(t)}">${w}</g>`+bigWord('YAAAY!',t,0.15,A[1]-0.1,118,'#F2545B')+bigWord('QUIET VOICE',t,A[3],A[5]-0.1,118,'#9B6CE0')+bigWord('LOUD! YAY!',t,A[6],A[7]-0.1,118,'#3FAE5A')+confetti(t,A[6],3);};
