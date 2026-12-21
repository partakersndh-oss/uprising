/* v21.5 — 폭풍 요격함 보레아스: 까다롭지만 반드시 피할 길이 있는 탄막으로 재조정
   · 낙뢰 기둥: 기둥 사이 간격을 항상 3.4 이상 보장, 한 번에 최대 5줄, 낙하 간격을 늘려 읽을 시간 확보
   · 측풍 돌풍: 밀어내는 힘 28→16(2단계 20), 가로 탄환은 '빈 띠'(높이 3.2)를 남기고 발사 — 빈 띠가 천천히 위아래로 움직임
   · 토네이도 기둥: 기둥 사이 통로 폭 최소 4.5, 플레이어 위치에는 기둥을 세우지 않음, 탄속 26→21
   · 소닉 붐: 충격파 틈 2배 가까이 확대(±0.36→±0.55rad), 틈이 항상 플레이어 근처로 열림, 파동 간격 0.6→0.85초
   · 패턴이 진행 중일 때는 상시 탄막을 쏘지 않음(겹쳐서 길이 막히던 원인) */
'use strict';
Object.assign(PAT,{
 tornado(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;const n=ph?3:2;b.cols=[];const cand=ph?[-8.5,0,8.5]:[-6,6];const sh=clamp(P.x,-1.5,1.5)>0?-1.2:1.2;
   for(let k=0;k<n;k++){let x=cand[k]+sh;if(Math.abs(x-P.x)<2.6)x+=(x<P.x?-1:1)*2.2;b.cols.push({x:clamp(x,-9.5,9.5),a:rnd(0,TAU),dir:k%2?1:-1});}toast('토네이도 기둥 — 소용돌이 사이로!',true);}
  if(b.ct>.5&&b.tt>.06/jDk()){b.tt=0;const z=b.core.wp.z+3;for(const c of b.cols){c.a+=.42*c.dir;for(let s=0;s<2;s++){const a=c.a+s*PI,r=1.7;fireEB(c.x+Math.cos(a)*r,1.5+Math.sin(b.ct*2.4+s)*4,z,0,0,21*jDk(),s?'e':'v');}}}
  else if(b.ct<=.5&&b.tt>.1){b.tt=0;for(const c of b.cols)ring(c.x,1.5,b.core.wp.z+3,2,0xd0e0ff,.35);}
  return b.ct>(ph?3.4:2.8);},
 crosswind(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;b.side=Math.random()<.5?-1:1;b.gy=clamp(P.y,-1.5,4.5);b.gd=Math.random()<.5?1:-1;toast(b.side>0?'측풍 돌풍 →  왼쪽으로 버텨라!':'←  측풍 돌풍  오른쪽으로 버텨라!',true);SFX.whoosh&&SFX.whoosh(b.side*6);
   for(let k=0;k<8;k++)teleLine(V3(-b.side*14,rnd(-3,7),-6),V3(b.side*14,rnd(-3,7),-6),.6,0xffe0c0,.03);}
  if(b.ct>.6&&b.ct<2.6){KV.x+=b.side*(ph?20:16)*d;b.gy+=b.gd*1.5*d;if(b.gy>4.4||b.gy<-1.6)b.gd*=-1;
   if(b.tt>.085){b.tt=0;let y,g=0;do{y=rnd(-3.6,6.4);}while(Math.abs(y-b.gy)<1.6&&g++<12);if(Math.abs(y-b.gy)>=1.6)fireEB(-b.side*16,y,0,b.side*(16+stage*.6),0,0,'b');}}
  return b.ct>2.9;},
 lightning(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;b.xs=[];const n=ph?5:4,sp=4.4,off=rnd(-1.6,1.6);const c0=Math.round((P.x-off)/sp)*sp+off;/* 첫 줄은 플레이어 위 — 움직이게 만든다 */
   for(let k=0;k<n;k++){const j=k===0?0:(k%2?1:-1)*Math.ceil(k/2);const x=c0+j*sp;if(Math.abs(x)<=10.5)b.xs.push(x);}toast('낙뢰 기둥 — 번개 사이를 읽어라',true);}
  if(b.k<b.xs.length&&b.ct>b.k*.42/jDk()){const x=b.xs[b.k++];beamLine(b.core.wp,x,1,PI/2,{tele:.95/jDk(),fire:.32,w:.55,color:0xd0e0ff});}
  return b.k>=b.xs.length&&b.ct>b.xs.length*.42+1.4;},
 sonicBoom(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.k=0;toast('소닉 붐 — 충격파의 틈으로!',true);}
  if(b.k<3&&b.ct>b.k*.85/jDk()+.3){const w=b.core.wp,n=30,ga=Math.atan2(P.y-w.y,P.x-w.x)+rnd(-.45,.45);for(let i=0;i<n;i++){const a=i/n*TAU;let da=Math.abs(((a-ga)%TAU+TAU)%TAU);da=Math.min(da,TAU-da);if(da<.55)continue;fireEB(w.x,w.y,w.z,Math.cos(a)*11,Math.sin(a)*8,19*jDk(),'f');}
   ring(w.x,w.y,w.z+2,6,0xffe0c0,.6);shake(.4);SFX.boom&&SFX.boom(3,0,w.z);b.k++;}
  return b.k>=3&&b.ct>3;},
});
if(typeof STYLE!=='undefined'&&STYLE.boreas)STYLE.boreas.amb=.6;
if(typeof bossAmbient2==='function'){const _ba=bossAmbient2;bossAmbient2=function(d){if(boss&&boss.def&&boss.def.key==='boreas'&&boss.cur)return;return _ba.apply(this,arguments);};}
