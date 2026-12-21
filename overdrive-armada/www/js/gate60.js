/* v19.8 — 선택 게이트 강화
   [선택 연출] 어떤 게이트든 통과 순간: 화면 중앙에 큰 결과 카드(종류 태그 + 큰 글자 + 설명)가 펀치 인 → 광선 스윕 → 위로 사라짐,
     화면 가장자리 색 번쩍임(좋음 청록 · 나쁨 빨강 · 거래 주황 · 도박 보라), 통과한 패널이 밝게 터지며 충격파 링 3겹 + 스파크 40개,
     짧은 히트스톱·화면 흔들림·FOV 킥, 종류별 전용 사운드(상승 화음 / 하강 버즈 / 거래 / 도박 결과), 바뀐 수치(편대·화력·폭탄) HUD 펄스
   [선택지 추가] 좋음 +3: 최대 실드 +20 · 긴급 노바 · 증원 패키지 / 나쁨 +3: 실드 누출 · 기뢰 지대 · 호위기 이탈
     고위험 거래 +4: 피의 계약(화력+3 / 최대 실드-25%) · 급습(전리품×4 / 매복) · 올인(폭탄 전부→개당 호위기+3) · 오버클럭(25초 화력×2 / 받는 피해+50%)
     도박 +2: 실드 도박(완전 회복 / 1) · 크레딧 도박(잭팟 / 30% 손실)
   [? 게이트] 통과해야 정체가 밝혀짐 — 좋음 45% · 고위험 거래 20% · 도박 10% · 나쁨 25%. 한쪽 또는 양쪽 모두 ?로 나오기도 함 */
'use strict';
Object.assign(LABEL,{fMax:['+20','최대 실드'],fNova:['NOVA','적탄 소거 · 광역 피해'],fTwin:['증원','호위기 +3 · 화력 +1'],
 fLeak:['-30%','실드 누출'],fMines:['!','기뢰 지대'],fDesert:['-3','호위기 이탈'],
 tBlood:['화력 +3','대가: 최대 실드 -25%'],tRaid:['전리품 ×4','대가: 매복 함대'],tAllIn:['올인','폭탄 전부 → 개당 호위기 +3'],tClock:['화력 ×2 · 25초','대가: 받는 피해 +50%'],
 gShield:['FULL / 1','실드 도박'],gJack:['잭팟 / 꽝','크레딧 도박']});
