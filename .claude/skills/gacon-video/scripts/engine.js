// Vùng an toàn YouTube Shorts / TikTok (khung 720x1280): trên 0–220px bị thanh trạng thái + nút che,
// dưới 950–1280px bị tên kênh/tiêu đề che, phải 625–720px bị cột nút Thích/Bình luận che.
(function(){const st=document.createElement('style');st.textContent=`#cap{top:236px!important;max-width:470px!important;font-size:46px!important;padding:14px 30px 8px!important;border-radius:34px!important}#logo{top:260px!important}#ep{top:450px!important}`;document.head.appendChild(st);})();
if(typeof STORYCFG!=='undefined')storyEpisode(STORYCFG);  // tập dạng truyện 6 câu
if(typeof EP!=='undefined'&&EP.init)EP.init();  // tập mới: tính mốc thời gian từ LINES trước khi engine đọc EP
// Gà Con engine: shared drawing, camera, intro, captions, render. Episode file must define EP before loading.
const INTRO=EP.INTRO??4, MAIN=EP.MAIN, TOTAL=INTRO+MAIN, END=EP.END;

const C={sky0:'#9EDCFF',sky1:'#E6F7FF',ground:'#7CCB5E',ground2:'#6BBE4E',grass:'#5DB548',body:'#FFCC33',wing:'#FFB81C',beak:'#FF8C2B',eye:'#2E2A3B',cheek:'#FF8FA8',
 apple:'#F2545B',leaf:'#3FAE5A',trunk:'#A86A3D',canopy:'#3FAE5A',canopy2:'#5CC46F',cloud:'#FFFFFF',ink:'#1D3557',num:'#FF8C2B',sun:'#FFD84D',ray:'#FFE58A',bird:'#45B6F0',bird2:'#FF8FA8'};
const LANG=EP.LANG;
let lang='vi';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,u)=>a+(b-a)*u;
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const eIn=u=>u*u, eOut=u=>1-(1-u)*(1-u), eIO=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
function eBack(u){const c1=1.9,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)}
function popScale(t,a,d=0.35){ if(t<a)return 0; return eBack(clamp((t-a)/d)); }
function pulse(t,a,d=0.5){ if(t<a||t>a+d)return 1; return 1+0.38*Math.sin(Math.PI*(t-a)/d); }
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}


/* ---------- shared pieces ---------- */
function apple(x,y,s=1,rot=0,shadow=false){
  let g='';
  if(shadow)g+=`<ellipse cx="${x}" cy="${y+11*s+1}" rx="${10*s}" ry="${2.4*s}" fill="#000" opacity=".13"/>`;
  g+=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
   <path d="M0 -9 q1 -6 3 -8" stroke="#6B3F24" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <ellipse cx="6" cy="-15" rx="5.5" ry="2.8" transform="rotate(-25 6 -15)" fill="${C.leaf}"/>
   <path d="M0 -8 C -6 -13, -13 -9, -12 0 C -11 9, -5 12, 0 10 C 5 12, 11 9, 12 0 C 13 -9, 6 -13, 0 -8 Z" fill="${C.apple}"/>
   <ellipse cx="-5.5" cy="-3" rx="2.6" ry="4" transform="rotate(20 -5.5 -3)" fill="#fff" opacity=".55"/></g>`;
  return g;
}
function chick(o){
  const {sy=1,jump=0,wl=0,wr=0,eyes='open',mouth=0,hat=false,body=C.body}=o;
  let s=`<ellipse cx="0" cy="70" rx="${48-jump*.25}" ry="8" fill="#000" opacity="${.15-jump*.002}"/>`;
  s+=`<g transform="translate(0 ${-jump}) translate(0 68) scale(${2-sy} ${sy}) translate(0 -68)">`;
  s+=`<ellipse cx="-18" cy="64" rx="11" ry="5" fill="${C.beak}"/><ellipse cx="18" cy="64" rx="11" ry="5" fill="${C.beak}"/>`;
  s+=`<g transform="rotate(${wl} -50 0)"><ellipse cx="-60" cy="14" rx="14" ry="22" transform="rotate(25 -60 14)" fill="${C.wing}"/></g>`;
  s+=`<g transform="rotate(${wr} 50 0)"><ellipse cx="60" cy="14" rx="14" ry="22" transform="rotate(-25 60 14)" fill="${C.wing}"/></g>`;
  s+=`<path d="M-8 -58 C -12 -84, 4 -86, 2 -61 C 8 -80, 24 -76, 10 -57 Z" fill="${C.wing}"/>`;
  s+=`<circle cx="0" cy="0" r="62" fill="${body}"/>`;
  s+=`<ellipse cx="-24" cy="-32" rx="16" ry="9" transform="rotate(-30 -24 -32)" fill="#fff" opacity=".35"/>`;
  if(eyes==='happy') s+=`<path d="M-31 -9 q9 -11 18 0 M13 -9 q9 -11 18 0" fill="none" stroke="${C.eye}" stroke-width="4.5" stroke-linecap="round"/>`;
  else if(eyes==='sleep') s+=`<path d="M-31 -12 q9 8 18 0 M13 -12 q9 8 18 0" fill="none" stroke="${C.eye}" stroke-width="4" stroke-linecap="round"/>`;
  else if(eyes==='sad'){ s+=`<circle cx="-22" cy="-10" r="8" fill="${C.eye}"/><circle cx="22" cy="-10" r="8" fill="${C.eye}"/><circle cx="-19" cy="-13" r="2.6" fill="#fff"/><circle cx="25" cy="-13" r="2.6" fill="#fff"/><path d="M-32 -21 L-14 -27 M32 -21 L14 -27" stroke="${C.eye}" stroke-width="3.5" stroke-linecap="round"/><path d="M-6 22 q6 -4 12 0" stroke="${C.eye}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`; }
  else if(eyes==='blink') s+=`<path d="M-30 -12 h16 M14 -12 h16" stroke="${C.eye}" stroke-width="4" stroke-linecap="round"/>`;
  else{const r=(eyes==='wow'||eyes==='shock'||eyes==='scared')?11:8.5;
    s+=`<circle cx="-22" cy="-12" r="${r}" fill="${C.eye}"/><circle cx="22" cy="-12" r="${r}" fill="${C.eye}"/>`;
    s+=`<circle cx="-18.5" cy="-16" r="${r*.33}" fill="#fff"/><circle cx="25.5" cy="-16" r="${r*.33}" fill="#fff"/>`;
    // biểu cảm mạnh cho giây 0 (hook): shock = hoảng, mad = giận, scared = sợ
    if(eyes==='shock')s+=`<path d="M-33 -31 q11 -9 22 0 M11 -31 q11 -9 22 0" fill="none" stroke="${C.eye}" stroke-width="3.6" stroke-linecap="round"/>`;
    if(eyes==='mad')s+=`<path d="M-34 -30 L-12 -21 M34 -30 L12 -21" stroke="${C.eye}" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="-38" cy="10" rx="12" ry="7" fill="#F2545B" opacity=".45"/><ellipse cx="38" cy="10" rx="12" ry="7" fill="#F2545B" opacity=".45"/>`;
    if(eyes==='scared')s+=`<path d="M-33 -24 L-13 -31 M33 -24 L13 -31" stroke="${C.eye}" stroke-width="3.6" stroke-linecap="round"/><path d="M48 -34 q6 9 0 13 q-6 -4 0 -13Z" fill="#7FC8F8"/>`;}
  s+=`<ellipse cx="-38" cy="10" rx="10" ry="6" fill="${C.cheek}" opacity=".85"/><ellipse cx="38" cy="10" rx="10" ry="6" fill="${C.cheek}" opacity=".85"/>`;
  const m=clamp(mouth);
  if(m<0.06){ s+=`<path d="M-11 2 L11 2 L0 11 Z" fill="${C.beak}"/>`; }
  else{
    s+=`<ellipse cx="0" cy="${5+3*m}" rx="${7+2*m}" ry="${2+5*m}" fill="#B23A48"/>`;
    s+=`<ellipse cx="0" cy="${7+6*m}" rx="${3.5+1.5*m}" ry="${1.2+1.6*m}" fill="#FF8FA8"/>`;
    s+=`<path d="M-8.5 ${5+6*m} L8.5 ${5+6*m} L0 ${11+8*m} Z" fill="#F27A1F"/>`;
    s+=`<path d="M-11.5 ${1-m} L11.5 ${1-m} L0 ${8.5-m} Z" fill="${C.beak}"/>`;
  }
  if(hat){ s+=`<path d="M-44 -40 Q-6 -112 46 -86 Q30 -62 40 -40 Z" fill="#E63946"/><circle cx="48" cy="-86" r="10" fill="#fff"/><rect x="-50" y="-48" width="96" height="16" rx="8" fill="#fff"/>`; }
  return s+`</g>`;
}
function sun(x,y,r,t){
  let s=`<g transform="translate(${x} ${y})"><g transform="rotate(${t*25})">`;
  for(let i=0;i<12;i++){const L=r*(i%2?0.55:0.8)*(1+0.12*Math.sin(t*4+i));
    s+=`<rect x="${-r*0.13}" y="${-(r*1.25+L)}" width="${r*0.26}" height="${L}" rx="${r*0.13}" fill="${C.ray}" transform="rotate(${i*30})"/>`;}
  s+=`</g><circle r="${r*1.12}" fill="${C.ray}" opacity=".45"/><circle r="${r}" fill="${C.sun}"/>`;
  const bl=(t%4)>3.85;
  s+= bl?`<path d="M${-r*.45} ${-r*.12} h${r*.3} M${r*.15} ${-r*.12} h${r*.3}" stroke="${C.ink}" stroke-width="${r*.1}" stroke-linecap="round"/>`
        :`<circle cx="${-r*.32}" cy="${-r*.12}" r="${r*.11}" fill="${C.ink}"/><circle cx="${r*.32}" cy="${-r*.12}" r="${r*.11}" fill="${C.ink}"/>`;
  s+=`<path d="M${-r*.32} ${r*.22} q${r*.32} ${r*.3} ${r*.64} 0" fill="none" stroke="${C.ink}" stroke-width="${r*.09}" stroke-linecap="round"/>`;
  s+=`<circle cx="${-r*.55}" cy="${r*.16}" r="${r*.14}" fill="${C.cheek}" opacity=".7"/><circle cx="${r*.55}" cy="${r*.16}" r="${r*.14}" fill="${C.cheek}" opacity=".7"/></g>`;
  return s;
}
function bird(x,y,s,t,dir,col){
  const f=Math.sin(t*14); // flap
  return `<g transform="translate(${x} ${y}) scale(${dir*s} ${s})">
   <path d="M-1 0 Q -6 ${-9*f} -11 ${-6*f-1} Q -6 ${-2*f} -1 1 Z" fill="${col}" opacity=".85"/>
   <ellipse cx="0" cy="1" rx="6" ry="3.6" fill="${col}"/><circle cx="5" cy="-1.5" r="3" fill="${col}"/>
   <circle cx="6" cy="-2.2" r=".8" fill="${C.ink}"/><path d="M7.8 -1.6 l2.6 .8 l-2.6 .8 Z" fill="${C.beak}"/>
   <path d="M-5 0 l-4 -2 l0 4 Z" fill="${col}"/>
   <path d="M1 0 Q -3 ${-10*f} -8 ${-8*f-2} Q -3 ${-3*f} 1 1.5 Z" fill="${col}"/></g>`;
}
function gust(t){return 0.5+0.5*Math.max(0,Math.sin(t*0.9-1))*1.6}
function birds(t){
  let s='';
  const B=[[0,20,62,1,C.bird,.9],[3.5,14,38,1,C.bird2,.75],[7,26,104,-1,C.bird,.8]];
  B.forEach(([off,sp,yb,dir,col,sc],i)=>{const per=260/sp; const u=((t+off*3)%per)/per;
    const x=dir>0? -40+u*260 : 220-u*260; const y=yb+6*Math.sin(t*1.7+i*2);
    s+=bird(x,y,sc,t+i,dir,col);});
  return s;
}
function wind(t){
  let s='';
  // streaks
  for(let k=0;k<3;k++){const per=5.5; const ph=((t+k*1.9)%per); if(ph>1.8)continue; const u=ph/1.8;
    const x=-50+u*280, y=70+k*55+4*Math.sin(t*2+k); const op=Math.sin(Math.PI*u)*.8;
    s+=`<path d="M${x} ${y} q8 -5 16 0 t16 0 q6 3 9 -2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="${op}"/>`;}
  // flying leaves
  for(let k=0;k<4;k++){const per=7+k; const ph=((t+k*2.3)%per)/per; const x=-20+ph*230; const y=120+k*40+10*Math.sin(t*2.5+k*2)+ph*20;
    s+=`<ellipse cx="${x}" cy="${y}" rx="4" ry="2" fill="${k%2?C.canopy2:C.leaf}" transform="rotate(${(t*200+k*90)%360} ${x} ${y})"/>`;}
  return s;
}
function grass(t){
  let s=''; const g=gust(t);
  const X=[8,24,38,58,102,118,128,170,15,80,112,160];
  X.forEach((x,i)=>{const y=i<8?282:302; const a=(Math.sin(t*2.4+x*.15)*7+g*6);
    s+=`<g transform="rotate(${a} ${x} ${y})"><path d="M${x-3} ${y} q-2 -7 -4 -11 q4 5 5 11 Z M${x} ${y} q0 -9 1 -14 q2 7 1 14 Z M${x+3} ${y} q2 -6 5 -10 q-3 5 -3 10 Z" fill="${C.grass}"/></g>`;});
  // flowers
  [[20,286,'#FF8FA8'],[112,290,'#FFFFFF'],[166,288,'#FFCC33'],[60,306,'#FFFFFF']].forEach(([x,y,c],i)=>{const a=Math.sin(t*2+i*1.3)*9+g*7;
    s+=`<g transform="rotate(${a} ${x} ${y})"><path d="M${x} ${y} L${x} ${y-12}" stroke="${C.leaf}" stroke-width="1.6"/>`;
    for(let p=0;p<5;p++){const an=p*72*Math.PI/180; s+=`<circle cx="${x+3.2*Math.cos(an)}" cy="${y-12+3.2*Math.sin(an)}" r="2.6" fill="${c}"/>`;}
    s+=`<circle cx="${x}" cy="${y-12}" r="2" fill="#FFB81C"/></g>`;});
  return s;
}
function sky(t,sunY=56){
  let s=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky0}"/><stop offset="1" stop-color="${C.sky1}"/></linearGradient></defs>`;
  s+=`<rect x="-320" y="-40" width="820" height="400" fill="url(#sky)"/>`;
  s+=sun(150,sunY,12,t);
  const g=gust(t);
  const cx1=((20+t*3*g)%240)-40, cx2=((120+t*2*g)%240)-40;
  s+=`<g fill="${C.cloud}"><circle cx="${cx1}" cy="88" r="11"/><circle cx="${cx1+14}" cy="82" r="15"/><circle cx="${cx1+28}" cy="89" r="10"/></g>`;
  s+=`<g fill="${C.cloud}" opacity=".95"><circle cx="${cx2}" cy="200" r="8"/><circle cx="${cx2+10}" cy="195" r="11"/><circle cx="${cx2+21}" cy="201" r="7"/></g>`;
  s+=birds(t);
  return s;
}
function hills(){return `<path d="M-320 268 Q-200 240 -100 262 T80 254 Q160 238 240 258 T500 252 L500 440 L-320 440 Z" fill="${C.ground2}"/><path d="M-320 278 Q-120 256 90 276 Q300 256 500 278 L500 440 L-320 440 Z" fill="${C.ground}"/>`;}

