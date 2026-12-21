/* 오버드라이브 아마다 — v18.1 경제 재조정
   · 모든 영구 업그레이드 비용 ×5 (단계마다 2배 증가는 유지): 비용 = 기본 비용 × 5 × 2^레벨
   · 크레딧 획득량 ½: 출격 정산 · 보너스 · 미션 보상 · 보급 상자 등 모든 크레딧 수입에 적용 (지출은 그대로)
   · 정산 화면의 '+크레딧' 표시도 실제 획득량으로 표시 */
'use strict';
const ECO={cost:5,gain:.5};
UPG.forEach(u=>{const c0=u.d0!==undefined?u.d0:u.c(0);u.d0=c0;u.c=l=>Math.round(c0*ECO.cost*Math.pow(2,l));});
{let cr=save.credits||0;Object.defineProperty(save,'credits',{configurable:true,enumerable:true,get(){return cr;},set(v){const d=v-cr;cr=d>0?cr+Math.round(d*ECO.gain):v;}});}
{const _er=endRun;endRun=function(){const c0=save.credits;const r=_er.apply(this,arguments);if(run&&!run.test){const g=save.credits-c0;run.credits=g;const el=$('oCred');if(el)el.textContent='+'+g.toLocaleString();}return r;};}
window.__armada.ECO=ECO;
