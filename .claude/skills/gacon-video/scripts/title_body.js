// Màn mở đầu video dài (khung ngang)
const EP={SHIFT:0,INTRO:5,MAIN:0.6,END:99};
EP.LANG={en:{caps:[],name:'Little Chick',sub:'',ep:'Kindness Stories'}};
EP.SHOTS=[[0,99,1,90,240,1,90,240]];
EP.main=function(t){return `<g transform="${cam(t)}">${meadow(t)}</g>`;};