FATE_GOOD.push(()=>({t:'fMax',v:1}),()=>({t:'fNova',v:1}),()=>({t:'fTwin',v:1}));
FATE_BAD.push(()=>({t:'fLeak',v:-1}),()=>({t:'fMines',v:-1}),()=>({t:'fDesert',v:-3}));
FATE_TRADE.push(()=>({t:'tBlood',v:1,mix:1}),()=>({t:'tRaid',v:1,mix:1}),()=>({t:'tAllIn',v:1,mix:1}),()=>({t:'tClock',v:1,mix:1}));
FATE_GAMBLE.push(()=>({t:'gShield',v:1,gam:1}),()=>({t:'gJack',v:1,gam:1}));
FATEX.oc=0;
const G60_MINE=new Set(['fMax','fNova','fTwin','fLeak','fMines','fDesert','tBlood','tRaid','tAllIn','tClock','gShield','gJack']);
const G60={res:null};
function g60Apply(s){const sh=P.maxShield;let good=true,txt=null;
 switch(s.t){
  case'fMax':P.maxShield+=20;P.shield=Math.min(P.maxShield,P.shield+20);break;
  case'fNova':clearEB(true);for(const e of enemies){if(e.alive&&e.pos.z>-160)damageTarget(e,60+stage*12,e.pos.x,e.pos.y,e.pos.z);}flash(.35);for(let k=0;k<3;k++)ring(P.x,P.y,-2-k*6,3+k*2.5,0x9ff0ff,.7,true);SFX.nova&&SFX.nova();break;
  case'fTwin':setFleet(wing.length+3);P.wlv=clamp(P.wlv+1,1,10);if(P.ws&&P.ws[0])P.ws[0].lv=Math.min(9,P.ws[0].lv+1);break;
  case'fLeak':good=false;P.shield=Math.max(1,P.shield-sh*.3);break;
  case'fMines':good=false;for(let i=0;i<9;i++)addEnemy('mine',rnd(-11,11),rnd(-3,5),-90-i*9,{scale:1,nopop:true,vz:20});banner('기뢰 지대','기뢰가 깔려 있었다','#ff4a6a');break;
  case'fDesert':good=false;setFleet(Math.max(0,wing.length-3));break;
  case'tBlood':P.wlv=clamp(P.wlv+3,1,10);if(P.ws&&P.ws[0])P.ws[0].lv=Math.min(9,P.ws[0].lv+3);P.maxShield=Math.max(40,Math.round(sh*.75));P.shield=Math.min(P.shield,P.maxShield);break;
  case'tRaid':run.coins+=1600+stage*1200;for(let i=0;i<6;i++)addEnemy('fighter',rnd(-9,9),rnd(-2,5),-120-i*8,{hold:rnd(-60,-45)});if(W.behind)W.behind();banner('급습','전리품을 챙겼다 — 매복 함대 접근','#ffa040');break;
  case'tAllIn':{const n=P.bombs||0;P.bombs=0;setFleet(wing.length+n*3);txt=n?`올인! 폭탄 ${n} → 호위기 +${n*3}`:'올인… 폭탄이 없었다';if(!n)good=false;break;}
  case'tClock':FATEX.oc=25;banner('오버클럭','25초간 화력 ×2 · 받는 피해 +50%','#ffa040');break;
  case'gShield':{const win=Math.random()<.55;good=win;P.shield=win?P.maxShield:1;if(!win)P.inv=Math.max(P.inv,1.2);txt=win?'도박 성공! 실드 완전 회복':'도박 실패… 실드 1';break;}
  case'gJack':{const win=Math.random()<.5;good=win;if(win)run.coins+=2500+stage*2000;else run.coins=Math.floor(run.coins*.7);txt=win?'잭팟! 크레딧 대량 획득':'꽝… 크레딧 30% 손실';break;}}
 if(good){run.gates++;msProgress&&msProgress('gates',1);}G60.res={good,txt};return good;}
{const _dt=damageTarget;damageTarget=function(t,dmg){if(FATEX.oc>0&&state==='play')arguments[1]=dmg*2;return _dt.apply(this,arguments);};}
{const _h=hurt;hurt=function(dmg){if(FATEX.oc>0)arguments[0]=dmg*1.5;return _h.apply(this,arguments);};}
{const _u=updateHUD;updateHUD=function(){_u.apply(this,arguments);const s=$('subs');if(s&&run&&FATEX.oc>0)s.textContent+=` · 오버클럭 ${FATEX.oc.toFixed(0)}`;};}
/* ---------- 선택 연출 ---------- */
(function(){const st=document.createElement('style');st.textContent=`#gfx{position:fixed;inset:0;pointer-events:none;z-index:5;--c:#46e6ff}
#gfx .g60vig{position:absolute;inset:0;opacity:0;box-shadow:inset 0 0 22vmin 6vmin var(--c);mix-blend-mode:screen}
#gfx .g60sweep{position:absolute;left:0;right:0;top:27%;height:15vmin;transform:translateY(-50%) scaleX(0);opacity:0;background:linear-gradient(90deg,transparent,var(--c) 30%,#fff 50%,var(--c) 70%,transparent);filter:blur(6px);mix-blend-mode:screen}
#gfx .g60card{position:absolute;left:50%;top:27%;transform:translate(-50%,-50%);text-align:center;opacity:0;white-space:nowrap;font-family:"Chakra Petch","Noto Sans KR",sans-serif;color:#fff}
#gfx .g60tag{font-size:clamp(11px,1.9vmin,16px);font-weight:700;letter-spacing:.35em;color:var(--c);text-shadow:0 0 12px var(--c)}
#gfx .g60big{font-size:clamp(34px,9.5vmin,92px);font-weight:800;line-height:1.05;text-shadow:0 0 18px var(--c),0 0 46px var(--c),0 3px 0 rgba(0,0,0,.5)}
#gfx .g60sub{font-size:clamp(14px,3vmin,26px);font-weight:700;margin-top:.2em;text-shadow:0 0 10px var(--c),0 2px 0 rgba(0,0,0,.6)}
#gfx .g60ln{height:2px;margin:.5em auto 0;width:0;background:linear-gradient(90deg,transparent,var(--c),transparent)}
#gfx.on .g60vig{animation:gfxV .9s ease-out}#gfx.on .g60sweep{animation:gfxS .55s ease-out}#gfx.on .g60card{animation:gfxC 1.35s cubic-bezier(.2,1.4,.3,1) forwards}#gfx.on .g60ln{animation:gfxL 1.35s ease-out forwards}
#gfx.bad.on .g60card{animation:gfxC 1.35s cubic-bezier(.2,1.4,.3,1) forwards,gfxJ .32s steps(2) 3}
@keyframes gfxV{0%{opacity:1}100%{opacity:0}}@keyframes gfxS{0%{opacity:.95;transform:translateY(-50%) scaleX(.05)}60%{opacity:.6}100%{opacity:0;transform:translateY(-50%) scaleX(1.2)}}
@keyframes gfxC{0%{opacity:0;transform:translate(-50%,-50%) scale(2.4);filter:blur(10px)}14%{opacity:1;transform:translate(-50%,-50%) scale(1);filter:blur(0)}72%{opacity:1;transform:translate(-50%,-50%) scale(1.03)}100%{opacity:0;transform:translate(-50%,-90%) scale(.96)}}
@keyframes gfxL{0%{width:0}20%{width:min(70vw,520px)}72%{width:min(70vw,520px);opacity:1}100%{opacity:0}}@keyframes gfxJ{0%{margin-left:-6px}50%{margin-left:6px}100%{margin-left:0}}
.statPulse{display:inline-block;animation:statPulse .7s ease-out}@keyframes statPulse{0%{transform:scale(1.9);filter:brightness(2.4)}100%{transform:scale(1);filter:none}}`;document.head.appendChild(st);
 const d=document.createElement('div');d.id='gfx';d.innerHTML='<div class="g60vig"></div><div class="g60sweep"></div><div class="g60card"><div class="g60tag"></div><div class="g60big"></div><div class="g60sub"></div><div class="g60ln"></div></div>';document.body.appendChild(d);})();