function mouthAt(T){const E=window.ENV;if(!E)return 0;const i=Math.round(T*100);let e=0;for(let k=i-2;k<=i+2;k++)if(E[k]>e)e=E[k];return clamp((e-0.08)/0.55);}

/* ---------- bạn bè dùng chung (Vịt đứng, đầu con vật, Ếch) ---------- */
function duckStand(x,y,o){
  const {s=1,flap=0,quack=0,eyes='open'}=o;
  let g=`<g transform="translate(${x} ${y}) scale(${-s} ${s})">`;
  g+=`<ellipse cx="0" cy="13" rx="15" ry="3" fill="#000" opacity=".12"/><ellipse cx="-5" cy="11" rx="4" ry="2" fill="${C.beak}"/><ellipse cx="5" cy="11" rx="4" ry="2" fill="${C.beak}"/>`;
  g+=`<path d="M-12 -2 L-19 -8 L-15 1 Z" fill="#FFE27A"/><ellipse cx="0" cy="0" rx="14" ry="10.5" fill="#FFE27A"/>`;
  g+=`<g transform="rotate(${-flap*50} -2 -3)"><ellipse cx="-3" cy="-1" rx="7.5" ry="5" fill="#FFD23F"/></g>`;
  g+=`<circle cx="8" cy="-11" r="8" fill="#FFE27A"/><path d="M6 -19 q2 -6 5 -1 q2 -5 4 0" fill="#45B6F0"/>`;
  if(eyes==='happy') g+=`<path d="M8 -13 q2.2 -2.6 4.4 0" stroke="${C.eye}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  else if(eyes==='sad') g+=`<circle cx="10.5" cy="-12" r="1.9" fill="${C.eye}"/><path d="M8 -16.5 l5 1.2" stroke="${C.eye}" stroke-width="1.1" stroke-linecap="round"/>`;
  else g+=`<circle cx="10.5" cy="-12.5" r="1.9" fill="${C.eye}"/><circle cx="11.1" cy="-13.2" r=".6" fill="#fff"/>`;
  g+=`<circle cx="8" cy="-8" r="1.8" fill="${C.cheek}" opacity=".8"/>`;
  const q=quack*3;
  g+=`<path d="M14 ${-10-q*.3} q6 -1 8 ${1-q*.2} q-4 1.5 -8 1 Z" fill="${C.beak}"/><path d="M14 ${-8.5+q*.2} q5 ${0.5+q} 7 ${1.5+q*.6} q-4 0.5 -7 -0.5 Z" fill="#F27A1F"/>`;
  return g+'</g>';
}
function animal(k,talk,blink){
  const m=clamp(talk); let s='';
  const eye=(x,y)=> blink?`<path d="M${x-3} ${y} h6" stroke="${C.eye}" stroke-width="2" stroke-linecap="round"/>`:`<circle cx="${x}" cy="${y}" r="3.2" fill="${C.eye}"/><circle cx="${x+1}" cy="${y-1.2}" r="1" fill="#fff"/>`;
  const mouth=(y,c)=>m>0.08?`<ellipse cx="0" cy="${y+2*m}" rx="${3+2*m}" ry="${1+4*m}" fill="#B23A48"/>`:`<path d="M-4 ${y} q2 2 4 0 q2 2 4 0" stroke="${c}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  if(k===0){ // mèo
    s+=`<path d="M-20 -8 L-16 -30 L-4 -18 Z M20 -8 L16 -30 L4 -18 Z" fill="#FF9F43"/><path d="M-16 -12 L-14 -24 L-8 -17 Z M16 -12 L14 -24 L8 -17 Z" fill="#FFC6A5"/>`;
    s+=`<circle r="22" fill="#FFB25B"/><path d="M-6 -21 l2 7 M0 -22 l0 7 M6 -21 l-2 7" stroke="#E8873A" stroke-width="2.4" stroke-linecap="round"/>`;
    s+=eye(-8,-3)+eye(8,-3)+`<path d="M-2.5 4 L2.5 4 L0 7 Z" fill="#FF7A9A"/>`+mouth(9,C.eye);
    s+=`<path d="M-10 6 h-12 M-10 9 l-11 3 M10 6 h12 M10 9 l11 3" stroke="${C.eye}" stroke-width="1" opacity=".6"/>`;
  } else if(k===1){ // chó
    s+=`<circle r="22" fill="#D29E6B"/><ellipse cx="-21" cy="-2" rx="7" ry="15" transform="rotate(18 -21 -2)" fill="#8B5A3C"/><ellipse cx="21" cy="-2" rx="7" ry="15" transform="rotate(-18 21 -2)" fill="#8B5A3C"/>`;
    s+=`<ellipse cx="0" cy="8" rx="12" ry="9" fill="#F1D7B5"/>`+eye(-8,-5)+eye(8,-5)+`<ellipse cx="0" cy="3" rx="4" ry="3" fill="${C.eye}"/>`;
    s+= m>0.08?`<ellipse cx="0" cy="${11+2*m}" rx="${3.5+2*m}" ry="${1+4*m}" fill="#B23A48"/><ellipse cx="0" cy="${13+4*m}" rx="3" ry="${1.5+2*m}" fill="#FF7A9A"/>`:mouth(10,C.eye);
  } else if(k===2){ // bò
    s+=`<path d="M-14 -18 q-6 -10 -2 -14 q3 6 7 9 Z M14 -18 q6 -10 2 -14 q-3 6 -7 9 Z" fill="#F5E6C8"/>`;
    s+=`<ellipse cx="-24" cy="-8" rx="8" ry="4.5" transform="rotate(-20 -24 -8)" fill="#fff"/><ellipse cx="24" cy="-8" rx="8" ry="4.5" transform="rotate(20 24 -8)" fill="#fff"/>`;
    s+=`<ellipse rx="21" ry="22" fill="#FFFFFF"/><path d="M-21 -8 q8 -10 14 -4 q-2 10 -14 10 Z" fill="#2E2A3B"/><circle cx="12" cy="-14" r="5" fill="#2E2A3B"/>`;
    s+=eye(-8,-3)+eye(8,-3)+`<ellipse cx="0" cy="11" rx="14" ry="9" fill="#FFB3C1"/><ellipse cx="-5" cy="9" rx="2" ry="2.6" fill="#C9677E"/><ellipse cx="5" cy="9" rx="2" ry="2.6" fill="#C9677E"/>`;
    if(m>0.08)s+=`<ellipse cx="0" cy="${15+m}" rx="${4+2*m}" ry="${1+3*m}" fill="#B23A48"/>`;
  } else { // cừu
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2; s+=`<circle cx="${Math.cos(a)*19}" cy="${Math.sin(a)*19-2}" r="9" fill="#FFFFFF"/>`;}
    s+=`<ellipse cx="-17" cy="0" rx="7" ry="3.5" transform="rotate(25 -17 0)" fill="#5D5A6B"/><ellipse cx="17" cy="0" rx="7" ry="3.5" transform="rotate(-25 17 0)" fill="#5D5A6B"/>`;
    s+=`<ellipse cx="0" cy="2" rx="13" ry="16" fill="#6E6A80"/><circle cx="0" cy="-14" r="8" fill="#FFFFFF"/><circle cx="-7" cy="-12" r="6" fill="#FFFFFF"/><circle cx="7" cy="-12" r="6" fill="#FFFFFF"/>`;
    s+=eye(-5,0).replace(/#2E2A3B/g,'#fff').replace('fill="#fff"/>','fill="#2E2A3B"/>')+eye(5,0).replace(/#2E2A3B/g,'#fff').replace('fill="#fff"/>','fill="#2E2A3B"/>');
    s+= m>0.08?`<ellipse cx="0" cy="${10+m}" rx="${3+2*m}" ry="${1+3*m}" fill="#B23A48"/>`:`<path d="M-3 10 q3 2 6 0" stroke="#fff" stroke-width="1.4" fill="none"/>`;
  }
  return s;
}
function frog(x,y,o){
  const {puff=0,blink=false,jumpK=0}=o; let g=`<g transform="translate(${x} ${y})">`;
  g+=`<ellipse cx="0" cy="9" rx="13" ry="2.5" fill="#000" opacity=".12"/>`;
  g+=`<ellipse cx="-10" cy="6" rx="6" ry="3.4" fill="#5AB43C"/><ellipse cx="10" cy="6" rx="6" ry="3.4" fill="#5AB43C"/>`;
  g+=`<ellipse cx="0" cy="0" rx="13" ry="${9+jumpK*2}" fill="#6CC24A"/><ellipse cx="0" cy="3" rx="8" ry="5" fill="#A6E07A"/>`;
  if(puff>0)g+=`<ellipse cx="0" cy="6" rx="${4+5*puff}" ry="${3+4*puff}" fill="#C9F0A8"/>`;
  [-6,6].forEach(ex=>{g+=`<circle cx="${ex}" cy="-8" r="5" fill="#6CC24A"/>`+(blink?`<path d="M${ex-3} -8 h6" stroke="${C.eye}" stroke-width="1.4" stroke-linecap="round"/>`:`<circle cx="${ex}" cy="-8" r="3.2" fill="#fff"/><circle cx="${ex+.5}" cy="-7.6" r="1.8" fill="${C.eye}"/>`);});
  g+=`<path d="M-5 -1 q5 4 10 0" stroke="${C.eye}" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="-8" cy="1" r="1.6" fill="${C.cheek}" opacity=".7"/><circle cx="8" cy="1" r="1.6" fill="${C.cheek}" opacity=".7"/>`;
  return g+'</g>';
}
/* ---------- camera ---------- */
const SHOTS=EP.SHOTS;
function cam(t){
  const sh=SHOTS.find(s=>t>=s[0]&&t<s[1])||SHOTS[SHOTS.length-1];
  const u=eIO(prog(t,sh[0],Math.min(sh[1],MAIN)));
  const z=lerp(sh[2],sh[5],u); let cx=lerp(sh[3],sh[6],u), cy=lerp(sh[4],sh[7],u);
  cx=clamp(cx,90/z,180-90/z); cy=clamp(cy,160/z,320-160/z);
  return `translate(0 ${-(EP.SHIFT||0)}) translate(90 160) scale(${z}) translate(${-cx} ${-cy})`;
}

