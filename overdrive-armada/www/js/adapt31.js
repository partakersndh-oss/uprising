/* 오버드라이브 아마다 — v17.8 적응형 난이도 + 묵직한 연출 톤
   [플레이어가 강해지면 적도 강해진다] 전력 지수 = 1 + 함급·화력·편대·빌드 카드 기반 (최대 ×1.6)
     · 일반 적 HP × 지수^0.85 · 보스/중간 보스 HP × 지수 · 보스 공격 템포 × (1 + (지수−1)×0.45)
   [스테이지가 갈수록 보스가 어려워진다] 보스 공격 템포 +4%/스테이지 (최대 +45%), 회차마다 +12%
   [화면 톤] 전체 화면 섬광 55%로 감쇠 · 블룸 85% · 보스 등장 시 저역 진동음 + 묵직한 카메라 흔들림
   HUD: 좌상단 'THREAT ×N' 소형 표시 */
'use strict';
const AD={pi:1};
function powerIndex(){if(!run||!P)return 1;const B=P.build||{};let cards=0;if(B.tags)for(const k in B.tags)cards+=B.tags[k]||0;
 const v=1+.075*((P.tier||1)-1)+.028*((P.wlv||1)-1)+.007*Math.min(wing.length,24)+.025*Math.min(cards,10)+.03*((P.build&&B.armor)?1:0);return clamp(v,1,1.6);}
{const st=document.createElement('style');st.textContent='#threatTag{position:fixed;left:12px;top:88px;z-index:3;font:600 9px ui-monospace,Menlo,monospace;letter-spacing:.22em;color:#ff9a8a;opacity:0;pointer-events:none;transition:opacity .4s}#threatTag.on{opacity:.75}';document.head.appendChild(st);
 const t=document.createElement('div');t.id='threatTag';document.body.appendChild(t);}
let adT=0;
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);adT-=d;if(adT<=0){adT=1;AD.pi=powerIndex();const t=$('threatTag');const on=state==='play'&&AD.pi>1.02;t.classList.toggle('on',on);if(on)t.textContent='THREAT ×'+AD.pi.toFixed(2);}};}
{const _ae=addEnemy;addEnemy=function(type,x,y,z,o){const e=_ae(type,x,y,z,o);if(e&&run&&e.hp!==undefined&&type!=='rock'){const m=Math.pow(AD.pi,.85);e.hp*=m;if(e.max!==undefined)e.max*=m;}return e;};}
{const _sb=spawnBoss;spawnBoss=function(f){const r=_sb(f);const b=boss;if(b&&b.core){const m=AD.pi;b.core.hp*=m;b.core.max*=m;b.parts.forEach(p=>{if(p.kind!=='core'){p.hp*=Math.sqrt(m);p.max*=Math.sqrt(m);}});}
  if(b){shake(.7);if(AU.ctx){const t=AU.ctx.currentTime;vo('sine',38,26,3,.22,{at:t,atk:.6,must:true});nz(3,.08,180,50,'lowpass',{at:t,atk:.8,rev:.7,must:true});}}return r;};}
{const _sm=spawnMid;spawnMid=function(k){_sm(k);const b=mid;if(b&&b.key!=='legend'){const m=AD.pi;b.hp*=m;b.max*=m;}};}
{const _rp=runPattern;runPattern=function(bb,d,ph,key){if(boss&&bb===boss){const sk=Math.min(1.45,1+.04*Math.max(0,stage-1))+(loop||0)*.12;d*=sk*(1+(AD.pi-1)*.45);}else if(mid&&bb===mid){d*=1+(AD.pi-1)*.35;}return _rp(bb,d,ph,key);};}
/* 화면 톤 */
{const _fl=flash;flash=function(a){return _fl(a*.55);};}
{const _bu=brightUpdate;brightUpdate=function(rd){_bu(rd);if(typeof bloom!=='undefined')bloom.strength*=.85;};}
window.__armada.AD=AD;window.__armada.powerIndex=powerIndex;
