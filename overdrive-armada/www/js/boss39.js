/* 오버드라이브 아마다 — v18.4
   ① 모든 중간 보스 · 섹터 보스 HP +30% (전설의 에이스 제외)
   ② 실드 바 표시 곡선: 실제 피해량은 그대로, 화면의 바는 표시값 = 실제비율^1.35
      → 실드가 많을 때는 바가 빨리 줄고, 바닥에 가까울수록 천천히 줄어 '아슬아슬하게 버텨내는' 체감
   ③ 보스 도달 시 실드 80% 이상이면 '전력 강화' 보스: HP ×1.25 · 공격 템포 ×1.2 · 보스전 중 받는 피해 ×1.25 (필살기 제외) */
'use strict';
const B39={};
{const _sb=spawnBoss;spawnBoss=function(f){const hi=P&&P.alive&&P.shield>=P.maxShield*.8;const r=_sb(f);const b=boss;if(b&&b.core){b.core.hp*=1.3;b.core.max*=1.3;
  if(hi){b.elite80=true;b.core.hp*=1.25;b.core.max*=1.25;setTimeout(()=>{if(boss===b){banner('⚠ 보스 전력 강화','실드 80% 이상 도달 감지 — 화력·공격 속도·내구 상승','#ff7a4a');const s=$('bosssub');if(s&&!s.textContent.includes('전력 강화'))s.textContent='★ 전력 강화 · '+s.textContent;}},2600);}}return r;};}
{const _sm=spawnMid;spawnMid=function(k){_sm(k);const b=mid;if(b&&b.key!=='legend'){b.hp*=1.3;b.max*=1.3;}};}
{const _rp=runPattern;runPattern=function(bb,d,ph,key){if(boss&&bb===boss&&boss.elite80)d*=1.2;return _rp(bb,d,ph,key);};}
let b39pct=false;if(typeof ultHurt==='function'){const _uh=ultHurt;ultHurt=function(){b39pct=true;try{return _uh.apply(this,arguments);}finally{b39pct=false;}};}
{const _h=hurt;hurt=function(dmg){if(!b39pct&&boss&&boss.elite80&&dmg>0)dmg*=1.25;return _h.call(this,dmg);};}
/* 보스 사격 속도: 보스 무기 쿨다운(arsenal·중탄)도 빠르게 */
{const _ub=updateBoss;updateBoss=function(d){_ub(d);const b=boss;if(b&&b.elite80&&b.st==='fight'){if(b.lanceT!==undefined)b.lanceT-=d*.2;if(b.ultT!==undefined)b.ultT-=d*.1;if(typeof ARS!=='undefined'&&ARS.t>0)ARS.t-=d*.25;}};}
/* 실드 바 표시 곡선 */
const shDisp=a=>a>=1?1:Math.pow(Math.max(0,a),1.35);
{const _hud=updateHUD;updateHUD=function(){try{return _hud.apply(this,arguments);}finally{const sh=$('shd');if(sh&&P.maxShield)sh.style.width=(shDisp(P.shield/P.maxShield)*100)+'%';}};}
window.__armada.B39={shDisp};