function bigNum(n,t,a,b){
  if(t<a||t>b)return '';
  const sc=popScale(t,a)*(t>b-0.25?clamp((b-t)/0.25):1);
  return `<g transform="translate(40 128) scale(${sc}) rotate(${Math.sin(t*5)*4})"><text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2'" font-weight="800" font-size="74" fill="${C.num}" stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${n}</text></g>`;
}
const main=EP.main;
/* ---------- intro ---------- */
function intro(T){
  const sunY=lerp(150,62,eOut(prog(T,0,1.2)));
  let w=sky(T+20,sunY);
  // rising bubbles of colour
  w+=hills()+grass(T+20);
  // chick pops up from behind hill
  let cy=lerp(360,232,eBack(prog(T,1.1,1.6))); if(T<1.1)cy=360;
  const wave=T>1.7? -(100+25*Math.sin((T-1.7)*2*Math.PI*2)) : 0;
  const jump=T>2.4&&T<3.2?8*Math.abs(Math.sin((T-2.4)*Math.PI*2.5)):0;
  w+=`<g transform="translate(90 ${cy}) scale(.82)">${chick({eyes:T>1.7?'happy':'wow',wr:wave,jump,wl:T>2.4?30*Math.sin(T*10):0,mouth:mouthAt(T)})}</g>`;
  w+=wind(T+20);
  const z=lerp(1.0,1.12,eIO(prog(T,0,INTRO)));
  let s=`<g transform="translate(90 160) scale(${z}) translate(-90 -160)">${w}</g>`;
  // sparkles around logo
  if(T>0.6){for(let k=0;k<8;k++){const ph=(T*1.3+k/8)%1; const x=20+rnd(k)*140, y=40+rnd(k+4)*60; const sc=Math.sin(Math.PI*ph)*(0.6+rnd(k+2)*.6);
    s+=`<path transform="translate(${x} ${y}) scale(${sc})" d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z" fill="#fff"/>`;}}
  return s;
}

/* ---------- render ---------- */
function capAt(t){
  for(const [a,b,txt] of LANG[lang].caps){ if(t>=a&&t<b){ const u=prog(t,a,a+0.3); const out=t>b-0.2?clamp((b-t)/0.2):1; return [txt,eBack(u)*out]; } }
  return ['',0];
}
let builtLogo='';
function renderAt(T,l){
  if(l)lang=l;
  const logo=document.getElementById('logo'), ep=document.getElementById('ep'), cap=document.getElementById('cap'), end=document.getElementById('end'), fl=document.getElementById('flash');
  if(builtLogo!==lang){logo.innerHTML=[...LANG[lang].name].map(ch=>`<span>${ch===' '?'&nbsp;':ch}</span>`).join('');ep.textContent=LANG[lang].ep;builtLogo=lang;ep.style.fontSize=(LANG[lang].ep.length>22?40:(LANG[lang].ep.length>16?48:60))+'px';logo.style.fontSize=(LANG[lang].name.length>8?108:150)+'px';logo.style.top=(LANG[lang].name.length>8?285:260)+'px';}
  if(T<INTRO){
    document.getElementById('svg').innerHTML=intro(T);
    [...logo.children].forEach((sp,i)=>{const a=0.55+i*0.09; const sc=popScale(T,a,0.4); sp.style.transform=`translateY(${Math.sin(T*4+i*.7)*6}px) scale(${sc}) rotate(${Math.sin(T*3+i)*4}deg)`;});
    logo.style.visibility='visible';
    const es=popScale(T,1.9,0.4); ep.style.visibility=es>0.01?'visible':'hidden'; ep.style.transform=`translateX(-50%) scale(${es})`;
    cap.style.visibility='hidden'; end.style.visibility='hidden';
    fl.style.opacity=clamp((T-3.65)/0.35)*0.95;
    return;
  }
  logo.style.visibility='hidden'; ep.style.visibility='hidden';
  const t=T-INTRO;
  fl.style.opacity=(INTRO>0&&t<0.3)?(1-t/0.3)*0.95:0;
  document.getElementById('svg').innerHTML=window.LAND?`<g transform="translate(160 82) scale(0.74) translate(-90 -174)">${main(t)}</g>`:main(t);
  const [txt,sc]=capAt(t);
  cap.style.visibility=sc>0.01?'visible':'hidden'; cap.textContent=txt; cap.style.setProperty('font-size',(txt.length>80?34:txt.length>55?38:46)+'px','important'); cap.style.transform=`translateX(-50%) scale(${sc})`;
  const eo=clamp((t-END)/0.5);
  {const bd=document.getElementById('badge'); if(bd) bd.style.opacity=1-eo;}
  end.style.opacity=eo; end.style.visibility=eo>0?'visible':'hidden';
  if(eo>0){document.getElementById('endName').textContent=LANG[lang].name;document.getElementById('endSub').textContent=LANG[lang].sub;
    const w=-(100+25*Math.sin((t-35)*2*Math.PI*2));
    document.getElementById('endsvg').innerHTML=chick({eyes:'happy',wr:w,jump:Math.abs(Math.sin(t*5))*4,mouth:mouthAt(T)});}
}
window.renderAt=renderAt;

/* ---------- SEL kit: hiệu ứng cảm xúc, đạo cụ, nhân vật đặt sẵn (tập 12+) ---------- */
function confetti(t,t0,dur=5){ if(t<t0||t>t0+dur)return ''; let s=''; const cols=['#F2545B','#45B6F0','#FFCC33','#3FAE5A','#FF8FA8'];
  for(let i=0;i<50;i++){const st=t0+rnd(i)*1.2; if(t<st)continue; const u=t-st; const x=(window.LAND?rnd(i+9)*400-110:rnd(i+9)*180)+Math.sin(u*3+i)*6; const y=-10+u*(55+rnd(i+3)*40); if(y>330)continue;
    s+=`<rect x="${x}" y="${y}" width="3.2" height="5" fill="${cols[i%5]}" transform="rotate(${(u*300+i*40)%360} ${x+1.6} ${y+2.5})"/>`;} return s;}
function fxTears(x,y,t){let s='';for(let k=0;k<2;k++){const ph=((t*1.2+k*0.5)%1);[-1,1].forEach(d=>{s+=`<path d="M${x+d*9} ${y+ph*14} q-1.8 2.8 0 4 q1.8 -1.2 0 -4 Z" fill="#7CC8F0" opacity="${1-ph}"/>`;});}return s;}
function fxSteam(x,y,t){let s='';for(let k=0;k<3;k++){const ph=((t*1.4+k/3)%1); s+=`<circle cx="${x+(k-1)*10+Math.sin(t*5+k)*2}" cy="${y-ph*18}" r="${3+ph*4}" fill="#fff" opacity="${(1-ph)*0.9}"/>`;}
  return s+`<path d="M${x+14} ${y+4} l4 -4 m-4 0 l4 4 M${x+20} ${y+6} l3 -3 m-3 0 l3 3" stroke="#F2545B" stroke-width="1.6" stroke-linecap="round"/>`;}
function fxHearts(x,y,t,t0){if(t<t0)return '';let s='';for(let i=0;i<6;i++){const st=t0+i*0.5; if(t<st)continue; const u=(t-st)%3; const xx=x+Math.sin(u*3+i)*14+(i%2?8:-8), yy=y-u*24;
  s+=`<path transform="translate(${xx} ${yy}) scale(${0.8+0.3*Math.sin(u*5)})" d="M0 5 C -7 0, -6 -6, 0 -3 C 6 -6, 7 0, 0 5 Z" fill="${['#F2545B','#FF8FA8'][i%2]}" opacity="${clamp(1-u/3)}"/>`;}return s;}
function fxBulb(x,y,t,t0){if(t<t0)return '';const sc=popScale(t,t0);return `<g transform="translate(${x} ${y}) scale(${sc})"><circle r="8" fill="#FFE066"/><rect x="-3.5" y="7" width="7" height="4" rx="1.5" fill="#AEB8C4"/>`+[0,60,120,180,240,300].map(a=>`<rect x="-1" y="-15" width="2" height="4" rx="1" fill="#FFE066" transform="rotate(${a+t*40})"/>`).join('')+`</g>`;}
function fxSparkle(x,y,t,t0,R=50){if(t<t0||t>t0+0.9)return '';const u=(t-t0)/0.9;let s='';for(let i=0;i<8;i++){const a=i/8*Math.PI*2; s+=`<path transform="translate(${x+Math.cos(a)*R*u} ${y+Math.sin(a)*R*u}) scale(${1.4*(1-u)})" d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4 Z" fill="#FFD84D"/>`;}return s;}
function fxQ(x,y,t,t0){if(t<t0)return '';return `<g transform="translate(${x} ${y}) scale(${popScale(t,t0)}) rotate(${Math.sin(t*8)*10})"><text text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2'" font-weight="800" font-size="22" fill="${C.ink}" stroke="#fff" stroke-width="4" paint-order="stroke">?</text></g>`;}
function ballProp(x,y,r,rot){return `<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="${r}" fill="#F2545B"/><path d="M${-r} 0 A${r} ${r} 0 0 0 ${r} 0" fill="#FFCC33"/><circle r="${r*0.32}" fill="#fff"/><ellipse cx="${-r*0.4}" cy="${-r*0.45}" rx="${r*0.25}" ry="${r*0.15}" fill="#fff" opacity=".5"/></g>`;}
function towerProp(x,y,n,fall){ // n khối, fall 0..1 đổ
  const cols=['#F2545B','#45B6F0','#FFCC33','#3FAE5A','#9B6CE0','#FF8C2B']; let s='';
  for(let i=0;i<n;i++){const fx=fall*(i*9+4)*(i%2?1:-1)*0.6, fy=fall*(i*13), r=fall*(i%2?60:-50);
    s+=`<g transform="translate(${x+fx} ${y-8-i*14+fy}) rotate(${r})"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="${cols[i%6]}"/><rect x="-7" y="-4" width="6" height="3" rx="1" fill="#fff" opacity=".4"/></g>`;}
  return s;}
