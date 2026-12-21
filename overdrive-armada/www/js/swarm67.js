/* v20.5 — 제노스: 거대 생명체 무리 출현 이벤트
   · 일제 융기(volley): 4마리가 시차를 두고 솟아 넓게 덮친다 — 사이 틈을 찾아라
   · 교차 습격(cross): 양옆에서 솟은 2마리가 머리 위로 엇갈리고, 가운데서 1마리 더
   · 포위(ring): 5마리가 사방에서 솟아 내 자리로 모여든다 — 마지막 순간 빠져나가라 */
'use strict';
function sw67One(o){const _b=banner,_t=teleCircle,_r=SFX.roar;banner=()=>{};teleCircle=()=>{};SFX.roar=()=>{};try{xnWorm();}finally{banner=_b;teleCircle=_t;SFX.roar=_r;}
 const w=XN.worms[XN.worms.length-1];if(!w)return;w.A.set(o.ax,-20,o.az??-175);w.C.set(o.cx??(o.ax+o.bx)/2,o.cy??34,o.cz??-100);w.B.set(o.bx,-22,o.bz??-6);w.t=o.t??-1.2;
 const wait=Math.max(.05,(-w.t)/.42);setTimeout(()=>{if(state!=='play')return;teleCircle(o.ax,-6,3,1,null,null,0xff50c0);for(let k=0;k<18;k++)sparks.spawn(o.ax,-10,w.A.z,rnd(-10,10),rnd(4,22),rnd(-6,6),.6,1,.8,1.2,1.6,1.2);SFX.roar&&SFX.roar();shake(.4);},Math.max(0,(wait-1)*1000));}
function sw67Start(kind){if(!XN.on||state!=='play')return;kind=kind||pick(['volley','cross','ring']);const px=clamp(P.x,-8,8);
 const T={volley:['일제 융기','거대 생명체 무리가 연달아 솟구친다 — 틈을 찾아라'],cross:['교차 습격','양옆에서 솟아 머리 위로 엇갈린다'],ring:['포위','사방에서 솟아 내 자리로 모여든다 — 마지막에 빠져나가라']}[kind];
 banner(T[0],T[1],'#ff70d0');SFX.alarm&&SFX.alarm();shake(.8);
 if(kind==='volley'){const xs=[-8.5,-3,2.5,8].sort(()=>Math.random()-.5);xs.forEach((x,i)=>sw67One({ax:clamp(x+rnd(-4,4),-12,12),bx:x,t:-1.2-i*.38}));}
 else if(kind==='cross'){const s=Math.random()<.5?1:-1;sw67One({ax:-22*s,bx:12*s,cx:-4*s,cy:22,cz:-80,az:-150,t:-1.2});sw67One({ax:22*s,bx:-12*s,cx:4*s,cy:26,cz:-70,az:-160,t:-1.45});sw67One({ax:rnd(-3,3),bx:px,t:-2.1});}
 else{for(let i=0;i<5;i++){const a=i/5*TAU+rnd(-.2,.2);sw67One({ax:clamp(px+Math.cos(a)*16,-20,20),az:-150-Math.sin(a)*25,bx:clamp(px+Math.cos(a)*3.2,-10,10),cx:px+Math.cos(a)*9,cy:24+i*2,cz:-80,t:-1.2-i*.22});}}}
{const _se=startEvent;startEvent=function(k){if(k==='wormSwarm'){sw67Start();return;}return _se.apply(this,arguments);};}
{const _mp=makePlan;makePlan=function(sc){const p=_mp(sc);if(sc===SECTORS.xenos){let n=0;for(const e of p)if(e.ev==='worm'&&e.t>20){e.ev='wormSwarm';n++;}}return p;};}
window.__armada.sw67=sw67Start;