const G60_TONE={good:['#46e6ff',0x46e6ff,'◆ BONUS'],bad:['#ff3a5c',0xff3a5c,'⚠ HAZARD'],mix:['#ffa040',0xffa040,'⇄ TRADE'],win:['#c070ff',0xc070ff,'★ JACKPOT'],lose:['#ff3a5c',0xff3a5c,'✖ BUST']};
function g60Sound(tone){if(!AU.ctx)return;const t=AU.ctx.currentTime;
 if(tone==='good'||tone==='win'){[523.3,659.3,784,1046.5,tone==='win'?1318.5:1174.7].forEach((f,i)=>{vo('triangle',f,f,.5,.06,{at:t+i*.055,rev:.6,must:true});vo('sine',f*2,f*2,.3,.02,{at:t+i*.055,rev:.5,must:true});});vo('sine',90,50,.4,.2,{at:t,must:true});nz(.5,.05,2000,9000,'bandpass',{at:t,q:1.5,atk:.2,rev:.6,must:true});}
 else if(tone==='mix'){[392,523.3,466.2].forEach((f,i)=>vo('sawtooth',f,f,.4,.04,{at:t+i*.08,lp:1800,rev:.5,must:true}));vo('sine',80,44,.45,.22,{at:t,must:true});nz(.3,.06,900,300,'lowpass',{at:t+.1,must:true});}
 else{vo('sawtooth',220,70,.6,.09,{at:t,lp:900,q:3,rev:.4,must:true});vo('sawtooth',233,74,.6,.07,{at:t,lp:900,must:true});vo('sine',70,34,.6,.26,{at:t,must:true});nz(.25,.1,500,150,'lowpass',{at:t,must:true});for(let k=0;k<3;k++)vo('square',180,160,.07,.03,{at:t+.12+k*.11,lp:1200,must:true});}}
function g60FX(s,tone,a,b){const T=G60_TONE[tone],el=$('gfx');el.style.setProperty('--c',T[0]);el.querySelector('.g60tag').textContent=T[2];el.querySelector('.g60big').textContent=a;el.querySelector('.g60sub').textContent=b||'';
 el.className=tone==='bad'||tone==='lose'?'bad':'';void el.offsetWidth;el.classList.add('on');
 const neg=tone==='bad'||tone==='lose',col=T[1],c=new THREE.Color(col);
 /* 패널 폭발 */
 if(s&&s.grp){const w=s.grp.getWorldPosition(V3());flare(w.x,w.y,w.z,26,col,.4);for(let i=0;i<26;i++){rndDir(_v);sparks.spawn(w.x+rnd(-4,4),w.y+rnd(-3.5,3.5),w.z,_v.x*18,_v.y*18,10+Math.random()*26,c.r*1.6+.3,c.g*1.6+.3,c.b*1.6+.3,.3,.9,1.5);}
  if(s.plane&&s.plane.material){const m=s.plane.material;m.color.setRGB(3,3,3);setTimeout(()=>m.color.setRGB(1,1,1),140);}}
 for(let k=0;k<3;k++)ring(P.x,P.y,-k*3,(neg?1.2:1.8)+k*1.1,k===1?0xffffff:col,.5+k*.15,k===2);
 for(let i=0;i<40;i++){const an=i/40*TAU;sparks.spawn(P.x,P.y,0,Math.cos(an)*(neg?10:17),Math.sin(an)*(neg?10:17),rnd(-3,8),c.r*1.5+.3,c.g*1.5+.3,c.b*1.5+.3,.32,.8,neg?3:0);}
 flare(P.x,P.y,0,neg?14:22,col,.35);slowmo(.25,.09);shake(neg?.7:.35);if(typeof fovKick!=='undefined')fovKick=neg?-5:9;if(typeof caKick!=='undefined')caKick=Math.max(caKick,neg?.012:.006);if(neg&&typeof hitRed!=='undefined')hitRed=.7;
 g60Sound(tone);}