function slideProp(x,y){return `<g transform="translate(${x} ${y})"><rect x="-4" y="-70" width="5" height="70" fill="#45B6F0"/><rect x="14" y="-70" width="5" height="70" fill="#45B6F0"/>${[0,1,2,3].map(i=>`<rect x="-4" y="${-60+i*16}" width="23" height="3" fill="#2F86C2"/>`).join('')}<path d="M19 -70 Q40 -60 52 -20 Q58 -4 74 0 L74 6 Q52 4 46 -16 Q36 -54 19 -62 Z" fill="#FFCC33"/><rect x="-6" y="-74" width="27" height="6" rx="2" fill="#F2545B"/></g>`;}
function iceCream(x,y,sc,drop){ // drop: 0 còn trên ốc quế, 1 rơi xuống đất
  let s=`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-6 0 L0 16 L6 0 Z" fill="#E0A060"/><path d="M-5 3 L5 3 M-3.5 7 L3.5 7" stroke="#C98A48" stroke-width=".8"/>`;
  if(drop<1){const dy=drop*40; s+=`<circle cx="0" cy="${-5+dy}" r="7" fill="#FF8FA8"/><circle cx="-2" cy="${-8+dy}" r="1" fill="#fff"/><circle cx="2.5" cy="${-4+dy}" r="1" fill="#F2545B"/>`;}
  return s+'</g>';}
function easel(x,y,wet,draw){ // wet 0..1 vết nước, draw 0..1 tranh mới
  let s=`<g transform="translate(${x} ${y})"><path d="M-14 0 L-6 -46 M14 0 L6 -46 M0 0 L0 -40" stroke="#A86A3D" stroke-width="2.4"/><rect x="-18" y="-52" width="36" height="30" rx="2" fill="#fff" stroke="#E0D5C0" stroke-width="1.2"/>`;
  if(draw<=0){s+=`<circle cx="-8" cy="-42" r="4" fill="#FFCC33"/><path d="M-12 -30 q6 -6 12 0 q6 -6 12 0" stroke="#3FAE5A" stroke-width="2" fill="none"/>`;
    if(wet>0)s+=`<ellipse cx="2" cy="-36" rx="${12*wet}" ry="${9*wet}" fill="#7CC8F0" opacity=".75"/>`;}
  else{const st=['#F2545B','#FF8C2B','#FFCC33','#3FAE5A','#45B6F0'];st.forEach((c,i)=>{if(draw*5>i)s+=`<path d="M${-14} ${-26-i*3} Q0 ${-46-i*3} 14 ${-26-i*3}" stroke="${c}" stroke-width="2.4" fill="none" stroke-dasharray="40" stroke-dashoffset="${40*(1-clamp(draw*5-i))}"/>`;}); if(draw>0.8)s+=`<circle cx="12" cy="-46" r="3.5" fill="#FFCC33"/>`;}
  return s+'</g>';}
function waveWR(t,t0){const k=eOut(prog(t,t0,t0+0.4)); return -k*(100+25*Math.sin((t-t0)*2*Math.PI*2));}
function meadow(t){return sky(t)+hills()+grass(t);}
function selChick(x,y,s,o,t){const e=o.eyes||'open'; const eyes=(e==='open'&&(t%3.3)>3.15)?'blink':e; return `<g transform="translate(${x} ${y}) rotate(${(o.rot||0)+Math.sin(t*1.1)*2} 0 50) scale(${s})">${chick({...o,eyes})}</g>`;}
function bigWord(text,t,a,b,y=118,col='#FF8C2B',fs=34){if(t<a||t>b)return '';fs=Math.min(fs,118/(0.62*[...text].length));const sc=popScale(t,a)*(t>b-0.25?clamp((b-t)/0.25):1);
  return `<g transform="translate(90 ${y}) scale(${sc}) rotate(${Math.sin(t*4)*3})"><text text-anchor="middle" dominant-baseline="central" font-family="'Baloo 2'" font-weight="800" font-size="${fs}" fill="${col}" stroke="#fff" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${text}</text></g>`;}
function mix(a,b,t){const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}

