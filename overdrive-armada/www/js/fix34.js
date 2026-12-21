/* 오버드라이브 아마다 — v18.2 회전 광선(spokes) 중심 하향
   · 기존: 중심이 화면 위쪽(y 0~3)에 고정 → 아래쪽에 피할 공간이 많이 남음
   · 변경: 중심을 플레이 영역 중·하단(y −2.2~0.6)으로, 가로는 플레이어 쪽으로 치우쳐 화면 전체를 고르게 덮음 */
'use strict';
/* v18.2 회전 광선 다양화: 같은 8방향 회전만 반복되지 않도록 5종 변형을 순환 (보스마다 시작점이 다름) */
const SPK_N=['회전 광선 — 광선 사이 틈을 따라 도세요!','협공 광선 — 중앙으로 모였다가 위아래로!','평행 광선 벽 — 사이 틈으로 빠져나가라!','교차 표적 사격 — 표식에서 벗어나라!','탐조 광선 — 위에서 쓸어내린다!'];
PAT.spokes=function(b,d,ph){const D=diff();b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.spV=((b.spV??Math.floor(Math.random()*5))+1)%5;const v=b.spV,col=0xff5a2a;toast(SPK_N[v],true);SFX.charge(1.5,0,.08);
  if(v===0){const n=ph?4:3,a0=rnd(0,PI),dir=Math.random()<.5?-1:1,rot=dir*(ph?.42:.28)*Math.min(1.3,D);const cx=clamp(P.x*.45+rnd(-1.5,1.5),-4,4),cy=clamp(P.y*.3-1+rnd(-.8,.8),-2.2,.6);
   for(let k=0;k<n;k++)beamLine(b.core.wp,cx,cy,a0+k*PI/n,{tele:1.8,fire:3.4,w:.4,rot,rotTele:true,color:col});}
  else if(v===1){for(const s of[-1,1])beamLine(b.core.wp,s*11,1,PI/2,{tele:1.1,fire:3,w:.45,vx:-s*(5.5+D),stopX:s*1.6,color:col,len:16});const y=clamp(P.y+rnd(-1,1),-2.5,5);beamLine(b.core.wp,0,y,0,{tele:2.4,fire:.7,w:.5,color:0xff3a60});}
  else if(v===2){const ang=(Math.random()<.5?1:-1)*rnd(.35,.6),side=Math.random()<.5?-1:1,n=ph?4:3,gap=6;for(let k=0;k<n;k++)beamLine(b.core.wp,side*(13+k*gap),1,PI/2+ang,{tele:1.2,fire:3.6,w:.42,vx:-side*(6+D),color:col,len:20});}
  else if(v===3){const n=ph?4:3;for(let k=0;k<n;k++)sched(k*.5,()=>{if(!ok25(b))return;const L=leadPoint(b.core.wp,60,.6+k*.15);for(const a of[PI/4,-PI/4])beamLine(b.core.wp,clamp(L.x,-9,9),clamp(L.y,-3,5.5),a,{tele:.75,fire:.35,w:.38,color:0xff4a70,len:11});});}
  else{const px=clamp(b.g.position.x,-5,5),py=BYH+2.5,dir=P.x>px?1:-1,n=ph?4:3;for(let k=0;k<n;k++){const a=-PI/2+(k-(n-1)/2)*.32-dir*.55;beamLine(b.core.wp,px,py,a,{tele:1.3,fire:3,w:.4,rot:dir*.36*Math.min(1.25,D),color:col,len:34});}}}
 return beams.length===0&&b.ct>.5;};