function g60Pulse(before){const ids=[['fleet',wing.length!==before.w],['wlv',P.wlv!==before.p],['bombs',(P.bombs||0)!==before.b]];for(const [id,ch] of ids){const e=$(id);if(e&&ch){e.classList.remove('statPulse');void e.offsetWidth;e.classList.add('statPulse');}}}
/* ---------- 적용 래퍼: 내 타입 처리 + ? 해석 + 연출 ---------- */
function g60Resolve(){const r=Math.random();if(r<.45)return Math.random()<.5?pick(FATE_GOOD)():pick([{t:'mul',v:2},{t:'add',v:5+stage},{t:'pow',v:2},gateSpec(true)]);if(r<.65)return pick(FATE_TRADE)();if(r<.75)return pick(FATE_GAMBLE)();return Math.random()<.6?pick(FATE_BAD)():gateSpec(false);}
{const _ag=applyGate;applyGate=function(s){const before={w:wing.length,p:P.wlv,b:P.bombs||0};let spec=s,wasQ=false;
 if(s.t==='mystery'){wasQ=true;spec=Object.assign({},s,g60Resolve());delete spec.mystery;if(!spec.mix)delete spec.mix;}
 G60.res=null;let good;if(G60_MINE.has(spec.t))good=g60Apply(spec);else{const g0=run.gates;_ag.call(this,spec);good=spec.gam?run.gates>g0:gateGood(spec)&&!(spec.v<0);}
 let[a,b]=gateLabel(spec);if(spec.t==='fLoot')[a,b]=['+'+spec.v.toLocaleString(),'전리품'];
 let tone=spec.mix?'mix':spec.gam?(good?'win':'lose'):good?'good':'bad';if(spec.t==='tAllIn'&&!good)tone='bad';
 if(G60.res&&G60.res.txt){b=G60.res.txt;}else if(spec.gam){b=good?'도박 성공!':'도박 실패…';}
 if(G60_MINE.has(spec.t)){pop(P.x,P.y,0,(G60.res&&G60.res.txt)||a+' '+b,G60_TONE[tone][0],true);}
 try{g60FX(s,tone,wasQ?'? → '+a:a,b);g60Pulse(before);}catch(e){}};}
/* ---------- 갈림길 구성 ---------- */
const g60Q=()=>({t:'mystery',v:1});
spawnGate=function(){const r=Math.random(),G=()=>Math.random()<.5?pick(FATE_GOOD)():gateSpec(true),Bd=()=>Math.random()<.6?pick(FATE_BAD)():gateSpec(false),T=()=>pick(FATE_TRADE)(),Gm=()=>pick(FATE_GAMBLE)();let a,b;
 if(r<.2){a=G();b=G();}else if(r<.38){a=G();b=Bd();}else if(r<.54){a=G();b=T();}else if(r<.64){a=T();b=Gm();}else if(r<.72){a=T();b=T();}
 else if(r<.82){a=g60Q();b=G();}else if(r<.9){a=g60Q();b=Bd();}else if(r<.96){a=g60Q();b=g60Q();}else{a=Bd();b=T();}
 if(a.t===b.t&&a.t!=='mystery'){b=a.mix?Gm():T();}
 if(Math.random()<.5)[a,b]=[b,a];const g=new THREE.Group();g.position.z=-200;const L=makePanel(a,-5.1),Rr=makePanel(b,5.1);g.add(L.grp,Rr.grp);scene.add(g);gates.push({g,sides:[L,Rr],used:false,fade:0});};
window.__armada.g60={FX:g60FX,apply:g60Apply};
{const _nr=newRun;newRun=function(){FATEX.oc=0;return _nr.apply(this,arguments);};}