/* ---------- QUY TRÌNH TỰ ĐỘNG (tập 22+): câu thoại → mốc thời gian → cảnh/âm thanh/giọng ---------- */
// LINES: [[tag, text, speaker?], ...]  speaker: 'chick'(mặc định)|'duck'|'frog'|'mom'|'owl'|'baby'
// Thời lượng mỗi câu tự tính theo số chữ (đủ chỗ cho giọng đọc vui, không bị đè câu sau).
function wordCount(text){return text.replace(/ /g,' ').split(/\s+/).filter(Boolean).reduce((n,w)=>n+w.split('-').filter(Boolean).length,0);}
function buildLines(lines,start=1.2,gap=0.4){
  let t=start; const caps=[],at=[],spk=[],tags=[];
  lines.forEach(([tag,text,who],i)=>{const w=wordCount(text); let d=(typeof EP!=='undefined'&&EP.TIMING==='v2')?Math.min(6.5,Math.max(2.4,1.0+0.42*w)):Math.min(5.0,Math.max(2.4,1.2+0.44*w)); if(typeof EP!=='undefined'&&EP.MINDUR&&EP.MINDUR[i])d=Math.max(d,EP.MINDUR[i]); /* EP.MINDUR: độ dài tối thiểu từng câu khi giọng thật đọc dài hơn */ caps.push([+t.toFixed(2),+(t+d).toFixed(2),text]); at.push(+t.toFixed(2)); spk.push(who||'chick'); tags.push(tag); t+=d+gap;});
  return {caps,at,spk,tags,endAt:+t.toFixed(2)};
}
// Khởi tạo EP từ LINES. Gọi: const B=setupEpisode(LINES,{ep:'Bye-Bye, Mommy!', sub:'See you next time!'});
function setupEpisode(lines,o={}){
  const short=o.short!==false; // KHUÔN MỚI mặc định: không intro, vào thẳng xung đột, huy hiệu góc
  const B=short?buildLines(lines,0.25,0.3):buildLines(lines);
  EP.SHIFT=EP.SHIFT??26; EP.INTRO=short?0:4; EP.BADGE=short; EP.END=+(B.endAt+0.1).toFixed(2); EP.MAIN=+(B.endAt+(short?2.4:3.2)).toFixed(2);
  EP.LANG={en:{caps:B.caps,name:'Little Chick',sub:o.sub||'See you next time!',ep:o.ep||''}};
  EP.LINES=lines; EP.B=B; return B;
}
// Góc máy theo câu: [[chỉ số câu bắt đầu, z0,cx0,cy0, z1,cx1,cy1], ...] (câu -1 = giây 0)
function shotsAt(B,list){const S=[];list.forEach((r,i)=>{const a=r[0]<0?0:B.at[r[0]]-0.2; const b=i+1<list.length?(B.at[list[i+1][0]]-0.2):99; S.push([Math.max(0,a),b,...r.slice(1)]);});return S;}
// t đang trong câu i?   lineOn(B,t,i)  ;  câu đang nói thuộc nhân vật nào?  speakerAt(B,t)
function lineOn(B,t,i){return t>=B.caps[i][0]&&t<B.caps[i][1];}
function speakerAt(B,t){for(let i=0;i<B.caps.length;i++) if(lineOn(B,t,i)) return B.spk[i]; return 'chick';}
function mouthFor(B,t,who){const m=window.ENV?mouthAt(t+INTRO):0; const sp=speakerAt(B,t); return sp===who?m:0;}
/* ---------- nhân vật & bối cảnh bổ sung ---------- */
function momHen(x,y,s,o={}){ // Mẹ Gà: thân kem, mào đỏ, to hơn Gà Con
  const {wl=0,wr=0,eyes='happy',mouth=0,jump=0}=o;
  let g=`<g transform="translate(${x} ${y}) scale(${s})">`;
  g+=`<path d="M-14 -66 q4 -16 10 -2 q4 -16 10 -2 q6 -14 10 2 Z" fill="#E63946" transform="translate(0 ${-jump})"/>`;
  g+=chick({wl,wr,eyes,mouth,jump,body:'#FFE39A'}).replace(/#FFB81C/g,'#F2C25A');
  return g+`<path d="M-6 6 q6 10 12 0" fill="#E63946" opacity=".0"/></g>`;
}
function owl(x,y,s,o={}){ const {talk=0,blink=false}=o; let g=`<g transform="translate(${x} ${y}) scale(${s})">`;
  g+=`<ellipse cx="0" cy="22" rx="22" ry="3" fill="#000" opacity=".12"/><ellipse cx="0" cy="2" rx="20" ry="22" fill="#A86A3D"/><ellipse cx="0" cy="8" rx="13" ry="14" fill="#E8C9A0"/>`;
  g+=`<path d="M-16 -16 l-4 -10 l10 6 Z M16 -16 l4 -10 l-10 6 Z" fill="#8B5A2B"/>`;
  g+=`<circle cx="-8" cy="-8" r="8" fill="#fff"/><circle cx="8" cy="-8" r="8" fill="#fff"/>`+(blink?`<path d="M-12 -8 h8 M4 -8 h8" stroke="${C.eye}" stroke-width="2"/>`:`<circle cx="-7" cy="-7" r="3.6" fill="${C.eye}"/><circle cx="9" cy="-7" r="3.6" fill="${C.eye}"/>`);
  g+=`<circle cx="-8" cy="-8" r="9.5" fill="none" stroke="#2E2A3B" stroke-width="1.2"/><circle cx="8" cy="-8" r="9.5" fill="none" stroke="#2E2A3B" stroke-width="1.2"/><path d="M-1.5 -8 h3" stroke="#2E2A3B" stroke-width="1.2"/>`;
  g+=`<path d="M-3 0 L3 0 L0 ${5+talk*3} Z" fill="${C.beak}"/><path d="M-12 14 q12 10 24 0" stroke="#45B6F0" stroke-width="2" fill="none"/><circle cx="0" cy="22" r="3" fill="#AEB8C4"/>`;
  return g+'</g>';}
function bedroom(t,light){ // light 0 tối → 1 sáng đèn ngủ
  let s=`<rect x="-320" y="-40" width="820" height="440" fill="${mix('#2F3A6B','#5B6AA8',light)}"/><rect x="-320" y="270" width="820" height="170" fill="${mix('#3B3E66','#6B6FA0',light)}"/>`;
  s+=`<rect x="104" y="96" width="60" height="70" rx="4" fill="#1B2550" stroke="#C9C3E8" stroke-width="4"/><circle cx="148" cy="112" r="7" fill="#FFF3C4"/>`;
  return s;}
function bed(x,y){return `<g transform="translate(${x} ${y})"><rect x="-46" y="-14" width="92" height="22" rx="6" fill="#9B6CE0"/><rect x="-46" y="-34" width="12" height="44" rx="4" fill="#7A4FC0"/><rect x="-30" y="-22" width="30" height="12" rx="6" fill="#fff"/><rect x="-8" y="-18" width="52" height="12" rx="5" fill="#FF8FA8"/></g>`;}
function nightLamp(x,y,on){return `<g transform="translate(${x} ${y})">${on>0?`<circle r="${28*on}" fill="#FFE58A" opacity="${0.25*on}"/>`:''}<path d="M-8 0 L8 0 L5 -14 L-5 -14 Z" fill="${on>0?'#FFD84D':'#AEB8C4'}"/><rect x="-2" y="0" width="4" height="10" fill="#8B5A2B"/><rect x="-7" y="10" width="14" height="3" rx="1" fill="#8B5A2B"/></g>`;}
function shoe(x,y,rot,c='#F2545B'){return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-9 0 Q-9 -8 -2 -8 L2 -8 Q4 -4 10 -3 Q12 0 10 2 L-9 2 Z" fill="${c}"/><rect x="-9" y="1" width="20" height="3" rx="1.5" fill="#fff"/><path d="M-3 -6 l4 2 M-1 -7 l4 2" stroke="#fff" stroke-width="1"/></g>`;}
function cupProp(x,y,water=1){return `<g transform="translate(${x} ${y})"><path d="M-6 -12 L6 -12 L5 0 L-5 0 Z" fill="#DDF4FF" stroke="#7CC8F0" stroke-width="1"/>${water>0?`<path d="M-5.6 ${-12+12*(1-water)+1} L5.6 ${-12+12*(1-water)+1} L5 0 L-5 0 Z" fill="#7CC8F0"/>`:''}</g>`;}
function toyBox(x,y){return `<g transform="translate(${x} ${y})"><rect x="-22" y="-20" width="44" height="22" rx="3" fill="#FF8C2B"/><rect x="-22" y="-20" width="44" height="5" fill="#E07A3A"/><text y="-4" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="8" fill="#fff">TOYS</text></g>`;}
function maskFace(kind,x,y,s){ const col={happy:'#FFCC33',sad:'#7CC8F0',angry:'#F2545B',scared:'#9B6CE0'}[kind];
  let g=`<g transform="translate(${x} ${y}) scale(${s})"><circle r="14" fill="${col}"/>`;
  if(kind==='happy')g+=`<path d="M-7 -3 q2 -3 4 0 M3 -3 q2 -3 4 0" stroke="${C.eye}" stroke-width="1.6" fill="none"/><path d="M-6 4 q6 7 12 0" stroke="${C.eye}" stroke-width="1.8" fill="none"/>`;
  if(kind==='sad')g+=`<circle cx="-5" cy="-3" r="1.8" fill="${C.eye}"/><circle cx="5" cy="-3" r="1.8" fill="${C.eye}"/><path d="M-6 7 q6 -5 12 0" stroke="${C.eye}" stroke-width="1.8" fill="none"/><path d="M-6 1 q-1 3 0 4" stroke="#fff" stroke-width="1.6"/>`;
  if(kind==='angry')g+=`<path d="M-8 -7 l6 3 M8 -7 l-6 3" stroke="${C.eye}" stroke-width="1.8"/><circle cx="-5" cy="-2" r="1.8" fill="${C.eye}"/><circle cx="5" cy="-2" r="1.8" fill="${C.eye}"/><path d="M-6 7 h12" stroke="${C.eye}" stroke-width="1.8"/>`;
  if(kind==='scared')g+=`<circle cx="-5" cy="-3" r="2.6" fill="#fff"/><circle cx="5" cy="-3" r="2.6" fill="#fff"/><circle cx="-5" cy="-3" r="1.2" fill="${C.eye}"/><circle cx="5" cy="-3" r="1.2" fill="${C.eye}"/><ellipse cx="0" cy="6" rx="3" ry="4" fill="${C.eye}"/>`;
  return g+'</g>';}

function toyCar(x,y,rot=0,sc=1,c='#45B6F0'){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><rect x="-13" y="-9" width="26" height="9" rx="3" fill="${c}"/><path d="M-7 -9 L-4 -16 L6 -16 L9 -9 Z" fill="${c}"/><rect x="-3" y="-14" width="7" height="4" rx="1" fill="#DDF4FF"/><circle cx="-7" cy="1" r="3.6" fill="#2E2A3B"/><circle cx="7" cy="1" r="3.6" fill="#2E2A3B"/></g>`;}
function teddy(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-7" cy="-13" r="4" fill="#A86A3D"/><circle cx="7" cy="-13" r="4" fill="#A86A3D"/><ellipse cx="0" cy="5" rx="10" ry="8" fill="#A86A3D"/><circle cx="0" cy="-7" r="9" fill="#B97A48"/><ellipse cx="0" cy="-4" rx="4.5" ry="3.4" fill="#E8C9A0"/><circle cx="0" cy="-5" r="1.4" fill="#2E2A3B"/><circle cx="-3.5" cy="-9" r="1.3" fill="#2E2A3B"/><circle cx="3.5" cy="-9" r="1.3" fill="#2E2A3B"/></g>`;}
function speech(x,y,text,sub,t,t0){if(t<t0)return '';const sc=popScale(t,t0);return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-44" y="-20" width="88" height="${sub?38:28}" rx="12" fill="#fff" stroke="#FFCC33" stroke-width="2.5"/><path d="M-8 ${sub?18:8} l6 10 l6 -10 Z" fill="#fff"/><text y="-1" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="15" fill="#E63946">${text}</text>${sub?`<text y="13" text-anchor="middle" font-family="'Baloo 2'" font-weight="700" font-size="8" fill="#59637F">${sub}</text>`:''}</g>`;}
function partyNotes(x,y,t){let s='';for(let k=0;k<3;k++){const ph=((t*0.7+k/3)%1); s+=`<text x="${x+Math.sin(t*2+k)*10+k*8}" y="${y-ph*40}" font-size="${10+(k%2)*3}" fill="${['#F2545B','#45B6F0','#9B6CE0'][k]}" opacity="${Math.sin(Math.PI*ph)}">${k%2?'♪':'♫'}</text>`;}return s;}

// Huy hiệu kênh nhỏ ở góc (khuôn không intro). Vùng an toàn: trái, ngay trên dải tên kênh.
(function(){ if(typeof EP==='undefined'||!EP.BADGE)return; const st=document.getElementById('stage'); if(!st)return;
  const b=document.createElement('div'); b.id='badge'; b.style.cssText='position:absolute;left:24px;top:872px;padding:8px 18px 4px;border-radius:999px;background:rgba(255,255,255,.88);color:#1D3557;font-weight:800;font-size:30px;box-shadow:0 4px 0 rgba(29,53,87,.18);z-index:5';
  b.textContent=EP.BADGE_TEXT||'🐥 Little Chick'; st.appendChild(b);})();

/* ---------- KHUÔN NGẮN (tập 32+): bối cảnh & nhân vật đặt sẵn đúng vùng an toàn ---------- */
// Vị trí chuẩn: Gà Con (62,226,.5) · Vịt (122,252,s1.5) · Ếch frogAt(126,266) · đạo cụ y ≤ 272, x ≤ 150
function frogAt(x,y,o={},s=1.6){return `<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${frog(x,y,o)}</g>`;}
function roomBg(wall='#FFF1DC',floor='#E8C9A0'){return `<rect x="-320" y="-40" width="820" height="440" fill="${wall}"/><rect x="-320" y="258" width="820" height="180" fill="${floor}"/><rect x="-320" y="256" width="820" height="4" fill="${mix(floor,'#000000',0.1)}"/><rect x="22" y="112" width="48" height="52" rx="4" fill="#9EDCFF" stroke="#fff" stroke-width="5"/><circle cx="56" cy="128" r="6" fill="#FFD84D"/>`;}
function timerProp(x,y,t,ring){const sh=ring?Math.sin(t*50)*6:0; return `<g transform="translate(${x} ${y}) rotate(${sh})"><circle r="10" fill="#F2545B"/><circle r="7.5" fill="#fff"/><path d="M0 0 L0 -5 M0 0 L4 0" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round" transform="rotate(${t*90})"/><rect x="-3" y="-14" width="6" height="4" rx="1.5" fill="#F2545B"/></g>`;}
function crib(x,y){return `<g transform="translate(${x} ${y})"><rect x="-26" y="-22" width="52" height="24" rx="4" fill="#fff" stroke="#C9C3E8" stroke-width="2"/>${[-18,-9,0,9,18].map(d=>`<rect x="${d-1}" y="-22" width="2" height="24" fill="#C9C3E8"/>`).join('')}<rect x="-28" y="0" width="56" height="5" rx="2" fill="#9B6CE0"/></g>`;}
function stdMouth(B,t,who){return mouthFor(B,t,who);}

/* ---------- KHUNG NGANG 16:9 (video dài YouTube) ---------- */
window.setLand=function(){ window.LAND=true; EP.SHIFT=0; const st=document.getElementById('stage'), sv=document.getElementById('svg');
  st.classList.add('land'); st.style.width='1280px'; st.style.height='720px'; sv.setAttribute('viewBox','0 0 320 180'); sv.style.width='1280px'; sv.style.height='720px';
  const css=document.createElement('style'); css.textContent=`#stage.land #cap{top:auto!important;bottom:34px!important;max-width:1000px!important;font-size:46px!important}#stage.land #cap::after{display:none}#stage.land #badge{top:24px!important;left:28px!important}#stage.land #end .n{font-size:96px}#stage.land #endsvg{width:260px;height:270px}`; document.head.appendChild(css);
  const bd=document.getElementById('badge'); if(bd){bd.style.top='24px';}
};

/* ======================================================================
   KHUÔN TRUYỆN 6 CÂU (lịch đăng 42 tập, 30/11–06/12/2026)
   storyEpisode(cfg): cfg = {code, lang:'en'|'vi', cover, rule, scene, other, prop, victim:'chick'|'other'|'none',
                             spk:[6 speakers 'chick'|'other'|'narr'], lines:[[tag,text]x6], hideOtherUntil?}
   Câu: 0 xung đột · 1 vấn đề · 2 cảm xúc · 3 câu hỏi · 4 cách làm · 5 kết vui
   ====================================================================== */
const STORY={};
function storyScene(sc,t,good){
  if(sc==='meadow'||sc==='playground')return meadow(t);
  if(sc==='snow'){let s=meadow(t)+`<rect x="-320" y="-40" width="820" height="480" fill="#DDEBFF" opacity=".45"/><rect x="-320" y="246" width="820" height="200" fill="#F7FBFF"/><ellipse cx="20" cy="248" rx="70" ry="10" fill="#fff"/><ellipse cx="160" cy="250" rx="80" ry="12" fill="#fff"/>`;for(let i=0;i<34;i++){const fx=((i*53)%220)-20+Math.sin(t*1.5+i)*6, fy=((i*97+t*(18+i%5*4))%340)-20;s+=`<circle cx="${fx}" cy="${fy}" r="${1.2+(i%3)*.6}" fill="#fff" opacity=".9"/>`;}return s;}
  if(sc==='kitchen')return roomBg('#FFF1DC','#E8C9A0')+`<rect x="80" y="220" width="40" height="40" rx="4" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/><rect x="80" y="216" width="40" height="6" rx="2" fill="#AEB8C4"/><circle cx="100" cy="219" r="6" fill="#F2545B" opacity=".5"/>`;
  if(sc==='bathroom'){let s=roomBg('#E6F6FF','#BFE3F2');for(let i=0;i<9;i++)for(let j=0;j<4;j++)s+=`<rect x="${-30+i*24}" y="${180+j*20}" width="22" height="18" fill="#fff" opacity=".35"/>`;return s;}
  if(sc==='playroom')return roomBg('#F3ECFF','#D8CCEE');
  if(sc==='home')return roomBg();
  if(sc==='night')return bedroom(t,0.5)+bed(150,292);
  if(sc==='roadside'){let s=meadow(t);const cx=((t*60)%400)-120;s+=`<rect x="-320" y="244" width="820" height="18" fill="#7A7F8C"/><path d="M-320 253 H500" stroke="#fff" stroke-width="1.6" stroke-dasharray="8 8"/>`;s+=toyCar(cx,256,0,1.1,'#45B6F0');return s;}
  if(sc==='daycare')return meadow(t)+`<g><rect x="112" y="196" width="64" height="76" rx="4" fill="#FFE8C2"/><path d="M106 200 L144 170 L182 200 Z" fill="#F2545B"/><rect x="134" y="236" width="20" height="36" rx="3" fill="#A86A3D"/><rect x="118" y="208" width="14" height="14" rx="2" fill="#9EDCFF"/><rect x="156" y="208" width="14" height="14" rx="2" fill="#9EDCFF"/><rect x="124" y="182" width="40" height="11" rx="3" fill="#fff"/><text x="144" y="191" text-anchor="middle" font-family="'Baloo 2'" font-weight="800" font-size="8" fill="#F2545B">${EP.LANGV==='vi'?'NHÀ TRẺ':'DAYCARE'}</text></g>`;
  if(sc==='store'){let s=roomBg('#F2F7FF','#DDE6F2');const cols=['#F2545B','#FFCC33','#45B6F0','#3FAE5A','#FF8FA8','#9B6CE0'];for(let r=0;r<3;r++){s+=`<rect x="-60" y="${150+r*32}" width="300" height="4" fill="#AEB8C4"/>`;for(let i=0;i<16;i++)s+=`<rect x="${-56+i*19}" y="${132+r*32}" width="14" height="18" rx="2" fill="${cols[(i+r)%6]}"/>`;}return s;}
  if(sc==='car'){return `<rect x="-320" y="-40" width="820" height="480" fill="#9EDCFF"/><rect x="-320" y="190" width="820" height="250" fill="#6B6FA0"/><rect x="10" y="110" width="160" height="80" rx="18" fill="#BFE7FA" stroke="#5B6AA8" stroke-width="8"/><path d="M${20-((t*40)%60)} 180 l14 -24 l14 24 Z" fill="#3FAE5A" opacity=".7"/><path d="M${90-((t*40)%60)} 180 l14 -24 l14 24 Z" fill="#3FAE5A" opacity=".7"/>`;}
  if(sc==='clinic')return `<rect x="-320" y="-40" width="820" height="440" fill="#E8F6F3"/><rect x="-320" y="258" width="820" height="180" fill="#BFE3DA"/><g transform="translate(30 150)"><rect x="-14" y="-14" width="28" height="28" rx="4" fill="#fff"/><rect x="-3" y="-9" width="6" height="18" fill="#F2545B"/><rect x="-9" y="-3" width="18" height="6" fill="#F2545B"/></g>`;
  return meadow(t);
}
function storyOther(kind,x,y,o,t){const {eyes='happy',mouth=0,flap=0,jump=0,hide=false}=o; if(hide)return '';
  if(kind==='mom'||kind==='momBaby'){let s=momHen(x,y-jump,.45,{eyes,mouth,wl:flap*60,wr:-flap*60}); if(kind==='momBaby')s+=`<g transform="translate(${x-14} ${y+8-jump}) scale(.18)">${chick({eyes:o.babySad?'sad':((t%3)>2.8?'blink':'happy')})}</g>${o.babySad?fxTears(x-14,y+4,t):''}<path d="M${x-26} ${y+12} q12 10 24 0" fill="#9EDCFF"/>`; return s;}
  if(kind==='duck')return duckStand(x,y+26-jump,{s:1.5,flap,eyes,quack:mouth});
  if(kind==='frog')return frogAt(x,y+40-jump,{puff:mouth,blink:eyes==='sad'?((t%1.4)>0.7):((t%3)>2.85)},1.6);
  if(kind==='kitty')return `<g transform="translate(${x} ${y+20-jump}) scale(.9)"><ellipse cx="0" cy="26" rx="18" ry="13" fill="#FFB25B"/>${animal(0,mouth,(t%3)>2.85)}</g>`;
  if(kind==='owl')return owl(x,y+14,1.1,{talk:mouth,blink:(t%3.4)>3.25});
  return '';}
function propDraw(p,t,good,A,on,P){ // P: vị trí {x,y}
  const x=P.x,y=P.y; let s='';
  switch(p){
   case 'scissors': s=`<g transform="translate(${x} ${y})"><rect x="-26" y="0" width="52" height="5" rx="2" fill="#C98F5B"/><rect x="-22" y="5" width="4" height="22" fill="#B07A4A"/><rect x="18" y="5" width="4" height="22" fill="#B07A4A"/>`+(good?`<rect x="6" y="-16" width="14" height="16" rx="3" fill="#45B6F0"/><path d="M10 -16 L12 -30 M16 -16 L14 -30" stroke="#AEB8C4" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(-10 -6)"><circle cx="-4" cy="0" r="3.4" fill="none" stroke="#3FAE5A" stroke-width="2"/><circle cx="4" cy="0" r="3.4" fill="none" stroke="#3FAE5A" stroke-width="2"/><path d="M0 -2 L-3 -14 M0 -2 L3 -14" stroke="#3FAE5A" stroke-width="2.4" stroke-linecap="round"/></g>`:`<g transform="translate(0 -6) rotate(${-15+Math.sin(t*3)*4})"><circle cx="-9" cy="0" r="4.6" fill="none" stroke="#F2545B" stroke-width="2.6"/><circle cx="9" cy="0" r="4.6" fill="none" stroke="#F2545B" stroke-width="2.6"/><path d="M-5 -3 L10 -26 M5 -3 L-10 -26" stroke="#C9D2DC" stroke-width="3.2" stroke-linecap="round"/><path d="M-4 -18 l2 -3 M7 -20 l2 -3" stroke="#fff" stroke-width="1.4"/></g><path d="M16 -26 l3 -3 M20 -20 l4 0" stroke="#FFCC33" stroke-width="1.6" stroke-linecap="round" opacity="${0.5+0.5*Math.sin(t*8)}"/>`)+`</g>`; break;
   case 'pills': s=good?`<g transform="translate(${x+34} ${y-74})"><rect x="-22" y="10" width="44" height="4" rx="2" fill="#C98F5B"/><rect x="-7" y="-8" width="14" height="18" rx="3" fill="#fff" stroke="#AEB8C4" stroke-width="1.5"/><rect x="-8" y="-12" width="16" height="5" rx="2" fill="#FF8C2B"/><rect x="5" y="-2" width="8" height="7" rx="2" fill="#7A7F8C"/></g>`:`<g transform="translate(${x} ${y}) scale(1.5)"><rect x="-7" y="-18" width="14" height="18" rx="3" fill="#fff" stroke="#AEB8C4" stroke-width="1.5" transform="rotate(70)"/>${[['#F2545B',-14,4],['#FFCC33',-4,7],['#45B6F0',8,3],['#3FAE5A',16,8],['#FF8FA8',2,10]].map(([c,a,b])=>`<rect x="${a-3}" y="${b-2}" width="7" height="4" rx="2" fill="${c}"/>`).join('')}</g>`; break;
   case 'cocoa': {const st=good?0.35:1; s=`<g transform="translate(${x} ${y})"><rect x="-26" y="2" width="52" height="5" rx="2" fill="#C98F5B"/><path d="M-11 -18 h22 v16 q0 6 -6 6 h-10 q-6 0 -6 -6Z" fill="#E63946"/><path d="M11 -14 q8 0 8 6 q0 6 -8 6" fill="none" stroke="#E63946" stroke-width="3"/><ellipse cx="0" cy="-18" rx="11" ry="3" fill="#7A4A2A"/><circle cx="-4" cy="-19" r="2.4" fill="#fff"/><circle cx="3" cy="-20" r="2.2" fill="#fff"/>${[-5,0,5].map((d,k)=>`<path d="M${d} -24 q-3 -5 0 -10 q3 -5 0 -10" stroke="#fff" stroke-width="2" fill="none" opacity="${st*(0.5+0.5*Math.sin(t*4+k))}" transform="translate(0 ${-((t*6+k*3)%6)})"/>`).join('')}</g>`;} break;
   case 'diaper': s=`<g transform="translate(${x+6} ${y})"><rect x="-26" y="-4" width="52" height="10" rx="5" fill="#7FC8F8"/>`+(good?'':`<path d="M-12 -12 Q0 4 12 -12 L10 -4 Q0 8 -10 -4Z" fill="#fff" stroke="#C9C3E8" stroke-width="1.5"/>`)+`</g>`; break;
   case 'coat': s=good?'':`<g transform="translate(${x+22} ${y-36}) rotate(${Math.sin(t*2)*5})"><path d="M-14 -2 Q-16 26 -6 28 L6 28 Q16 26 14 -2 Q7 4 0 4 Q-7 4 -14 -2Z" fill="#E63946"/></g>`; break;
   case 'clipper': s=`<g transform="translate(${x} ${y}) scale(1.7) rotate(${good?0:Math.sin(t*5)*8})"><rect x="-10" y="-3" width="20" height="5" rx="2.5" fill="#AEB8C4"/><path d="M-10 -3 L8 -9" stroke="#7A7F8C" stroke-width="2.4" stroke-linecap="round"/></g>`+(good?`<path d="M${x-12} ${y-14} l2 -4 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2Z" fill="#FFCC33"/>`:''); break;
   case 'chair': s=`<g transform="translate(${x} ${y})"><rect x="-40" y="-26" width="80" height="6" rx="3" fill="#C98F5B"/><rect x="-36" y="-20" width="4" height="28" fill="#B07A4A"/><rect x="32" y="-20" width="4" height="28" fill="#B07A4A"/><circle cx="-14" cy="-31" r="5" fill="#FFCC33"/><circle cx="12" cy="-31" r="5" fill="#E9A864"/></g>`; break;
   case 'rattle': {const rx=good?x+16:x-14, ry=good?y-24:y-6; s=`<g transform="translate(${rx} ${ry}) rotate(${Math.sin(t*12)*15})"><rect x="-1.6" y="0" width="3.2" height="14" rx="1.6" fill="#FFCC33"/><circle cx="0" cy="-4" r="7" fill="#FF8FA8"/><circle cx="-2" cy="-6" r="2" fill="#fff" opacity=".7"/></g>`;} break;
   case 'fountain': {const on2=good; s=`<g transform="translate(${x} ${y})"><rect x="-6" y="-36" width="12" height="40" rx="3" fill="#AEB8C4"/><ellipse cx="0" cy="-38" rx="14" ry="5" fill="#C9D2DC"/><path d="M-4 -40 q-10 -16 -18 -4" stroke="#7FC8F8" stroke-width="3" fill="none" opacity="${0.6+0.4*Math.sin(t*9)}"/></g>`;} break;
   case 'vacuum': {const vx=x+(good?0:Math.sin(t*2.4)*16); s=`<g transform="translate(${vx} ${y})"><rect x="-12" y="-6" width="24" height="12" rx="5" fill="#9B6CE0"/><circle cx="-8" cy="7" r="3" fill="#2E2A3B"/><circle cx="8" cy="7" r="3" fill="#2E2A3B"/><path d="M6 -6 L18 -46" stroke="#7A7F8C" stroke-width="3" stroke-linecap="round"/><rect x="14" y="-52" width="10" height="6" rx="2" fill="#2E2A3B"/>`+(good?'':[0,1,2].map(k=>`<path d="M-16 ${-2+k*4} h-${6+((t*30+k*5)%8)}" stroke="#7A7F8C" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`).join(''))+`</g>`;} break;
   case 'pot': s=`<g transform="translate(${x} ${y})"><rect x="-16" y="-14" width="32" height="18" rx="4" fill="#AEB8C4"/><rect x="-20" y="-16" width="40" height="5" rx="2" fill="#7A7F8C"/><rect x="-24" y="-8" width="6" height="3" fill="#7A7F8C"/><rect x="18" y="-8" width="6" height="3" fill="#7A7F8C"/></g>`+fxSteam(x,y-20,t).replace(/<path[^>]*\/>/,''); break;
   case 'ball': s=ballProp(x,y,8,t*80); break;
   case 'potty': s=`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="5" fill="#fff" stroke="#AEB8C4" stroke-width="2"/><path d="M-12 0 Q-10 14 0 14 Q10 14 12 0" fill="#fff" stroke="#AEB8C4" stroke-width="2"/><rect x="-10" y="-16" width="20" height="14" rx="4" fill="#FF8FA8"/></g>`+(good?fxSparkle(x,y-10,t,A[4]+0.3,30):''); break;
   case 'broccoli': s=`<g transform="translate(${x} ${y})"><ellipse rx="20" ry="6" fill="#fff" stroke="#E0D5C0" stroke-width="1.5"/><rect x="-2" y="-12" width="4" height="10" fill="#7CC24A"/><circle cx="-5" cy="-15" r="5" fill="#3FAE5A"/><circle cx="4" cy="-16" r="6" fill="#3FAE5A"/><circle cx="0" cy="-20" r="5" fill="#5CC46F"/>${good?'<circle cx="7" cy="-19" r="4" fill="#fff"/>':''}</g>`; break;
   case 'blocks': s=towerProp(x,y+8,good?4:0,0); if(!good)s+=`<g transform="translate(${x-14} ${y+4}) rotate(30)"><rect x="-8" y="-6" width="16" height="12" rx="2" fill="#F2545B"/></g><g transform="translate(${x+12} ${y+6}) rotate(-20)"><rect x="-8" y="-6" width="16" height="12" rx="2" fill="#45B6F0"/></g>`; if(on(0)&&t<0.9){const u=t/0.9; s+=`<g transform="translate(${lerp(70,118,u)} ${y-20-26*Math.sin(Math.PI*u)}) rotate(${u*500})"><rect x="-7" y="-5" width="14" height="10" rx="2" fill="#FFCC33"/></g>`;} break;
   case 'mess': s=good?toyBox(x,y+8)+teddy(x+22,y-2,.8):(ballProp(x-30,y+4,6,0)+toyCar(x+20,y+6,20,.7,'#9B6CE0')+`<rect x="${x-6}" y="${y}" width="12" height="9" rx="2" fill="#F2545B"/>`+`<rect x="${x+38}" y="${y-2}" width="14" height="10" rx="1" fill="#45B6F0"/>`); break;
   case 'book': s=`<g transform="translate(${x} ${y-6}) rotate(${good?0:-10})"><rect x="-14" y="-10" width="28" height="18" rx="2" fill="#F2545B"/><rect x="-1" y="-10" width="2" height="18" fill="#B8323A"/><circle cx="-7" cy="-2" r="3" fill="#FFCC33"/></g>`; break;
   case 'soapCookie': s=`<g transform="translate(${x} ${y})"><rect x="-12" y="-6" width="16" height="9" rx="4" fill="#FF8FA8"/><g transform="translate(18 0)"><circle r="6" fill="#D9A066"/><circle cx="-2" cy="-1" r="1.2" fill="#6B3F24"/><circle cx="2" cy="2" r="1.2" fill="#6B3F24"/></g></g>`; if(good&&t<A[5]){for(let k=0;k<6;k++){const ph=((t*0.8+k/6)%1); s+=`<circle cx="${60+Math.sin(k*2+t)*20}" cy="${230-ph*40}" r="${2+ph*3}" fill="none" stroke="#7CC8F0" stroke-width="1.2" opacity="${1-ph}"/>`;}} break;
   case 'cart': s=`<g transform="translate(${x} ${y})"><path d="M-22 -22 L18 -22 L14 -4 L-18 -4 Z" fill="#DDE6F2" stroke="#7A7F8C" stroke-width="2"/><path d="M18 -22 L26 -30" stroke="#7A7F8C" stroke-width="2"/><circle cx="-12" cy="2" r="3.4" fill="#2E2A3B"/><circle cx="10" cy="2" r="3.4" fill="#2E2A3B"/><circle cx="-6" cy="-16" r="4" fill="#F2545B"/><circle cx="4" cy="-15" r="4" fill="#3FAE5A"/></g>`; break;
   case 'flower': s=`<g transform="translate(${x} ${y-8}) scale(1.6)"><path d="M0 0 L0 14" stroke="#3FAE5A" stroke-width="1.6"/>`+[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*3.4}" cy="${Math.sin(a*Math.PI/180)*3.4}" r="2.8" fill="#FF8FA8"/>`).join('')+`<circle r="2" fill="#FFCC33"/></g>`; if(on(0)){for(let k=0;k<4;k++){const ph=((t*1.2+k/4)%1);s+=`<ellipse cx="${110+k*6+ph*10}" cy="${226-ph*30}" rx="3" ry="1.4" fill="#FFE27A" transform="rotate(${ph*300} ${110+k*6} ${226})"/>`;}} break;
   case 'shelf': s=`<g transform="translate(${x} ${y})"><rect x="-18" y="-70" width="36" height="74" fill="#C98A48"/><rect x="-18" y="-46" width="36" height="4" fill="#A86A3D"/><rect x="-18" y="-22" width="36" height="4" fill="#A86A3D"/><g transform="translate(0 -84)"><rect x="-9" y="-12" width="18" height="16" rx="4" fill="#DDF4FF" stroke="#7CC8F0"/><circle cx="-3" cy="-4" r="3" fill="#D9A066"/><circle cx="3" cy="-2" r="3" fill="#D9A066"/></g></g>`; break;
   case 'bathtub': s=`<g transform="translate(${x} ${y})"><path d="M-30 -18 L30 -18 Q30 4 0 4 Q-30 4 -30 -18 Z" fill="#fff" stroke="#AEB8C4" stroke-width="2"/><rect x="-22" y="4" width="4" height="6" fill="#AEB8C4"/><rect x="18" y="4" width="4" height="6" fill="#AEB8C4"/></g>`; if(good){for(let k=0;k<7;k++)s+=`<circle cx="${x-24+k*8}" cy="${y-20-Math.abs(Math.sin(t*2+k))*4}" r="${4+(k%3)}" fill="#fff" stroke="#BFE7FA"/>`; s+=`<g transform="translate(${x+14} ${y-24+Math.sin(t*3)*2})"><ellipse rx="6" ry="4" fill="#FFCC33"/><circle cx="4" cy="-4" r="3" fill="#FFCC33"/><path d="M6 -4 l3 1 l-3 1 Z" fill="${C.beak}"/></g>`;} break;
   case 'toothbrush': { const bx=good?x-24+Math.sin(t*14)*3:x, by=good?y-30:y; s=`<g transform="translate(${bx} ${by}) rotate(${good?-60:-20})"><rect x="-2" y="-18" width="4" height="22" rx="2" fill="#45B6F0"/><rect x="-3" y="-24" width="6" height="7" rx="1.5" fill="#fff" stroke="#AEB8C4"/></g>`; if(good&&on(5))s+=fxSparkle(62,214,t,A[5],30);} break;
   case 'backpack': s=`<g transform="translate(${x} ${y})"><rect x="-12" y="-20" width="24" height="24" rx="6" fill="#45B6F0"/><rect x="-8" y="-8" width="16" height="9" rx="3" fill="#2F86C2"/><path d="M-6 -20 q6 -8 12 0" stroke="#2F86C2" stroke-width="2.4" fill="none"/></g>`; break;
   case 'shoes': s=good?'':shoe(x-8,y+2,-10)+shoe(x+14,y+4,15); break;
   case 'pebble': s=`<g transform="translate(${x+20} ${y})"><path d="M-10 -12 L10 -12 L8 4 L-8 4 Z" fill="#FF8C2B"/><path d="M-8 -12 q8 -10 16 0" stroke="#7A7F8C" stroke-width="1.4" fill="none"/></g>`+(good?'':`<ellipse cx="${on(0)||on(1)?80:x-6}" cy="${on(0)||on(1)?222:y}" rx="4" ry="3" fill="#9AA3B5"/>`); break;
   case 'carseat': s=''; break;
   case 'lollipop': s=good?`<g transform="translate(${x} ${y-10})"><circle r="8" fill="#F2545B"/><path d="M0 -8 q2 -5 4 -6" stroke="#6B3F24" stroke-width="1.5" fill="none"/><ellipse cx="4" cy="-12" rx="3" ry="1.6" fill="#3FAE5A"/></g>`:`<g transform="translate(${x} ${y-14})"><rect x="-1" y="0" width="2" height="18" fill="#fff"/><circle r="9" fill="#FF8FA8"/><path d="M-6 0 a6 6 0 1 1 6 6" stroke="#fff" stroke-width="2" fill="none"/></g>`; break;
   case 'phone': s=''; break;
   case 'redcar': s=toyCar(x,y+4,0,1,'#F2545B'); break;
   case 'crayons': s=`<rect x="${x-18}" y="${y-4}" width="36" height="24" rx="2" fill="#fff" stroke="#E0D5C0" transform="rotate(-6 ${x} ${y})"/>`; const cc=['#F2545B','#FFCC33','#45B6F0','#3FAE5A','#9B6CE0']; cc.forEach((c,i)=>{const gx=good?(i%2? x+22+i*3 : x-30-i*3):x-34+i*4; s+=`<rect x="${gx}" y="${y+2}" width="3" height="12" rx="1.5" fill="${c}"/>`;}); if(good&&on(5))s+=`<path d="M${x-12} ${y+12} Q${x} ${y-2} ${x+12} ${y+12}" stroke="#F2545B" stroke-width="2" fill="none"/><path d="M${x-12} ${y+15} Q${x} ${y+1} ${x+12} ${y+15}" stroke="#45B6F0" stroke-width="2" fill="none"/>`; break;
   case 'yarn': s=`<g transform="translate(${x} ${y+4})"><circle r="8" fill="#9B6CE0"/><path d="M-6 -3 q6 6 12 0 M-6 2 q6 6 12 0" stroke="#7A4FC0" stroke-width="1.2" fill="none"/></g>`; break;
   case 'sandcastle': { const h=good?1:0.35; s=`<g transform="translate(${x} ${y+8})"><rect x="-20" y="${-24*h}" width="40" height="${24*h}" fill="#F4D58D"/>${good?`<rect x="-26" y="-34" width="12" height="12" fill="#F4D58D"/><rect x="14" y="-34" width="12" height="12" fill="#F4D58D"/><rect x="-8" y="-44" width="16" height="20" fill="#F4D58D"/><path d="M0 -44 L0 -56 L8 -52 L0 -48" fill="#F2545B" stroke="#7A7F8C"/>`:`<ellipse cx="0" cy="0" rx="26" ry="6" fill="#F4D58D"/>`}</g>`;} break;
   case 'swing': { const a=Math.sin(t*2)*18; s=`<g transform="translate(${x} ${y+10})"><path d="M-18 0 L-12 -64 L12 -64 L18 0" stroke="#F2545B" stroke-width="3" fill="none"/><g transform="translate(0 -64) rotate(${a})"><path d="M-6 0 L-6 44 M6 0 L6 44" stroke="#7A7F8C" stroke-width="1.2"/><rect x="-8" y="44" width="16" height="4" rx="2" fill="#45B6F0"/></g></g>`;} break;
   case 'slide': s=`<g transform="translate(${x} ${y+28}) scale(.9)">${slideProp(0,0)}</g>`; break;
   case 'thunder': { const fl=(!good&&(t%2.4)<0.15)?1:0; s=`<rect x="104" y="96" width="60" height="70" rx="4" fill="${fl?'#FFF3C4':'#1B2550'}" stroke="#C9C3E8" stroke-width="4"/><g transform="translate(134 118)"><circle cx="-10" r="9" fill="#5B6AA8"/><circle cx="4" cy="-4" r="11" fill="#5B6AA8"/><circle cx="16" r="8" fill="#5B6AA8"/>${good?'':'<path d="M2 6 L-4 18 L4 16 L-2 30" stroke="#FFD84D" stroke-width="2.4" fill="none"/>'}</g>`;} break;
   case 'milk': { const wipe=good?clamp((t-A[4])/3):0; s=`<g transform="translate(${x} ${y})"><g transform="rotate(${good?0:80})"><path d="M-5 -14 L5 -14 L4 0 L-4 0 Z" fill="#fff" stroke="#AEB8C4"/></g></g><ellipse cx="${x+18}" cy="${y+4}" rx="${18*(1-wipe)+0.1}" ry="${5*(1-wipe)+0.1}" fill="#fff" opacity=".95"/>`+(good?`<rect x="${x+10+Math.sin(t*10)*6}" y="${y-2}" width="16" height="8" rx="2" fill="#45B6F0"/>`:''); } break;
   case 'painting': s=`<g transform="translate(${x} ${y+20})">${easel(0,0,good?0:1,good?clamp((t-A[4])/2.5):0)}</g>`; break;
   case 'icecream': s=iceCream(good?x:x-14,y-24,1.5,good?0:1)+(good?'':`<ellipse cx="${x-14}" cy="${y+8}" rx="9" ry="3" fill="#FF8FA8"/>`); break;
   case 'teddy': { let g=teddy(x,y,1.5); if(!good) g=g.replace(`<circle cx="7" cy="-13" r="4" fill="#A86A3D"/>`,''); else g+=`<g transform="translate(${x+10} ${y-20}) rotate(30)"><rect x="-6" y="-2" width="12" height="4" rx="2" fill="#FF8FA8"/></g>`; s=g;} break;
   case 'tablet': s=`<g transform="translate(${x} ${y-6})"><rect x="-20" y="-14" width="40" height="28" rx="4" fill="#2E2A3B"/>${good?'<rect x="-17" y="-11" width="34" height="22" rx="2" fill="#1B1830"/>':`<rect x="-17" y="-11" width="34" height="22" rx="2" fill="#7CD3FF"/><circle cx="${-5+Math.sin(t*5)*6}" cy="0" r="5" fill="#FFCC33"/>`}</g>`; break;
   case 'stethoscope': s=on(4)||on(5)?`<path transform="translate(62 214) scale(${0.8+0.3*Math.abs(Math.sin(t*6))})" d="M0 5 C -7 0, -6 -6, 0 -3 C 6 -6, 7 0, 0 5 Z" fill="#F2545B"/>`:''; break;
  }
  return s;
}
const PROPPOS={scissors:{x:100,y:236},pills:{x:100,y:262},cocoa:{x:98,y:236},diaper:{x:104,y:270},coat:{x:96,y:262},clipper:{x:114,y:236},chair:{x:100,y:270},rattle:{x:96,y:250},fountain:{x:98,y:268},vacuum:{x:108,y:262},pot:{x:100,y:214},potty:{x:104,y:268},broccoli:{x:96,y:256},blocks:{x:100,y:266},mess:{x:100,y:266},book:{x:100,y:262},soapCookie:{x:92,y:262},cart:{x:106,y:268},flower:{x:98,y:262},shelf:{x:96,y:268},bathtub:{x:112,y:270},toothbrush:{x:96,y:258},backpack:{x:88,y:262},shoes:{x:96,y:270},pebble:{x:100,y:266},lollipop:{x:104,y:240},redcar:{x:96,y:266},crayons:{x:96,y:258},yarn:{x:100,y:266},sandcastle:{x:100,y:266},swing:{x:150,y:266},slide:{x:104,y:266},milk:{x:96,y:262},painting:{x:100,y:262},icecream:{x:96,y:262},teddy:{x:100,y:262},tablet:{x:96,y:252},ball:{x:96,y:268}};
function storyEpisode(cfg){
  EP.TIMING='v2'; EP.LANGV=cfg.lang;
  if(cfg.lang==='vi'){EP.BADGE_TEXT='🐥 Gà Con'; EP.OUTRO='Hẹn gặp lại bé nhé!';}
  let B;
  EP.init=function(){
    const LINES=cfg.lines.map(([tag,text],i)=>[tag,text,cfg.spk[i]]);
    B=setupEpisode(LINES,{ep:cfg.cover,sub:cfg.lang==='vi'?'Hẹn gặp lại bé nhé!':'See you next time!'});
    if(cfg.lang==='vi'){EP.LANG.en.name='Gà Con';}
    const ox=cfg.other==='owl'?128:(cfg.other==='mom'||cfg.other==='momBaby'?132:124), vx=cfg.victim==='other'?ox:62;
    EP.SHOTS=shotsAt(B,[cfg.shot0||[-1,1.3,92,236,1.38,92,236],[1,1.1,94,240,1.15,94,240],[2,1.5,vx,232,1.58,vx,230],[3,1.55,64,226,1.62,64,224],[4,1.1,94,240,1.15,94,240],[5,1.15,92,240,1.2,92,240]]);
    const A=B.at, pop=['boing','thud','crack','whoosh'];
    EP.SFX=[[0.1,'whoosh',.35],[0.3,pop[cfg.code.length%4],.35],[A[2],'ting784',.2],[A[3],'ting1568',.3],[A[4],'ting2093',.35],[A[4]+0.5,'pop',.4],[A[5],'applause',1],[A[5]+0.1,'ting2637',.3]];
    if(['kitchen','bathroom','playroom','home','night','store','car','clinic'].includes(cfg.scene))EP.SFX.push([0,'noambience',0]);
  };
  EP.main=function(t){
    const A=B.at,on=i=>lineOn(B,t,i), good=t>=A[4]-0.1;
    const P=PROPPOS[cfg.prop]||{x:98,y:264};
    let w=storyScene(cfg.scene,t,good);
    // vị trí & biểu cảm Gà Con
    let cx=62, cy=226, cs=.5, ce='open', cwl=0, cwr=0, cj=0, rot=0, body=C.body, sy=1;
    const vChick=cfg.victim==='chick', vOther=cfg.victim==='other';
    if(on(0)){ce=vChick?'sad':'wow'; rot=Math.sin(t*10)*4; if(cfg.reach)cx=lerp(62,78,eOut(prog(t,0,0.6)));}
    if(on(1)){ce=vChick?'sad':'open'; if(cfg.reach)cx=78; if(cfg.wiggle)rot=Math.sin(t*8)*8;}
    if(on(2)){ce=vChick?'sad':'open';}
    if(on(3)){ce='open';}
    if(good){ce='happy'; if(on(4)&&t<A[4]+0.6)cwl=110*eOut(prog(t,A[4],A[4]+0.3));}
    if(on(5)){cj=7*Math.abs(Math.sin(t*Math.PI*1.6)); cwl=110; cwr=-110;}
    if(t>A[5]+1.6){cj=0; cwl=0; cwr=waveWR(t,A[5]+1.6);}
    if(cfg.faces){const F=cfg.faces; if(t<A[1]-0.05&&F[0])ce=F[0]; for(let i=1;i<4;i++)if(on(i)&&F[i])ce=F[i];}
    if(cfg.shiver&&!good&&(on(1)||on(2)))rot=Math.sin(t*40)*3;
    if(cfg.runaway&&!good&&(on(0)||on(1)))cx=62+Math.sin(t*3)*14;
    if(cfg.prop==='vacuum'&&!good&&(on(1)||on(2)))cx=lerp(62,50,prog(t,A[1],A[1]+0.5));
    if(cfg.prop==='carseat'){cy=220;}
    if(cfg.prop==='shelf'&&!good){cx=96; cy=174; cs=.4; rot=Math.sin(t*9)*6;}
    if(cfg.prop==='bathtub'&&good){cx=108; cy=232; cs=.4;}
    if(cfg.prop==='book'&&on(5)&&t>A[5]+1.2){ce='sleep';}
    if(cfg.prop==='soapCookie'&&!good){body=C.body;}
    let cm=mouthFor(B,t,'chick'); if(t<A[1]-0.05&&cfg.faces&&['shock','scared'].includes(cfg.faces[0]))cm=Math.max(cm,0.45);
    // nhân vật phụ
    let oe=vOther&&!good?'sad':'happy', of=0, oj=on(5)?7*Math.abs(Math.sin(t*Math.PI*1.6+1)):0;
    if(cfg.other==='mom'&&!good&&cfg.victim==='none')oe='open';
    if(on(0)&&cfg.spk[0]==='other')of=Math.abs(Math.sin(t*10));
    const hide=cfg.hideOtherUntil!=null&&t<A[cfg.hideOtherUntil]-0.2;
    let ox=cfg.other==='owl'?128:(cfg.other==='mom'||cfg.other==='momBaby'?132:124);
    if(cfg.other==='kitty'&&on(2))ox=lerp(124,170,prog(t,A[2],A[2]+0.8));
    if(cfg.other==='kitty'&&on(3))ox=170;
    if(cfg.hideOtherUntil!=null&&!hide)ox=lerp(200,132,eOut(prog(t,A[cfg.hideOtherUntil]-0.2,A[cfg.hideOtherUntil]+0.6)));
    const oy=cfg.other==='mom'||cfg.other==='momBaby'?222:226;
    if(cfg.prop==='carseat'){w+=`<rect x="34" y="196" width="56" height="70" rx="12" fill="#3B3E66"/><rect x="40" y="186" width="44" height="22" rx="10" fill="#3B3E66"/>`;}
    w+=storyOther(cfg.other,ox,oy,{eyes:oe,mouth:mouthFor(B,t,'other'),flap:of,jump:oj,hide,babySad:cfg.prop==='rattle'&&!good&&t>A[1]},t);
    // đồ vật (vẽ trước Gà Con trừ khi nằm trước mặt)
    const pr=propDraw(cfg.prop,t,good,A,on,P);
    const front=['scissors','pills','cocoa','clipper','rattle','broccoli','toothbrush','pebble','lollipop','crayons','icecream','soapCookie','stethoscope'].includes(cfg.prop);
    if(!front)w+=pr;
    if(cfg.prop==='phone'){w+=`<g transform="translate(${ox+16} ${oy-6}) rotate(${good?0:10})"><rect x="-4" y="-8" width="8" height="14" rx="2" fill="#2E2A3B"/></g>`;}
    w+=selChick(cx,cy,cs,{rot,sy,jump:cj,wl:cwl,wr:cwr,eyes:ce,body,mouth:cm},t);
    if(cfg.prop==='soapCookie'&&!good)w+=`<circle cx="34" cy="232" r="3" fill="#8B5A2B" opacity=".8"/><circle cx="90" cy="236" r="3.4" fill="#8B5A2B" opacity=".8"/><circle cx="40" cy="242" r="2.4" fill="#8B5A2B" opacity=".8"/>`;
    if(cfg.prop==='carseat')w+=`<path d="M48 214 L76 246 M76 214 L48 246" stroke="${good?'#2F86C2':'transparent'}" stroke-width="5" stroke-linecap="round"/>`+(good&&on(4)&&t<A[4]+1.2?`<text x="90" y="200" font-family="'Baloo 2'" font-weight="800" font-size="12" fill="#F2545B" stroke="#fff" stroke-width="3" paint-order="stroke">CLICK!</text>`:'');
    if(cfg.prop==='coat'&&good)w+=`<g transform="translate(${cx} ${cy-cj}) scale(${cs})"><path d="M-60 6 Q-62 66 -20 70 L20 70 Q62 66 60 6 Q30 26 0 26 Q-30 26 -60 6Z" fill="#E63946"/><path d="M0 26 V70" stroke="#B02A35" stroke-width="3"/><circle cx="-8" cy="40" r="3" fill="#FFCC33"/><circle cx="-8" cy="56" r="3" fill="#FFCC33"/><path d="M-44 -40 Q-2 -96 44 -40 Z" fill="#45B6F0"/><circle cx="0" cy="-74" r="10" fill="#fff"/><rect x="-48" y="-46" width="96" height="12" rx="6" fill="#fff"/></g>`;
    if(cfg.prop==='diaper'&&good)w+=`<g transform="translate(${cx} ${cy-cj}) scale(${cs})"><path d="M-40 40 Q0 78 40 40 L36 62 Q0 82 -36 62Z" fill="#fff" stroke="#C9C3E8" stroke-width="3"/><circle cx="0" cy="58" r="5" fill="#7FC8F8"/></g>`;
    if(cfg.prop==='vacuum'&&!good&&(on(1)||on(2)))w+=`<g transform="translate(${cx} ${cy})">${[0,1].map(k=>`<path d="M${-30+60*k} -6 q${k?8:-8} 6 0 14" stroke="#7A7F8C" stroke-width="2.4" fill="none" opacity=".7"/>`).join('')}</g>`;
    if(front)w+=pr;
    // hiệu ứng theo câu
    if(on(2)){ if(vChick)w+=fxTears(cx,cy-12,t); if(vOther&&cfg.other!=='kitty')w+=fxTears(ox,oy+(cfg.other==='frog'?24:6),t); }
    if(on(0)&&vOther&&cfg.other!=='kitty')w+=fxTears(ox,oy+(cfg.other==='frog'?24:6),t);
    if(on(3))w+=fxQ(cx,cy-44,t,A[3]+0.1);
    if(on(4)&&t<A[4]+1.6)w+=fxBulb(cx,cy-46,t,A[4]);
    if(t>A[5])w+=fxHearts(96,212,t,A[5]);
    if(['meadow','playground','roadside','daycare'].includes(cfg.scene))w+=wind(t);
    let s=`<g transform="${cam(t)}">${w}</g>`;
    s+=bigWord(cfg.cover,t,cfg.faces?-0.4:0.12,A[1]-0.1,118,'#F2545B',36); // tập có faces: chữ hiện sẵn ở giây 0 (khung ảnh bìa)
    s+=bigWord(cfg.ruleWord||'',t,A[4]+0.2,A[5]-0.1,118,'#3FAE5A',30);
    if(cfg.scene==='night'&&!good)s+=`<rect width="180" height="320" fill="#141A33" opacity=".18"/>`;
    return s+confetti(t,A[5],3);
  };
}
