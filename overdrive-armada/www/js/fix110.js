/* v25.7 — 플레이 흐름 정리
   1) 첫 출격에는 임무 없음
   2) 호위 임무(수송선·여객선) 난이도: 출격 경험에 따라 단계적으로 (초반은 돌격기 수·체력·피해를 줄이고 돌진 준비 시간을 늘림)
   3) 첫 출격 중간 보스: 체력 45%, 탄막 밀도·속도 완화, 시그니처 공격 없음
   4) 유도 미사일 경고가 결과·광고 화면에 남는 문제
   5) 보급(광고) 화면의 상자가 휴대폰에서 오른쪽으로 넘치는 문제
   6) 스테이지 이름 카드가 첫 출격 조작 안내와 겹치는 문제 */
'use strict';
const FX7={first:()=>{try{return (save.runs||0)<1&&run&&!run.test;}catch(e){return false;}}};
/* 1) 첫 출격 임무 없음 */
try{const _mp=v162msnPlan;v162msnPlan=function(){const r=_mp.apply(this,arguments);try{if(FX7.first()){run.msnPend=null;run.msn2=null;}}catch(e){}return r;};}catch(e){}
try{const _mt=msnTick;msnTick=function(d){try{if(FX7.first()&&run.msnPend)run.msnPend=null;}catch(e){}return _mt.apply(this,arguments);};}catch(e){}
/* 2) 호위 임무 난이도 */
function esK(){const n=save.runs||0;return n<4?{n:-1,fin:3,hp:.5,dmg:.55,wu:.6,gap:1.3}:n<10?{n:-1,fin:3,hp:.6,dmg:.6,wu:.68,gap:1.2}:{n:-1,fin:4,hp:.7,dmg:.68,wu:.75,gap:1.15};}
try{const _ew=esWave;esWave=function(m,n,fin){const K=esK();const before=new Set(enemies.filter(e=>e.alive&&e.type==='raider'));const r=_ew.call(this,m,fin?K.fin:Math.max(1,n+K.n),fin);
  for(const e of enemies){if(e.alive&&e.type==='raider'&&!before.has(e)&&!e._ek){e._ek=1;e.hp=e.max=Math.max(4,e.max*K.hp);e.wuK=K.wu;}}
  try{if(!fin&&m.es)m.es.spT*=K.gap;}catch(x){}return r;};}catch(e){}
try{const _eh=esHit;esHit=function(m,dmg,p,ram){return _eh.call(this,m,dmg*esK().dmg,p,ram);};}catch(e){}
try{const _ru=ENEMY.raider.upd;ENEMY.raider.upd=function(e,d){if(e.st===1&&e.wuK&&e.wuK<1&&e.t>0)e.t-=d*(1-e.wuK);return _ru.call(this,e,d);};}catch(e){}
/* 3) 첫 출격 중간 보스 */
try{const _sm=spawnMid;spawnMid=function(){const r=_sm.apply(this,arguments);try{if(mid&&FX7.first()){const k=.45;mid.hp=mid.max=mid.max*k;mid.parts.forEach(p=>{if(p.kind!=='core'&&p.hp){p.hp*=k;if(p.max)p.max*=k;}});mid.easy=1;mid.msig={cnt:-999,next:999,ph:true,force:false};
   setTimeout(()=>{try{if(mid&&mid.easy)cmSay('mid_easy','aria',['첫 중형기입니다. 탄은 느리고 성깁니다. 침착하게 사이로 움직이면서 계속 쏘세요.','Your first command craft. Its fire is slow and sparse. Stay calm, weave through, and keep shooting.'],{pri:5,dur:4,ex:'focus',cat:'boss',cd:1,once:true});}catch(e){}},2600);}}catch(e){}return r;};}catch(e){}
try{const _df=diff;diff=function(){const v=_df.apply(this,arguments);return mid&&mid.easy?v*.7:v;};}catch(e){}
try{const _bd=bulletDens;bulletDens=function(){const v=_bd.apply(this,arguments);return mid&&mid.easy?Math.max(.6,v*.6):v;};}catch(e){}
try{const _rp=runPattern;runPattern=function(b,d,ph,key){if(b&&b.easy&&b===mid){const was=b.cur;const r=_rp.call(this,b,d*.82,ph,key);if(was&&!b.cur)b.atk=Math.max(b.atk||0,1.6);return r;}return _rp.apply(this,arguments);};}catch(e){}
/* 4) 미사일 경고: 플레이 중이 아니면 숨김 */
setInterval(()=>{try{if(state!=='play'){const w=document.getElementById('misWarn');if(w&&!w.hidden)w.hidden=true;}}catch(e){}},200);
/* 6) 첫 출격 조작법 안내가 떠 있는 동안 통신 창·스테이지 카드는 기다렸다가 닫힌 뒤 표시 */
{let was=false;setInterval(()=>{try{const h=document.getElementById('helpCard');const on=!!h&&h.classList.contains('on')&&!h.classList.contains('mini')&&state==='play';document.body.classList.toggle('help-on',on);
  if(on&&CM.cur)CM.t=Math.max(CM.t,CM.cur.dur);
  if(was&&!on&&run&&(run.st||0)<20){const c=document.getElementById('stCard');if(c&&c.querySelector('b').textContent){c.classList.add('on');clearTimeout(FX7.stT);FX7.stT=setTimeout(()=>c.classList.remove('on'),3200);}
   if(CM.cur){CM.t=CM.cur.dur;try{const br=CM.el.querySelector('.br');br.style.transition='none';br.style.transform='scaleX(1)';void br.offsetWidth;br.style.transition='transform '+CM.cur.dur+'s linear';br.style.transform='scaleX(0)';}catch(e){}}}
  was=on;}catch(e){}},100);}
/* 5)·6) 화면 배치 */
(function(){const st=document.createElement('style');st.textContent=`
body.help-on #cmP,body.help-on #stCard,body.help-on #m68,body.help-on #d2G{opacity:0!important;visibility:hidden!important}
#ad .adbox{aspect-ratio:auto!important;width:100%!important;box-sizing:border-box!important;max-width:100%!important}
@media (max-width:760px) and (orientation:portrait){#stCard{left:max(18px,env(safe-area-inset-left))!important;bottom:calc(16vh + 112px)!important;max-width:calc(100vw - 36px)}#stCard b{font-size:28px!important}#stCard span{max-width:calc(100vw - 40px)!important}}
@media (max-height:520px) and (orientation:landscape){#stCard{bottom:calc(16vh + 96px)!important}#stCard b{font-size:26px!important}}`;document.head.appendChild(st);})();
window.__armada.fx7={FX7,esK};
