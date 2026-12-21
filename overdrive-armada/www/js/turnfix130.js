/* v27.2 — 네온 메갈로폴리스 급선회(좌·우)를 자연스럽게
   이전: 선회 중간에 세계 전체가 한쪽으로 크게 휘었다가 반대쪽으로 '툭' 넘어가고(블러로 가림), 카메라가 48° 가까이 기울어
         빌딩들이 사선으로 눕는 것처럼 보였음 + 기체가 87°까지 넘어갔다가 끝날 때 0으로 '툭' 복귀
   지금: 빌딩·바닥이 선회 방향과 반대로 부드럽게 한 번 흘렀다가 제자리로 돌아옴(끊김·넘김 없음), 블러 약하게,
         카메라 롤은 기체 기울기의 1/3 정도(지평선이 읽힘), 기체는 약 60°까지 부드럽게 눕고 부드럽게 일어섬 */
'use strict';
const TF={};
{const _wt=wbTarget;wbTarget=function(){_wt.apply(this,arguments);const T=typeof TURN!=='undefined'?TURN:null;
  if(typeof NE!=='undefined'&&NE.on&&T&&(T.kind==='left'||T.kind==='right')&&T.t>=T.warn&&state==='play'){const k=T.k||0,s=Math.sin(k*PI);
   WBD.sx=-T.dir*.24*s*s*(3-2*s);if(typeof FX!=='undefined'&&FX.uBlur)FX.uBlur.value=Math.min(FX.uBlur.value,.22);}};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(state!=='play'||typeof NE==='undefined'||!NE.on)return;const T=typeof TURN!=='undefined'?TURN:null;
  if(T&&(T.kind==='left'||T.kind==='right')){if(T.t>=T.warn)camRoll=MV.rz*.34;}else if(!T&&Math.abs(MV.rz)>.002)camRoll=MV.rz*.34;};}
/* 네온에서는 기체가 덜 눕도록(약 60°) — 목표 기울기를 줄임 */
{const _mt=mvTarget;mvTarget=function(T){const r=_mt.apply(this,arguments);if(r&&T&&(T.kind==='left'||T.kind==='right')&&T.t>=T.warn&&typeof NE!=='undefined'&&NE.on){r[2]*=.88;r[1]*=.8;}return r;};}
window.__armada&&(window.__armada.tf=TF);
