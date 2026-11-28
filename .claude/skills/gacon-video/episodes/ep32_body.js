// Tập 32 · That's Mine! (KHUÔN MỚI: không intro, ~30s, vào thẳng xung đột)
const EP={};
const LINES=[
 ['playfully',"That's mine! Give it back!"],
 ['sweetly','Grabbing makes friends sad.'],
 ['excited','Froggy, ask first!'],
 ['sweetly','Can I play, please?','frog'],
 ['delighted',"Yes! Let's trade!"],
 ['cheerfully','Car for you, ball for me!'],
 ['joyful','Vroom! Boing! So much fun!'],
 ['cheerfully','Ask first, then play! Bye-bye!'],
];
let B;
EP.init=function(){
  B=setupEpisode(LINES,{ep:"That's Mine!"});
  EP.SHOTS=shotsAt(B,[[-1,1.3,94,236,1.38,94,236],[1,1.55,66,226,1.62,66,224],[2,1.1,92,238,1.15,92,238],[3,1.5,122,250,1.58,122,250],[4,1.08,92,238,1.12,92,238],[7,1.15,92,238,1.2,92,238]]);
  const A=B.at; EP.SFX=[[0.05,'whoosh',.4],[0.4,'whoosh',.3],[A[1],'thud',.2],[A[2],'ting2093',.35],[A[4],'pop',.5],[A[5]+0.3,'whoosh',.3],[A[5]+0.9,'pop',.4],[A[6],'boing',.4],[A[6]+0.5,'boing',.3],[A[6],'applause',1]];
};
EP.main=function(t){
  const A=B.at, on=i=>lineOn(B,t,i);
  let w=meadow(t);
  const fx=126, cx=62;
  // xe: giằng co giữa hai bạn (0→A[4]) rồi đổi: xe sang Ếch, bóng sang Gà Con
  let carX=t<A[1]?94+Math.sin(t*11)*7:112, carY=268, ballX=146, ballY=272;
  if(t>A[5]){const u=eIO(prog(t,A[5]+0.2,A[5]+1.0)); ballX=lerp(150,84,u); ballY=272-22*Math.sin(Math.PI*u); carX=lerp(112,108,u);}
  if(t>A[6]){carX=108+Math.sin((t-A[6])*3)*14; ballX=84; ballY=272-Math.abs(Math.sin((t-A[6])*5))*14;}
  w+=toyCar(carX,carY,0,1.0,'#F2545B')+ballProp(ballX,ballY,7,t*120);
  let ce='happy',cwl=0,cwr=0,cj=0,body=C.body,rot=0;
  if(on(0)){ce='sad'; cwr=-60+Math.sin(t*11)*20; rot=6; body=mix(C.body,'#FF8C6B',0.3);}
  if(on(1)){ce='sad';}
  if(on(2)){ce='happy'; cwl=110*eOut(prog(t,A[2],A[2]+0.3));}
  if(on(4)){cj=6*Math.abs(Math.sin(t*Math.PI*1.6)); cwl=90; cwr=-90;}
  if(on(6)){cj=8*Math.abs(Math.sin(t*Math.PI*1.6)); cwl=110; cwr=-110;}
  if(t>A[7])cwr=waveWR(t,A[7]);
  w+=selChick(cx,226,.5,{rot,jump:cj,wl:cwl,wr:cwr,eyes:ce,body,mouth:mouthFor(B,t,'chick')},t);
  const fSad=t<A[3]; const fj=on(6)?6*Math.abs(Math.sin(t*Math.PI*1.6+1)):0;
  w+=`<g transform="translate(${fx} ${266-fj}) scale(1.6) translate(${-fx} ${-266})">${frog(fx,266,{puff:mouthFor(B,t,'frog'),blink:fSad?((t%1.4)>0.7):((t%3)>2.85),jumpK:fj>2?1:0})}</g>`;
  if(on(0))w+=`<path d="M${cx+28} 212 l6 -4 m-6 0 l6 4" stroke="#F2545B" stroke-width="2" stroke-linecap="round"/>`;
  if(on(1))w+=fxTears(cx,212,t);
  if(on(2))w+=fxBulb(cx,176,t,A[2]+0.05);
  if(t>A[6])w+=fxHearts(94,210,t,A[6]);
  w+=wind(t);
  let s=`<g transform="${cam(t)}">${w}</g>`;
  s+=bigWord('MINE!',t,0.15,A[1]-0.1,118,'#F2545B')+bigWord('ASK FIRST!',t,A[2]+0.2,A[3]-0.1,118,'#45B6F0')+bigWord('TRADE!',t,A[4]+0.1,A[6]-0.1,118,'#3FAE5A');
  return s+confetti(t,A[6],3);
};
