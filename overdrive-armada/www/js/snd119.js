/* v26.5 — 출격이 끝난 뒤 남던 소리 정리
   하이퍼 회랑처럼 배경음(바람·치직 소리)과 가속 엔진음이 큰 구간에서 격추된 뒤 메인화면으로 가도
   소리가 출격 중 크기 그대로 남아 있었음 → 정산 화면에서는 줄이고, 메인화면에 오면 메인화면 크기로 되돌림 */
'use strict';
function sndCalm(){try{if(!AU.ctx)return;AU.ambSet&&AU.ambSet('title');engineSet(1,false);if(AU.las)AU.las.g.gain.setTargetAtTime(0,AU.ctx.currentTime,.05);if(typeof HF!=='undefined'&&HF.sizz){HF.sizzOn=false;hfSizzle(false);}}catch(e){}}
{const _s=showScreen;showScreen=function(id){const r=_s.apply(this,arguments);if(id==='title'||id==='over')sndCalm();return r;};}
