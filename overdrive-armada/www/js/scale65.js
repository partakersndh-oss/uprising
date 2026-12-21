/* v20.5 — 플레이어 전력에 맞춘 중간보스·보스 체력 보정
   · 실제로 넣고 있는 피해량(초당 피해, 최근 15초 중 가장 센 2초 구간)을 계속 측정
   · 중간보스: 최소 약 15초(스테이지가 오를수록 +) 버티도록 체력 상향 (최대 ×8)
   · 보스: 코어가 최소 약 50초 버티도록 체력 상향 (최대 ×4), 부위는 제곱근만큼
   · 약할 때는 보정 없음(×1) — 강해진 만큼만 따라온다 */
'use strict';
const SC65={buf:new Float32Array(16),i:0,t:0,dps:0,last:{mid:1,boss:1}};
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,quiet){if(dmg>0&&t&&(t.kind?t.owner&&t.alive:t.alive))SC65.buf[SC65.i]+=dmg;return _dt.apply(this,arguments);};}
function sc65Tick(d){SC65.t+=d;if(SC65.t<1)return;SC65.t-=1;let best=0;for(let k=0;k<15;k++){const a=SC65.buf[(SC65.i-k+16)%16],b=SC65.buf[(SC65.i-k-1+16)%16];best=Math.max(best,(a+b)/2);}
 /* 빨리 오르고 천천히 내림 */SC65.dps=best>SC65.dps?SC65.dps+(best-SC65.dps)*.5:SC65.dps+(best-SC65.dps)*.04;SC65.i=(SC65.i+1)%16;SC65.buf[SC65.i]=0;}
function sc65Need(base){return base*(1+.05*Math.max(0,(stage||1)-1)+.15*(loop||0));}
{const _ue=updateEnemies;updateEnemies=function(d){const r=_ue.apply(this,arguments);if(state==='play')sc65Tick(d);return r;};}
{const _sn=startStage;startStage=function(){const r=_sn.apply(this,arguments);/* 스테이지 사이에도 측정치는 유지하되 살짝 감쇠 */SC65.dps*=.85;return r;};}
{const _nr=newRun;newRun=function(){SC65.dps=0;SC65.buf.fill(0);return _nr.apply(this,arguments);};}
{const _sm=spawnMid;spawnMid=function(k){_sm.apply(this,arguments);const b=mid;if(!b)return;const want=SC65.dps*sc65Need(21);const f=clamp(want/Math.max(1,b.max),1,8);SC65.last.mid=f;
  if(f>1.02){b.hp*=f;b.max*=f;for(const p of b.parts||[])if(p.kind!=='core'){const g=Math.sqrt(f);p.hp*=g;p.max=(p.max||p.hp/g)*g;}const s=$('bosssub');if(s&&f>1.4)s.textContent+=` · 적응 강화 ×${f.toFixed(1)}`;}};}
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);const b=boss;if(!b||!b.core)return r;const want=SC65.dps*sc65Need(75);const f=clamp(want/Math.max(1,b.core.max),1,4);SC65.last.boss=f;
  if(f>1.02){b.core.hp*=f;b.core.max*=f;const g=Math.sqrt(f);for(const p of b.parts)if(p.kind!=='core'){p.hp*=g;p.max=(p.max||p.hp/g)*g;}}return r;};}
window.__armada.sc65=SC65;
